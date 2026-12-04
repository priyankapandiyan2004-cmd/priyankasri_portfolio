import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, X } from 'lucide-react'
import ProjectsPanel from './ProjectsPanel.jsx'
import SkillsPanel from './SkillsPanel.jsx'
import CertificationsPanel from './CertificationsPanel.jsx'
import ResearchPanel from './ResearchPanel.jsx'
import AboutPanel from './AboutPanel.jsx'

const PANELS = {
  projects: ProjectsPanel,
  skills: SkillsPanel,
  certifications: CertificationsPanel,
  research: ResearchPanel,
  about: AboutPanel,
}

export default function DoorContent({ door, onClose }) {
  const closeRef = useRef(null)
  const Panel = PANELS[door.id]

  useEffect(() => {
    const timer = window.setTimeout(() => closeRef.current?.focus(), 650)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <motion.div
      className="door-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.button
        type="button"
        className="door-content-veil"
        aria-label="Close the content and return to the door hall"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ delay: 0.22, duration: 0.5 }}
      />

      <motion.div
        className={`door-content-panel tone-${door.tone}`}
        style={{ '--accent': door.accent, '--accent-2': door.accent2 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`door-panel-${door.id}`}
        initial={{ opacity: 0, y: 54, scale: 0.975 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.985, transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } }}
        transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="door-content-ambient" aria-hidden="true">
          <span className="door-content-glow" />
          <span className="door-content-grid" />
          <span className="door-content-beam" />
        </div>

        <header className="door-content-head">
          <div className="door-content-heading">
            <span className="mono door-content-eyebrow">
              <span className="door-content-dot" /> {door.eyebrow}
            </span>
            <h2 id={`door-panel-${door.id}`}>{door.contentTitle}</h2>
            <p>{door.contentIntro}</p>
          </div>
          <button
            type="button"
            className="door-content-close"
            onClick={onClose}
            aria-label="Close and return to the door hall"
            ref={closeRef}
          >
            <span className="mono">CLOSE</span>
            <X size={18} />
          </button>
        </header>

        <div className="door-content-body">
          <Panel door={door} />
        </div>

        <footer className="door-content-foot">
          <button type="button" className="door-content-back" onClick={onClose}>
            <ArrowLeft size={15} /> Back to the hall
          </button>
          <span className="mono door-content-foot-label">
            DOOR {door.index} / {door.label}
          </span>
          <span className="mono door-content-foot-hint">ESC TO CLOSE</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
