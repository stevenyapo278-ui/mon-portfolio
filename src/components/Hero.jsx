import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Shield, Cpu, ChevronRight } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

export default function Hero() {
    const [textStage, setTextStage] = useState(0)

    // Simple terminal boot sequence effect
    useEffect(() => {
        const timeouts = [
            setTimeout(() => setTextStage(1), 1000), // > Initializing...
            setTimeout(() => setTextStage(2), 2000), // > Loading modules...
            setTimeout(() => setTextStage(3), 3200), // > Ready.
        ]
        return () => timeouts.forEach(clearTimeout)
    }, [])

    return (
        <section className="min-h-[85vh] flex flex-col justify-center py-12 relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-500/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/5 rounded-full blur-3xl -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Terminal Boot Sequence */}
                    <div className="font-mono text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-6 space-y-1 h-20">
                        <div className="flex items-center gap-2">
                            <span className="text-green-500">➜</span>
                            <span>~ boot_sequence.sh</span>
                        </div>
                        {textStage >= 1 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-indigo-600 dark:text-indigo-400">
                                {'>'} Initializing SIEM agents... [OK]
                            </motion.div>
                        )}
                        {textStage >= 2 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-indigo-600 dark:text-indigo-400">
                                {'>'} Loading threat intelligence... [OK]
                            </motion.div>
                        )}
                        {textStage >= 3 && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-600 dark:text-green-400 font-bold">
                                {'>'} User Identified: {personalInfo.name}
                            </motion.div>
                        )}
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.1]">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-indigo-800 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-white">
                            {personalInfo.name}
                        </span>
                    </h1>
                    <h2 className="text-2xl sm:text-3xl mt-4 font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                        ./{personalInfo.title.replace(' ', '_')}
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
                        {personalInfo.bio}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href="#contact" className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/25">
                            <Terminal className="w-5 h-5 mr-2" />
                            Initialiser Contact
                            <div className="absolute inset-0 rounded-lg ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
                        </a>
                        <a href="#projects" className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm">
                            <Shield className="w-5 h-5 mr-2" />
                            Voir les Protocoles
                        </a>
                    </div>
                </motion.div>

                {/* Right: Visual Element (Cyber Card) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="relative hidden lg:block"
                >
                    <div className="relative z-10 bg-gray-900 rounded-2xl p-6 shadow-2xl border border-gray-800 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                        {/* Fake Traffic Monitor */}
                        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-4">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="text-xs text-gray-500 font-mono">traffic_monitor.exe</div>
                        </div>

                        <div className="space-y-3 font-mono text-xs">
                            <div className="flex justify-between text-gray-400">
                                <span>STATUS</span>
                                <span className="text-green-500">ACTIVE</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>UPTIME</span>
                                <span className="text-blue-400">99.9%</span>
                            </div>
                            <div className="bg-gray-800 rounded p-3 mt-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <Shield className="w-4 h-4 text-indigo-400" />
                                    <span className="text-gray-300 font-bold">Wazuh Alert</span>
                                </div>
                                <div className="text-gray-500">Event: SSH Brute Force Detected</div>
                                <div className="text-gray-500">Src: 192.168.1.105</div>
                                <div className="text-red-400 mt-1">mitigation_active: true</div>
                            </div>

                            <div className="bg-gray-800 rounded p-3">
                                <div className="flex items-center gap-2 mb-2">
                                    <Cpu className="w-4 h-4 text-green-400" />
                                    <span className="text-gray-300 font-bold">System Load</span>
                                </div>
                                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                                    <div className="w-[45%] h-full bg-green-500" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative Elements behind */}
                    <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl opacity-20 blur-xl -z-10" />
                </motion.div>

            </div>
        </section>
    )
}
