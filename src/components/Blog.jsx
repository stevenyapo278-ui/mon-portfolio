import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Tag, ExternalLink } from 'lucide-react'

const articles = [
    {
        id: 1,
        title: "Guide Pratique : Déploiement de Wazuh pour PME",
        excerpt: "Retour d'expérience sur l'installation et la configuration d'un SIEM Wazuh adapté aux petites structures.",
        date: "2024-12-15",
        category: "SOC",
        tags: ["Wazuh", "SIEM", "Tutorial"],
        link: "https://medium.com/@stevenyapo", // À remplacer par votre article Medium
        readTime: "8 min",
        status: "draft" // Article disponible en local: /blog/wazuh-deployment-pme.md
    },
    {
        id: 2,
        title: "Automatisation SOC avec n8n : Cas d'usage",
        excerpt: "Comment automatiser la génération de rapports d'incidents quotidiens avec n8n et Wazuh API.",
        date: "2024-11-28",
        category: "Automation",
        tags: ["n8n", "Automation", "API"],
        link: "https://medium.com/@stevenyapo",
        readTime: "10 min",
        status: "draft" // Article disponible en local: /blog/n8n-soc-automation.md
    },
    {
        id: 3,
        title: "Analyse d'un Incident : Détection de Ransomware",
        excerpt: "Analyse détaillée d'un incident ransomware détecté via SentinelOne et les étapes de réponse.",
        date: "2024-10-12",
        category: "Incident Response",
        tags: ["SentinelOne", "Ransomware", "EDR"],
        link: "https://medium.com/@stevenyapo",
        readTime: "12 min",
        status: "draft" // Article disponible en local: /blog/ransomware-incident-analysis.md
    }
]

export default function Blog() {
    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900/50 rounded-3xl my-12 px-6 sm:px-12">
            <div className="mb-12">
                <h3 className="text-3xl font-bold flex items-center gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">#</span>
                    Articles & Retours d'Expérience
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Partage de connaissances et analyses techniques.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                    <motion.article
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="relative group"
                    >
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-10 group-hover:opacity-30 transition duration-500"></div>
                        <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                                    {article.category}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                    <Calendar size={12} />
                                    {new Date(article.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                                </span>
                            </div>

                            <h4 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">
                                {article.title}
                            </h4>

                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 flex-grow">
                                {article.excerpt}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {article.tags.map(tag => (
                                    <span key={tag} className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                        <Tag size={10} />
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {article.link && (
                                <a
                                    href={article.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                                >
                                    Lire l'article <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Plus d'articles bientôt disponibles sur{' '}
                    <a href="https://medium.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                        Medium
                    </a>
                    {' '}et{' '}
                    <a href="https://dev.to" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                        Dev.to
                    </a>
                </p>
            </div>
        </section>
    )
}
