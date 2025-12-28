# Automatisation SOC avec n8n : Cas d'Usage Réels

**Par Steven Yapo** | 28 Novembre 2024 | 10 min de lecture

---

## Le Problème : Alert Fatigue & Tâches Répétitives

En tant qu'Analyste SOC, je fais face quotidiennement à :
- **200+ alertes/jour** (Wazuh + SentinelOne)
- **Rapports manuels** chronophages (Excel + PowerPoint)
- **Escalations** sans traçabilité
- **Vérifications** OSINT répétitives (VirusTotal, AbuseIPDB)

**Solution** : Automatiser avec **n8n**, alternative open-source à Zapier/SOAR.

---

## Pourquoi n8n ?

| Critère | n8n | Zapier | Splunk SOAR |
|---------|-----|--------|-------------|
| **Coût** | Free (self-hosted) | $20-300/mois | $5000+/an |
| **Complexité** | Low-code | No-code | Expert |
| **API Support** | 400+ | Limited | Enterprise |
| **On-premise** | ✅ | ❌ | ✅ |

**Verdict** : n8n = sweet spot pour PME/Startups

---

## 🎯 Cas d'Usage #1 : Enrichissement Automatique d'IPs Suspectes

### Workflow
```
Wazuh Alert → n8n Webhook → 
  ├─ VirusTotal API
  ├─ AbuseIPDB Check
  ├─ Shodan Lookup
  └─ Slack Notification (Synthèse)
```

### Implémentation n8n

#### Étape 1 : Webhook Trigger
```javascript
// Node: Webhook
{
  "httpMethod": "POST",
  "path": "wazuh-alert",
  "responseMode": "onReceived"
}
```

#### Étape 2 : Extract IP
```javascript
// Node: Function - Extract IP
const alert = $input.item.json;
const ipMatch = alert.full_log.match(/\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/);

return {
  json: {
    sourceIP: ipMatch ? ipMatch[0] : null,
    alertLevel: alert.rule.level,
    description: alert.rule.description
  }
};
```

#### Étape 3 : APIs Parallèles
```javascript
// Node: HTTP Request - VirusTotal
{
  "method": "GET",
  "url": "https://www.virustotal.com/api/v3/ip_addresses/{{$json.sourceIP}}",
  "headers": {
    "x-apikey": "{{$credentials.virusTotalApi}}"
  }
}

// Node: HTTP Request - AbuseIPDB
{
  "method": "GET",
  "url": "https://api.abuseipdb.com/api/v2/check",
  "qs": {
    "ipAddress": "={{$json.sourceIP}}",
    "maxAgeInDays": "90"
  },
  "headers": {
    "Key": "{{$credentials.abuseIpDbApi}}"
  }
}
```

#### Étape 4 : Agrégation & Notification
```javascript
// Node: Function - Build Report
const vt = $node["VirusTotal"].json;
const abuse = $node["AbuseIPDB"].json.data;

const threatScore = 
  (vt.data.attributes.last_analysis_stats.malicious * 10) +
  (abuse.abuseConfidenceScore);

return {
  json: {
    ip: $json.sourceIP,
    threatLevel: threatScore > 50 ? "🔴 HIGH" : "🟡 MEDIUM",
    vtDetections: vt.data.attributes.last_analysis_stats.malicious,
    abuseScore: abuse.abuseConfidenceScore,
    country: abuse.countryCode,
    recommendation: threatScore > 75 ? "BLOCK IMMEDIATELY" : "MONITOR"
  }
};
```

```javascript
// Node: Slack - Send Alert
{
  "channel": "#soc-alerts",
  "text": "⚠️ Suspicious IP Detected",
  "attachments": [
    {
      "color": "{{$json.threatLevel === '🔴 HIGH' ? 'danger' : 'warning'}}",
      "fields": [
        { "title": "IP", "value": "{{$json.ip}}", "short": true },
        { "title": "Threat Score", "value": "{{$json.threatLevel}}", "short": true },
        { "title": "VT Detections", "value": "{{$json.vtDetections}}/90", "short": true },
        { "title": "Abuse Score", "value": "{{$json.abuseScore}}%", "short": true },
        { "title": "Action", "value": "{{$json.recommendation}}", "short": false }
      ]
    }
  ]
}
```

### Résultat
**Avant** : 10 min/alerte (recherche manuelle)  
**Après** : 5 sec/alerte (automatique)  
**Gain** : **~2h/jour** d'économie

---

## 🎯 Cas d'Usage #2 : Rapport Quotidien Automatisé

### Objectif
Générer un rapport Excel quotidien :
- Top 10 alertes critiques
- Géolocalisation attaques
- Statut agents Wazuh
- Envoi email 8h00 au RSSI

### Workflow
```
Cron (Daily 7:50) →
  ├─ Wazuh API (Get Alerts)
  ├─ ElasticSearch Query (Stats)
  ├─ Python Node (Generate Chart)
  ├─ Google Sheets Update
  └─ Email (RSSI + équipe)
```

### Implémentation Clé

#### Query Elasticsearch
```javascript
// Node: HTTP Request - Elasticsearch
{
  "method": "POST",
  "url": "https://wazuh-es.local:9200/wazuh-alerts-*/_search",
  "body": {
    "query": {
      "range": {
        "@timestamp": {
          "gte": "now-24h",
          "lt": "now"
        }
      }
    },
    "aggs": {
      "top_rules": {
        "terms": {
          "field": "rule.description",
          "size": 10
        }
      },
      "severity_distribution": {
        "terms": {
          "field": "rule.level"
        }
      }
    },
    "size": 0
  }
}
```

