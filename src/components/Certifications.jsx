import React from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, Shield, Code } from 'lucide-react'

const certifications = [
    {
        id: 1,
        title: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        date: "2024",
        icon: Shield,
        color: "from-red-500 to-orange-500",
        description: "Certification internationale en ethical hacking et tests d'intrusion",
        skills: ["Penetration Testing", "Vulnerability Assessment", "Network Security"],
        link: "https://learn.eccouncil.org/certificate/f4ae7b82-a32b-42fa-ae7a-a27971056ff5?logged=false",
        verified: true
    },
    {
        id: 2,
        title: "Intro to Artificial Intelligence",
        issuer: "Le Wagon",
        date: "Mai 2024",
        icon: Code,
        color: "from-purple-500 to-pink-500",
        description: "Formation intensive en intelligence artificielle et machine learning",
        skills: ["AI/ML", "Python", "Data Science", "Neural Networks"],
        link: "https://app.lewagon.school/certificates/8q0fo3j44h",
        verified: true
    },
    {
        id: 3,
        title: "Intro to Docker",
        issuer: "Le Wagon",
        date: "Mai 2024",
        icon: Code,
        color: "from-blue-500 to-cyan-500",
        description: "Formation en conteneurisation et déploiement d'applications avec Docker",
        skills: ["Docker", "Containers", "DevOps", "CI/CD"],
        link: "https://app.lewagon.school/certificates/xossou76nu",
        verified: true
    }
]

export default function Certifications() {
    return (
        <section id="certifications" className="py-20 relative">
            <div className="mb-12">
                <h3 className="text-3xl font-bold flex items-center gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">#</span>
                    Certifications & Formations
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">
                    Certifications professionnelles vérifiées et validées.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {certifications.map((cert, index) => {
                    const Icon = cert.icon
                    return (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative group"
                        >
                            {/* Glow Effect */}
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.color} rounded-2xl blur opacity-20 group-hover:opacity-50 transition duration-500`}></div>
                            
                            {/* Card Content */}
                            <div className="relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 h-full flex flex-col">
                                {/* Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-white`}>
                                        <Icon size={32} />
                                    </div>
                                    {cert.verified && (
                                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold">
                                            <Award size={14} />
                                            Vérifié
                                        </div>
                                    )}
                                </div>

                                {/* Title & Issuer */}
                                <h4 className="text-xl font-bold mb-2">{cert.title}</h4>
                                <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-3">
                                    {cert.issuer}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                                    {cert.description}
                                </p>

                                {/* Skills */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {cert.skills.map(skill => (
                                        <span 
                                            key={skill}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* Footer */}
                                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                                    <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                                        {cert.date}
                                    </span>
                                    <a
                                        href={cert.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                                    >
                                        Voir certificat <ExternalLink size={14} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Additional Info */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="mt-12 text-center"
            >
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    En cours : <span className="font-semibold text-indigo-600 dark:text-indigo-400">CompTIA Security+</span> • 
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400"> GIAC GSEC</span>
                </p>
            </motion.div>
        </section>
    )
}
