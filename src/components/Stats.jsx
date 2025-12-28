import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Shield, Clock, TrendingUp } from 'lucide-react'

const stats = [
    {
        id: 1,
        icon: Activity,
        value: "150+",
        label: "Incidents Analysés",
        description: "Détection et résolution proactive",
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: 2,
        icon: Shield,
        value: "45+",
        label: "Alertes Automatisées",
        description: "Workflows n8n & Wazuh",
        color: "from-indigo-500 to-purple-500"
    },
    {
        id: 3,
        icon: TrendingUp,
        value: "98%",
        label: "Taux de Disponibilité",
        description: "Systèmes sous surveillance",
        color: "from-green-500 to-emerald-500"
    },
    {
        id: 4,
        icon: Clock,
        value: "< 15min",
        label: "Temps de Réponse Moyen",
        description: "Sur incidents critiques",
        color: "from-orange-500 to-red-500"
    }
]

export default function Stats() {
    return (
        <section className="py-20 relative">
            <div className="mb-12">
                <h3 className="text-3xl font-bold flex items-center gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">#</span>
                    Impact & Réalisations
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Métriques clés de mon activité SOC.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <motion.div
                            key={stat.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group"
                        >
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-2xl blur opacity-10 group-hover:opacity-40 transition duration-500`}></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon size={24} />
                                </div>

                                <div className="font-mono text-3xl font-bold mb-2 bg-gradient-to-r bg-clip-text text-transparent ${stat.color}">
                                    {stat.value}
                                </div>

                                <h4 className="font-bold text-sm mb-1">{stat.label}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.description}</p>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    )
}