#### Génération Graphique
```python
# Node: Python Function - Generate Chart
import matplotlib.pyplot as plt
import pandas as pd
from io import BytesIO
import base64

# Data from n8n
data = $input.item.json['aggregations']['top_rules']['buckets']

df = pd.DataFrame(data)
df.columns = ['Rule', 'Count']

# Plot
fig, ax = plt.subplots(figsize=(10, 6))
ax.barh(df['Rule'], df['Count'], color='#4F46E5')
ax.set_xlabel('Nombre d\'alertes')
ax.set_title('Top 10 Alertes - 24h')
plt.tight_layout()

# Export base64
buffer = BytesIO()
plt.savefig(buffer, format='png')
img_base64 = base64.b64encode(buffer.getvalue()).decode()

return [{'json': {'chart': img_base64}}]
```

#### Email Template
```html
<!-- Node: Email Send -->
<h2>📊 Rapport SOC Quotidien - {{$now.format('DD/MM/YYYY')}}</h2>

<h3>🔴 Alertes Critiques (Niveau ≥10)</h3>
<ul>
  {{#each $json.criticalAlerts}}
    <li><strong>{{this.rule}}</strong> - {{this.count}} occurrences</li>
  {{/each}}
</ul>

<h3>📈 Statistiques 24h</h3>
<table>
  <tr><td>Total Alertes</td><td>{{$json.totalAlerts}}</td></tr>
  <tr><td>Agents Actifs</td><td>{{$json.activeAgents}}/{{$json.totalAgents}}</td></tr>
  <tr><td>Incidents Résolus</td><td>{{$json.resolvedIncidents}}</td></tr>
</table>

<img src="data:image/png;base64,{{$json.chart}}" alt="Chart" />

<p><em>Généré automatiquement par n8n @ {{$now.format('HH:mm')}}</em></p>
```

---

## 🎯 Cas d'Usage #3 : Incident Response Workflow

### Scénario
Alerte Ransomware (SentinelOne) → Isolation automatique + Ticketing

### Workflow
```
SentinelOne Webhook →
  ├─ IF: Threat Type = "Ransomware"
  │   ├─ SentinelOne API: Isolate Endpoint
  │   ├─ JIRA: Create Incident Ticket
  │   ├─ Teams: Notify @SOC-Team
  │   └─ Wazuh: Add to Blocklist
  └─ ELSE: Log & Monitor
```

### Code Snippets

```javascript
// Node: IF - Check Threat
if ($json.threat.classification === "Ransomware") {
  return { json: $json };
}
return [];

// Node: SentinelOne API - Isolate
{
  "method": "POST",
  "url": "https://sentinelone.local/web/api/v2.1/agents/actions/disconnect",
  "body": {
    "filter": {
      "ids": ["{{$json.agent.id}}"]
    }
  },
  "headers": {
    "Authorization": "ApiToken {{$credentials.sentinelOneApi}}"
  }
}

// Node: JIRA - Create Ticket
{
  "project": "SEC",
  "issuetype": "Incident",
  "summary": "🚨 Ransomware Detected - {{$json.agent.computerName}}",
  "description": "Agent isolated automatically. Investigate ASAP.",
  "priority": "Highest",
  "labels": ["ransomware", "auto-isolated"]
}
```

---

## 📊 ROI & Métriques

### Avant n8n (Processus Manuel)
- **Temps enrichissement IP** : 10 min
- **Rapports quotidiens** : 45 min
- **Incident response** : 15 min (détection → action)

### Après n8n (Automatisé)
- **Temps enrichissement IP** : 5 sec
- **Rapports quotidiens** : 0 min (auto)
- **Incident response** : 30 sec

**Gain total** : **~3h/jour** = **15h/semaine** rendues à l'analyse

---

## 🛠️ Tips & Best Practices

### 1. Error Handling
```javascript
// Toujours wrapper les API calls
try {
  const response = await $http.request({...});
  return { json: response };
} catch (error) {
  return {
    json: {
      error: true,
      message: error.message,
      timestamp: new Date()
    }
  };
}
```

### 2. Rate Limiting
```javascript
// Node: Function - Check API Quota
const callsToday = $workflow.staticData.apiCalls || 0;

if (callsToday >= 1000) {
  throw new Error("VirusTotal API quota exceeded");
}

$workflow.staticData.apiCalls = callsToday + 1;
```

### 3. Credentials Management
- Utiliser **n8n Credentials** (encrypted)
- Rotation clés API mensuelle
- Scopes minimaux (principle of least privilege)

---

## 🚀 Prochaines Automatisations

1. **Ticketing Auto** - GitHub Issues pour vulns
2. **Forensics** - Capture RAM automatique (LiME)
3. **Threat Hunting** - Scheduled YARA scans
4. **Compliance** - Audit logs → S3 → Glacier (RGPD)

---

## Conclusion

n8n a transformé mon quotidien SOC :
- ✅ **-70% tâches répétitives**
- ✅ **+50% temps analyse**
- ✅ **0€ dépensé** (vs SOAR propriétaire)

**Next step** : Intégrer MISP pour Threat Intelligence automatisée 🎯

---

## Ressources

- [n8n Documentation](https://docs.n8n.io/)
- [Workflow Templates](https://n8n.io/workflows/)
- [Mon GitHub](https://github.com/stevenyapo) - Workflows à venir !

---

*Questions sur n8n & SOC automation ? Let's connect sur [LinkedIn](https://www.linkedin.com/in/steven-patrick-y-14570527a) !*
