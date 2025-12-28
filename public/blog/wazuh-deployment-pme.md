# Guide Pratique : Déploiement de Wazuh pour PME

**Par Steven Yapo** | 15 Décembre 2024 | 8 min de lecture

---

## Introduction

Dans un contexte où les PME deviennent des cibles privilégiées des cyberattaques, disposer d'un SIEM (Security Information and Event Management) devient crucial. **Wazuh**, solution open-source basée sur ElasticStack, offre une alternative performante aux solutions propriétaires onéreuses.

Cet article partage mon retour d'expérience sur le déploiement de Wazuh dans un environnement PME (50-100 postes).

---

## 🎯 Objectifs du Déploiement

- **Centralisation des logs** (systèmes, applications, réseau)
- **Détection d'incidents** en temps réel
- **Conformité** (ISO 27001, RGPD)
- **Réponse automatisée** aux menaces

---

## Architecture Retenue

### Composants Wazuh
```
┌─────────────────────┐
│  Wazuh Manager      │  ← Serveur central (4 vCPU, 8GB RAM)
│  + Elasticsearch    │
│  + Kibana           │
└──────────┬──────────┘
           │
    ┌──────┴──────┐
    │             │
┌───▼────┐   ┌───▼────┐
│ Agents │   │ Agents │  ← Postes Windows/Linux
│ (Win)  │   │ (Linux)│
└────────┘   └────────┘
```

**Specs minimales recommandées** :
- **Manager** : 4 vCPU, 8GB RAM, 100GB SSD
- **Agents** : Impact minimal (<100MB RAM)

---

## 📦 Étape 1 : Installation du Manager

### Sur Ubuntu 22.04 LTS

```bash
# Mise à jour système
sudo apt update && sudo apt upgrade -y

# Installation Wazuh All-in-One
curl -sO https://packages.wazuh.com/4.7/wazuh-install.sh
sudo bash ./wazuh-install.sh -a

# Récupération des credentials
sudo tar -xvf wazuh-install-files.tar
```

**Points d'attention** :
- Firewall : Ouvrir ports **1514** (agents), **1515** (cluster), **443** (Kibana)
- SSL/TLS : Certificats auto-générés par défaut, remplacer en production
- Elasticsearch : Heap size = 50% RAM disponible (max 32GB)

---

## 🔧 Étape 2 : Configuration Initiale

### 2.1 Création des groupes d'agents

```xml
<!-- /var/ossec/etc/ossec.conf -->
<ossec_config>
  <syscheck>
    <frequency>3600</frequency>
    <alert_new_files>yes</alert_new_files>
    
    <!-- Surveillance fichiers critiques -->
    <directories check_all="yes" realtime="yes">
      /etc,/usr/bin,/usr/sbin
    </directories>
  </syscheck>
</ossec_config>
```

### 2.2 Règles personnalisées

Création de règles métier pour détecter :
- Tentatives de bruteforce RDP/SSH
- Modifications fichiers critiques
- Connexions hors horaires

```xml
<!-- /var/ossec/etc/rules/local_rules.xml -->
<group name="local,">
  <rule id="100001" level="10">
    <if_sid>5551</if_sid>
    <match>authentication failed</match>
    <description>Bruteforce SSH détecté</description>
    <group>authentication_failed,</group>
  </rule>
</group>
```

---

## 💻 Étape 3 : Déploiement des Agents

### Windows (GPO recommandé)

```powershell
# Installation silencieuse
Invoke-WebRequest -Uri 
  https://packages.wazuh.com/4.x/windows/wazuh-agent-4.7.0-1.msi `
  -OutFile wazuh-agent.msi

msiexec.exe /i wazuh-agent.msi /q `
  WAZUH_MANAGER="192.168.1.10" `
  WAZUH_REGISTRATION_SERVER="192.168.1.10"

# Démarrage service
NET START WazuhSvc
```

### Linux (Ansible/Script)

```bash
curl -s https://packages.wazuh.com/key/GPG-KEY-WAZUH | 
  gpg --no-default-keyring --keyring gnupg-ring:/usr/share/keyrings/wazuh.gpg --import

echo "deb [signed-by=/usr/share/keyrings/wazuh.gpg] https://packages.wazuh.com/4.x/apt/ stable main" | 
  tee /etc/apt/sources.list.d/wazuh.list

apt update && apt install wazuh-agent -y

# Configuration
sed -i "s/MANAGER_IP/192.168.1.10/" /var/ossec/etc/ossec.conf

systemctl enable wazuh-agent --now
```

---

## 📊 Étape 4 : Tableaux de Bord Essentiels

### Dashboards créés

1. **Security Events Overview**
   - Top 10 alertes par criticité
   - Géolocalisation attaques
   - Timeline événements

2. **FIM (File Integrity Monitoring)**
   - Modifications fichiers /etc
   - Changements registres Windows
   - Alertes temps réel

3. **Compliance (PCI-DSS, RGPD)**
   - Statut conformité par agent
   - Violations détectées
   - Rapports automatisés

---

## ⚡ Optimisations Post-Déploiement

### Performance
```conf
# /var/ossec/etc/local_internal_options.conf
analysisd.event_threads=4
analysisd.syscheck_threads=2
remoted.worker_pool=4
```

### Rétention logs
```yaml
# /etc/elasticsearch/elasticsearch.yml
indices.lifecycle.rollover.max_age: "30d"
indices.lifecycle.rollover.max_size: "50gb"
```

### Active Response

Configuration réponse automatique (blocage IP après 5 échecs SSH) :

```xml
<active-response>
  <command>firewall-drop</command>
  <location>local</location>
  <rules_id>100001</rules_id>
  <timeout>3600</timeout>
</active-response>
```

---

## 🎓 Lessons Learned

### ✅ Ce qui a bien fonctionné
- **Déploiement graduel** (pilote 10 machines → généralisation)
- **Formation utilisateurs** (sensibilisation alertes)
- **Intégration SOAR** (n8n pour automatisation)

### ⚠️ Pièges à éviter
- **Sous-estimer ressources** Elasticsearch (swap killer)
- **Trop d'alertes** au début (alert fatigue) → Tuning progressif
- **Backup oublié** des configurations `/var/ossec/etc/`

### 📈 Métriques Obtenues
- **-60% temps détection** incidents
- **+40% conformité** ISO 27001
- **98.5% uptime** sur 6 mois

---

## 🔜 Prochaines Étapes

1. **Threat Intelligence** - Intégration feeds MISP
2. **ML Detection** - Anomaly detection Elasticsearch
3. **Playbooks SOAR** - Automatisation réponses (n8n)
4. **Multi-site** - Cluster Wazuh 3 nœuds

---

## Ressources Utiles

- [Documentation officielle Wazuh](https://documentation.wazuh.com/)
- [Wazuh Ruleset GitHub](https://github.com/wazuh/wazuh-ruleset)
- [Forum Communauté](https://groups.google.com/g/wazuh)

---

## Conclusion

Wazuh s'est révélé être un choix pertinent pour notre PME : **gratuit, performant et évolutif**. L'investissement temps (2 semaines setup complet) est largement compensé par la visibilité et la réactivité gagnées.

**Next article** : Comment automatiser les rapports Wazuh avec n8n 🚀

---

*Des questions sur le déploiement Wazuh ? Contactez-moi via [LinkedIn](https://www.linkedin.com/in/steven-patrick-y-14570527a) !*
