import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/portfolio'

export default function Projects() {
    return (
        <section id="projects" className="py-20">
            <div className="mb-12">
                <h3 className="text-3xl font-bold">Projets & Missions</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Réalisations techniques et déploiements.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => {
                    const Icon = project.icon
                    return (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group h-full"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur opacity-10 group-hover:opacity-50 transition duration-500"></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm h-full border border-gray-100 dark:border-gray-700">
                                <div className="p-8">
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-900 group-hover:bg-indigo-600 transition-colors">
                                            <Icon size={24} className="text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
                                        </div>
                                        <span className="font-mono text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                                            ID_00{project.id}
                                        </span>
                                    </div>

                                    <h4 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">{project.title}</h4>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Liens temporairement masqués - À activer avec vrais repos */}
                                    {/* 
                                    <div className="flex items-center gap-4 pt-6 border-t border-gray-100 dark:border-gray-700">
                                        <a href={project.repo} className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                                            <Github size={16} /> Code
                                        </a>
                                        <a href={project.demo} className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                                            <ExternalLink size={16} /> Détails
                                        </a>
                                    </div>
                                    */}
                                </div>
                            </div>
                        </motion.article>
                    )
                })}
            </div>
        </section>
    )
}
