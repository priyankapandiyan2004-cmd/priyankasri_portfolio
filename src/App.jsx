import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Education from './components/Education.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Certifications from './components/Certifications.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import Preloader from './components/Preloader.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import SceneBoundary from './components/SceneBoundary.jsx'
import DoorExperience from './components/doors/DoorExperience.jsx'
import PortfolioChatbot from './components/chatbot/PortfolioChatbot.jsx'

const Scene = lazy(() => import('./components/Scene.jsx'))

export default function App() {
  const [loading, setLoading] = useState(true)
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setLoading(false), reduced ? 300 : 1250)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? Math.min(1, window.scrollY / max) : 0
    }
    const onPointer = (event) => {
      mouseRef.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: (event.clientY / window.innerHeight) * 2 - 1,
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointer, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointer)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>
      <SceneBoundary>
        <Suspense fallback={null}>
          <Scene scrollRef={scrollRef} mouseRef={mouseRef} />
        </Suspense>
      </SceneBoundary>
      <CursorGlow />
      <div className="page-grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <DoorExperience />
      <PortfolioChatbot />
    </>
  )
}
