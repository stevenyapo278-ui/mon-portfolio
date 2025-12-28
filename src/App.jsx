import React, { useState } from 'react'
import { Header, Experience, Formation, Contact } from './components/Layout'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Stats from './components/Stats'
import Blog from './components/Blog'
import CVViewer from './components/CVViewer'
import Certifications from './components/Certifications'

export default function ModernPortfolio() {
  const [dark, setDark] = useState(false)

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 transition-colors duration-300 font-sans selection:bg-indigo-500/30">

        <Header dark={dark} setDark={setDark} />

        <main className="max-w-6xl mx-auto px-6 pt-16">
          <Hero />
          <Stats />
          <Skills />
          <Projects />
          <Experience />
          <Formation />
          <Certifications />
          <CVViewer />
          <Blog />
          <Contact />

          <footer className="py-12 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-500 dark:text-gray-600">
            <p>© {new Date().getFullYear()} Steven Yapo. Security Operations Center. All systems operational.</p>
          </footer>
        </main>
      </div>
    </div>
  )
}