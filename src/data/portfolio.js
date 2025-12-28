import { Share2, Shield, Terminal, Server, Box, Globe, Lock, Cpu, Database } from 'lucide-react'

export const personalInfo = {
    name: "Steven Yapo",
    title: "Analyste Cybersécurité (SOC)",
    role: "Analyste SOC / Web Developer",
    location: "Abidjan, Bingerville",
    email: "stevenyapo278@gmail.com",
    phone: "+225 07 58 51 90 80",
    github: "https://github.com/stevenyapo",
    linkedin: "https://www.linkedin.com/in/steven-patrick-y-14570527a",
    bio: "Analyste Cybersécurité orienté SOC et Développeur passionné par le Vibe Coding. J'allie expertise en sécurité (SIEM, EDR) et créativité technique pour concevoir des solutions automatisées et des interfaces modernes.",
}

export const projects = [
    {
        id: 1,
        title: "Supervision & SIEM",
        description: "Installation et configuration de Wazuh pour la détection d'incidents. Surveillance des alertes et analyse des journaux systèmes.",
        tags: ["Wazuh", "SIEM", "Linux", "ElasticStack"],
        icon: Shield,
        demo: "#",
        repo: "#",
    },
    {
        id: 2,
        title: "Automatisation & Orchestration",
        description: "Création de workflows avec n8n pour l'automatisation des réponses aux incidents (SOAR-lite) et le reporting automatique. Mise en place de systèmes RAG.",
        tags: ["n8n", "RAG", "Python", "API"],
        icon: Terminal,
        demo: "#",
        repo: "#",
    },
    {
        id: 3,
        title: "Analyse de Vulnérabilités",
        description: "Diagnostic et résolution de problèmes de sécurité (SentinelOne), gestion des correctifs et conformité ISO 27001.",
        tags: ["Nessus", "SentinelOne", "ISO 27001", "Compliance"],
        icon: Lock,
        demo: "#",
        repo: "#",
    },
]

export const experiences = [
    {
        id: 1,
        role: "Assistant Cybersécurité (CDD)",
        company: "GROUPE PROSUMA",
        period: "Jan. 2024 — Déc. 2025",
        description: "Surveillance SOC et automatisation.",
        tasks: [
            "Installation, configuration et déploiement de la solution Wazuh (SIEM).",
            "Mise en place de workflows d’automatisation avec n8n (Rapports automatiques).",
            "Surveillance des alertes Wazuh et analyse des journaux systèmes.",
            "Collaboration avec l’équipe IT : Renforcement des politiques de sécurité.",
        ]
    },
    {
        id: 2,
        role: "Assistant Stagiaire Cybersécurité",
        company: "GROUPE PROSUMA",
        period: "Juin 2023 — Déc. 2023",
        description: "Gestion de parc et EDR.",
        tasks: [
            "Inventaire du parc informatique (postes, serveurs, équipements réseau).",
            "Installation, mise à jour et dépannage de SentinelOne (EDR).",
            "Traitement des alertes et comportements suspects.",
            "Participation aux campagnes de sensibilisation cybersécurité.",
            "Support IT de premier niveau.",
        ]
    },
]

export const education = [
    {
        id: 1,
        degree: "Licence en Administration et Sécurité des Systèmes et Réseaux Informatiques (ASSRI)",
        school: "Université Polytechnique de Bingerville",
        year: "2023"
    },
    {
        id: 2,
        degree: "Baccalauréat C",
        school: "Lycée Moderne Akoupé",
        year: "2020"
    }
]

export const languages = ["Français", "Anglais"]
export const hobbies = ["Football", "Musique"]

export const skills = {
    blueTeam: {
        title: "Défense & SOC",
        icon: Shield,
        items: ["Wazuh (SIEM)", "SentinelOne (EDR)", "Microsoft Defender for DLP", "ManageEngine Patch Manager Plus", "Incident Response"]
    },
    devSecOps: {
        title: "DevSecOps & Automation",
        icon: Terminal,
        items: ["n8n (Workflow)", "Python Scripting", "Bash / Shell", "Git", "Cahier de tests"]
    },
    grc: {
        title: "GRC & Audit",
        icon: Box,
        items: ["ISO 27001", "Nessus", "OpenVAS", "Risk Analysis", "Compliance", "Documentation"]
    },
    infra: {
        title: "Infrastructure & Monitoring",
        icon: Server,
        items: ["Linux", "Windows Server", "Nutanix", "Docker", "Zabbix", "Grafana"]
    },
    webVibe: {
        title: "Web & Vibe Coding",
        icon: Globe,
        items: ["React / Vite", "Tailwind CSS", "Vibe Coding (AI Assisted)", "Prototyping", "UI/UX Design"]
    }
}
