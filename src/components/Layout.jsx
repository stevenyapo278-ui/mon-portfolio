import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Moon, Download, Menu, X, Mail, Phone, MapPin, Linkedin, Github, GraduationCap } from 'lucide-react'
import { personalInfo, experiences, education } from '../data/portfolio'

export function Header({ dark, setDark }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                        SY
                    </div>
                    <span className="font-bold text-lg tracking-tight">Steven.<span className="text-indigo-600">Sec</span></span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <a href="#projects" className="text-sm font-medium hover:text-indigo-600 transition-colors">Projets</a>
                    <a href="#experience" className="text-sm font-medium hover:text-indigo-600 transition-colors">Expérience</a>
                    <a href="#formation" className="text-sm font-medium hover:text-indigo-600 transition-colors">Formation</a>
                    <a href="#certifications" className="text-sm font-medium hover:text-indigo-600 transition-colors">Certifications</a>
                    <a href="#cv" className="text-sm font-medium hover:text-indigo-600 transition-colors">CV</a>
                    <a href="#skills" className="text-sm font-medium hover:text-indigo-600 transition-colors">Skills</a>
                    <a href="#contact" className="text-sm font-medium hover:text-indigo-600 transition-colors">Contact</a>
                </nav>

                <div className="flex items-center gap-4">
                    <a
                        href="/cv-steven-yapo.pdf"
                        download="CV-Steven-Yapo.pdf"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all hover:-translate-y-0.5"
                    >
                        <Download size={16} />
                        <span>CV</span>
                    </a>

                    <button
                        onClick={() => setDark(!dark)}
                        className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {dark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button className="md:hidden p-2 text-gray-600 dark:text-gray-300" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 shadow-xl">
                    <nav className="flex flex-col gap-4">
                        <a onClick={() => setMobileMenuOpen(false)} href="#projects" className="text-sm font-medium">Projets</a>
                        <a onClick={() => setMobileMenuOpen(false)} href="#experience" className="text-sm font-medium">Expérience</a>
                        <a onClick={() => setMobileMenuOpen(false)} href="#contact" className="text-sm font-medium">Contact</a>
                    </nav>
                </div>
            )}
        </header>
    )
}

export function Experience() {
    return (
        <section id="experience" className="relative my-12 px-6 sm:px-12 py-20">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 dark:from-indigo-500/10 dark:to-purple-500/10 rounded-3xl -z-10 blur-xl"></div>
            <div className="bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl">
                <div className="mb-12 text-center md:text-left">
                    <h3 className="text-3xl font-bold">Parcours Professionnel</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Expériences terrain et académiques.</p>
                </div>

                <div className="space-y-12">
                    {experiences.map((exp, idx) => (
                        <div key={exp.id} className="relative pl-8 md:pl-0">
                            {/* Timeline line */}
                            <div className="absolute left-0 top-2 bottom-0 w-px bg-gray-200 dark:bg-gray-700 md:hidden" />
                            <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-indigo-600 md:hidden" />

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-12">
                                <div className="md:col-span-1 md:text-right">
                                    <div className="font-mono text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-1">{exp.period}</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{exp.company}</div>
                                </div>

                                <div className="md:col-span-3 pb-8 md:border-l md:border-gray-200 dark:md:border-gray-700 md:pl-12 relative">
                                    <div className="hidden md:block absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-900" />

                                    <h4 className="text-xl font-bold mb-2">{exp.role}</h4>
                                    <p className="text-gray-600 dark:text-gray-300 mb-4">{exp.description}</p>
                                    {exp.tasks && exp.tasks.length > 0 && (
                                        <ul className="space-y-2">
                                            {exp.tasks.map((task, i) => (
                                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-400" />
                                                    {task}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function Formation() {
    return (
        <section id="formation" className="relative my-6 px-6 sm:px-12 py-12">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 dark:from-indigo-500/10 dark:to-cyan-500/10 rounded-3xl -z-10 blur-xl"></div>
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl">
                <div className="mb-8">
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                        <GraduationCap className="text-indigo-600" />
                        Formation
                    </h3>
                </div>

                <div className="space-y-8">
                    {education.map((edu) => (
                        <div key={edu.id} className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between border-b border-gray-50 dark:border-gray-800 pb-4 last:border-0 last:pb-0">
                            <div>
                                <h4 className="font-bold text-lg">{edu.degree}</h4>
                                <p className="text-gray-600 dark:text-gray-400">{edu.school}</p>
                            </div>
                            <div className="text-indigo-600 dark:text-indigo-400 font-mono font-bold whitespace-nowrap bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 rounded">
                                {edu.year}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function Contact() {
    const [formData, setFormData] = React.useState({ name: '', email: '', message: '' })
    const [status, setStatus] = React.useState({ type: '', message: '' })

    const handleSubmit = (e) => {
        e.preventDefault()

        // Validation
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', message: 'Tous les champs sont requis.' })
            return
        }

        // Créer le mailto avec les données du formulaire
        const subject = `Contact Portfolio - ${formData.name}`
        const body = `Nom: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`
        const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${body}`

        // Ouvrir le client email
        window.location.href = mailtoLink

        // Reset et confirmation
        setStatus({ type: 'success', message: 'Client email ouvert ! Envoyez le message depuis votre application email.' })
        setFormData({ name: '', email: '', message: '' })

        setTimeout(() => setStatus({ type: '', message: '' }), 5000)
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        if (status.type === 'error') setStatus({ type: '', message: '' })
    }

    return (
        <section id="contact" className="py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-3xl font-bold mb-6">Restons en contact</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                    À la recherche de nouvelles opportunités en Cybersécurité (SOC, Pentest, GRC).
                    Disponible pour échanger sur vos projets ou vos besoins en sécurisation.
                </p>

                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300">
                            <Mail size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase font-bold">Email</div>
                            <a href={`mailto:${personalInfo.email}`} className="font-medium hover:text-indigo-600">{personalInfo.email}</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300">
                            <Phone size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase font-bold">Téléphone</div>
                            <div className="font-medium">{personalInfo.phone}</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-300">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase font-bold">Location</div>
                            <div className="font-medium">{personalInfo.location}</div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex gap-4">
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"><Linkedin size={18} /></a>
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-black transition-colors"><Github size={18} /></a>
                </div>
            </div>

            <form className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-700" onSubmit={handleSubmit}>
                <h4 className="font-bold text-lg mb-6">M'envoyer un message</h4>

                {status.message && (
                    <div className={`mb-4 p-3 rounded-lg text-sm ${status.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'}`}>
                        {status.message}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Nom</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="Votre nom"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="email@exemple.com"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold uppercase text-gray-500 mb-1 block">Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                            className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            placeholder="Détails de votre message..."
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
                    >
                        <Mail size={18} />
                        Envoyer via Email
                    </button>
                    <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                        Le formulaire ouvrira votre client email avec le message pré-rempli.
                    </p>
                </div>
            </form>
        </section>
    )
}
