import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Download, Mail } from 'lucide-react'
import Door from './Door.jsx'
import { doors as allDoors, entrance } from '../../data/doors.js'
import { profile } from '../../data/portfolio.js'

const HallAtmosphere = lazy(() => import('../three/HallAtmosphere.jsx'))

const resetCamera = (element) => {
  if (!element) return
  element.style.setProperty('--cam-x', '0px')
  element.style.setProperty('--cam-y', '0px')
  element.style.setProperty('--cam-rx', '0deg')
  element.style.setProperty('--cam-ry', '0deg')
}

const handleCamera = (event, reduced) => {
  if (reduced || event.pointerType !== 'mouse') return
  const element = event.currentTarget
  const rect = element.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  element.style.setProperty('--cam-x', `${x * -30}px`)
  element.style.setProperty('--cam-y', `${y * -20}px`)
  element.style.setProperty('--cam-ry', `${x * 5.5}deg`)
  element.style.setProperty('--cam-rx', `${y * -3.4}deg`)
}

const DUST = Array.from({ length: 22 }, (_, index) => {
  const a = (index * 97.31) % 100
  const b = (index * 61.77 + 9) % 100
  return {
    left: 3 + (a / 100) * 94,
    top: 6 + (b / 100) * 88,
    size: 1 + ((index * 5) % 4) * 0.6,
    delay: -((index * 2.13) % 16),
    duration: 12 + ((index * 3) % 12),
  }
})

export default function DoorHall({ activeDoor, onOpen, onBack, onContact, onClassic, reduced }) {
  return (
    <motion.section
      className={`door-hall${activeDoor ? ' has-open-door' : ''}`}
      aria-label="The door hall"
      initial={{ opacity: 0, scale: 0.965 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(8px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={(event) => handleCamera(event, reduced)}
      onPointerLeave={(event) => resetCamera(event.currentTarget)}
    >
      <div className="hall-env" aria-hidden="true">
        <div className="hall-haze" />
        <div className="hall-glow hall-glow-a" />
        <div className="hall-glow hall-glow-b" />
        <div className="hall-glow hall-glow-c" />
        <Suspense fallback={null}>
          <HallAtmosphere reduced={reduced} />
        </Suspense>

        <div className="hall-architecture">
          <div className="hall-wall hall-wall-l" />
          <div className="hall-wall hall-wall-r" />
          <div className="hall-ceiling" />
          <div className="hall-floor" />
          <div className="hall-floor-grid" />
          <div className="hall-beam hall-beam-a" />
          <div className="hall-beam hall-beam-b" />
          <div className="hall-pillar hall-pillar-l">
            <span />
            <span />
            <span />
          </div>
          <div className="hall-pillar hall-pillar-r">
            <span />
            <span />
            <span />
          </div>
          <div className="hall-arch" />
        </div>

        <div className="hall-rays">
          <span className="hall-ray hall-ray-a" />
          <span className="hall-ray hall-ray-b" />
          <span className="hall-ray hall-ray-c" />
        </div>

        <div className="hall-dust">
          {DUST.map((particle, index) => (
            <span
              key={index}
              className="hall-dust-particle"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}
        </div>

        <div className="hall-scanlines" />
        <div className="hall-vignette" />
      </div>

      <header className="hall-hud">
        <div className="hall-brand">
          <span className="hall-brand-mark">PS</span>
          <span className="hall-brand-text">
            <strong>{profile.shortName}</strong>
            <span className="mono">DOOR HALL / 2026</span>
          </span>
        </div>

        <nav className="hall-nav" aria-label="Door experience controls">
          <a
            className="hall-nav-link hall-nav-resume"
            href={`${import.meta.env.BASE_URL}${profile.resume}`}
            download="Priyanka_Sri_Resume.pdf"
            aria-label="Download Resume (PDF)"
          >
            <Download size={15} />
            <span>Download Resume</span>
          </a>
          <button type="button" className="hall-nav-link" onClick={onContact} aria-label="Open contact options">
            <Mail size={15} />
            <span>Contact</span>
          </button>
          <button type="button" className="hall-nav-link" onClick={onClassic}>
            <ArrowUpRight size={15} />
            <span>Classical Side</span>
          </button>
          <button type="button" className="hall-nav-link hall-nav-back" onClick={onBack}>
            <ArrowLeft size={15} />
            <span>Entrance</span>
          </button>
        </nav>
      </header>

      <div className="hall-scroll">
        <div className="hall-intro">
          <motion.span
            className="hall-eyebrow mono"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            THE ATRIUM <i /> CHOOSE A DOOR
          </motion.span>
          <motion.h1
            className="hall-title"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.33, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Five doors. <span>One story.</span>
          </motion.h1>
          <motion.p
            className="hall-sub"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7 }}
          >
            Open a door to walk into a different chapter of <b>{entrance.name}</b>. Each one swings open with its own
            light — projects, skills, credentials, research and the person behind the work.
          </motion.p>
        </div>

        <div className="door-stage">
          <div className="door-stage-glow" aria-hidden="true" />
          <div className="door-wall">
            {allDoors.map((door, index) => (
              <Door
                key={door.id}
                door={door}
                index={index}
                isActive={activeDoor?.id === door.id}
                dimmed={Boolean(activeDoor) && activeDoor.id !== door.id}
                onOpen={onOpen}
                reduced={reduced}
              />
            ))}
          </div>
          <div className="door-stage-floor" aria-hidden="true">
            <span />
          </div>
        </div>

        <motion.div
          className="hall-foot"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <span className="mono">
            <i className="hall-foot-dot" /> CLICK A DOOR · ESC TO CLOSE
          </span>
          <span className="hall-foot-links mono">
            <a href={profile.github} target="_blank" rel="noreferrer noopener">
              GITHUB <ArrowUpRight size={12} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              LINKEDIN <ArrowUpRight size={12} />
            </a>
            <a href={`mailto:${profile.email}`}>
              EMAIL <ArrowUpRight size={12} />
            </a>
          </span>
        </motion.div>
      </div>
    </motion.section>
  )
}
