import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ExternalLink, Eye, X } from 'lucide-react'

export default function CVViewer() {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            <section id="cv" className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl my-12 px-6 sm:px-12">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold flex items-center justify-center gap-2 mb-4">
                            <span className="text-indigo-600 dark:text-indigo-400">#</span>
                            Curriculum Vitae
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                            Parcours professionnel détaillé et compétences certifiées
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Preview Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col justify-between">
                                <div>
                                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white mb-6">
                                        <Eye size={32} />
                                    </div>
                                    <h4 className="text-2xl font-bold mb-3">Prévisualiser</h4>
                                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                                        Consultez mon CV complet avec toutes mes expériences, formations et certifications.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
                                >
                                    <Eye size={20} />
                                    Voir le CV
                                </button>
                            </div>
                        </motion.div>

                        {/* Download Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="relative group"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col justify-between">
                                <div>
                                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white mb-6">
                                        <Download size={32} />
                                    </div>
                                    <h4 className="text-2xl font-bold mb-3">Télécharger</h4>
                                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                                        Téléchargez une copie PDF de mon CV pour votre dossier de candidature.
                                    </p>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                            Format: PDF
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                            Taille: ~500 KB
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                                            Mise à jour: Décembre 2024
                                        </div>
                                    </div>
                                </div>
                                <a
                                    href="/cv-steven-yapo.pdf"
                                    download="CV-Steven-Yapo.pdf"
                                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
                                >
                                    <Download size={20} />
                                    Télécharger PDF
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Modal Viewer */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative w-full max-w-6xl h-[90vh] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                            <h3 className="text-xl font-bold">Curriculum Vitae - Steven Yapo</h3>
                            <div className="flex items-center gap-2">
                                <a
                                    href="/cv-steven-yapo.pdf"
                                    download="CV-Steven-Yapo.pdf"
                                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg transition-all flex items-center gap-2"
                                >
                                    <Download size={16} />
                                    Télécharger
                                </a>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                                    aria-label="Fermer"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        {/* PDF Viewer */}
                        <div className="flex-1 overflow-hidden">
                            <iframe
                                src="/cv-steven-yapo.pdf"
                                className="w-full h-full"
                                title="CV Steven Yapo"
                            />
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
                            <p>Dernière mise à jour : Décembre 2024</p>
                        </div>
                    </motion.div>
                </div>
            )}
        </>
    )
}
