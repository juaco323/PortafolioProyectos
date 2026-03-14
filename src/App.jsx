import { useEffect, useState } from 'react'
import { useScrollAnimation } from './hooks/useScrollAnimation'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Timeline from './components/Timeline'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useScrollAnimation()

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isDesktopPointer) return

    const handleMouseMove = (event) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell relative min-h-screen overflow-x-hidden text-white">
      <div aria-hidden="true" className="blob blob-one pointer-events-none absolute -left-40 -top-32 h-[42rem] w-[42rem] rounded-full bg-cyan-400/20 blur-2xl" />
      <div aria-hidden="true" className="blob blob-two pointer-events-none absolute -right-24 top-1/3 h-[36rem] w-[36rem] rounded-full bg-blue-500/20 blur-2xl" />
      <div aria-hidden="true" className="blob blob-three pointer-events-none absolute bottom-0 left-1/2 h-[33rem] w-[33rem] -translate-x-1/2 rounded-full bg-sky-300/10 blur-2xl" />
      <div aria-hidden="true" className="blob blob-four pointer-events-none absolute left-[10%] top-[40%] h-56 w-56 rounded-full bg-cyan-300/20 blur-2xl" />
      <div aria-hidden="true" className="blob blob-five pointer-events-none absolute right-[16%] top-[60%] h-64 w-64 rounded-full bg-blue-400/20 blur-2xl" />
      <div aria-hidden="true" className="blob blob-six pointer-events-none absolute left-[42%] top-[14%] h-48 w-48 rounded-full bg-sky-200/15 blur-2xl" />
      <div aria-hidden="true" className="cursor-aura" />

      <div className="relative z-10">
        <Header theme={theme} onToggleTheme={handleToggleTheme} />
        <Hero />
        <About />
        <Services />
        <Timeline />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App