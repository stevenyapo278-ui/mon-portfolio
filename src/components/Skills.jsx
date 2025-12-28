import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

export default function Skills() {
    return (
        <section id="skills" className="py-20 relative">
            <div className="mb-12">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                    <span className="text-indigo-600 dark:text-indigo-400">#</span>
                    Compétences Techniques
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Stack technique et outils de défense.</p>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex overflow-x-auto gap-6 pb-8 -mx-6 px-6 scrollbar-hide snap-x">
                {Object.entries(skills).map(([key, category], index) => {
                    const Icon = category.icon
                    return (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative min-w-[280px] md:min-w-[320px] group snap-start"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-10 group-hover:opacity-60 transition duration-500 will-change-transform"></div>
                            <div className="relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                                <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <Icon size={20} />
                                </div>

                                <h4 className="font-bold text-lg mb-4">{category.title}</h4>

                                <ul className="space-y-2">
                                    {category.items.map((item) => (
                                        <li key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 dark:bg-indigo-600" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    )
}
