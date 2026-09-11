import { useEffect, useState } from 'react'
import Lenis from 'lenis'

import Loader from './components/Layout/Loader'
import Cursor from './components/Layout/Cursor'
import ScrollProgressBar from './components/Layout/ScrollProgressBar'
import BackToTop from './components/Layout/BackToTop'
import Nav from './components/Layout/Nav'
import SideDots from './components/Layout/SideDots'

import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import TechStack from './components/TechStack/TechStack'
import Projects from './components/Projects/Projects'
import Journey from './components/Journey/Journey'
import Milestones from './components/Milestones/Milestones'
import Certificates from './components/Certificates/Certificates'
import Education from './components/Education/Education'
import Resume from './components/Resume/Resume'
import GithubSection from './components/Github/GithubSection'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  const [loading, setLoading] = useState(true)

  // Smooth scrolling via Lenis
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  // Loading screen
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Loader show={loading} />
      <Cursor />
      <ScrollProgressBar />
      <Nav theme={theme} toggleTheme={toggle} />
      <SideDots />

      <main>
        <Hero />
        <About />
        <Skills />
        <TechStack />
        <Projects />
        <Journey />
        <Milestones />
        <Certificates />
        <Education />
        <Resume />
        <GithubSection />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}
