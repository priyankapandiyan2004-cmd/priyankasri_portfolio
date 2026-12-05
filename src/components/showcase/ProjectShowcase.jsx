import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, X } from 'lucide-react'
import ProjectScene, { normalizeProjectKind } from './ProjectScene.jsx'
import { profile } from '../../data/portfolio.js'

export default function ProjectShowcase({ project, projects = [], onClose, onSelect }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  if (!project) return null

  const list = projects.length ? projects : [project]
  const currentIndex = Math.max(0, list.findIndex((item) => item.title === project.title))
  const nextProject = list.length > 1 ? list[(currentIndex + 1) % list.length] : null
  const stack = project.tech || project.stack || []
  const points = project.points || []
  const accent = project.accent || '#c4a8ff'

  return (
    <motion.div
      className="doc-modal project-showcase"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-showcase-title"
      style={{ '--accent': accent }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <button type="button" className="doc-modal-backdrop" aria-label="Close project view" onClick={onClose} />

      <motion.div
        className="doc-modal-card is-wide showcase-card"
        initial={{ opacity: 0, y: 38, scale: 0.96, rotateX: 4 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="doc-modal-head showcase-head">
          <div>
            <span className="mono doc-modal-eyebrow">PROJECT / EXPANDED VIEW</span>
            <h3 id="project-showcase-title">{project.title}</h3>
            <p>{project.subtitle || project.tag}</p>
          </div>
          <button type="button" className="doc-modal-close" onClick={onClose} aria-label="Close project view" ref={closeRef}>
            <X size={18} />
          </button>
        </header>

        <div className="showcase-body">
          <div className="showcase-visual">
            <ProjectScene kind={normalizeProjectKind(project.glyph)} />
            <span className="showcase-visual-tag mono">{project.tag || 'SELECTED BUILD'}</span>
          </div>

          <div className="showcase-info">
            <span className="showcase-kicker mono">WHAT IT DOES</span>
            <p className="showcase-summary">{project.summary}</p>

            {points.length > 0 && (
              <>
                <span className="showcase-kicker mono">BUILD NOTES</span>
                <ul className="showcase-points">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            )}

            <span className="showcase-kicker mono">BUILT WITH</span>
            <ul className="showcase-stack">
              {stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="showcase-actions">
              <a
                className="dx-primary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project walkthrough — ${project.title}`)}`}
              >
                <Mail size={15} /> Ask about this build <ArrowUpRight size={14} />
              </a>
              {nextProject && onSelect && (
                <button type="button" className="showcase-next" onClick={() => onSelect(nextProject)}>
                  Next build: {nextProject.title} <ArrowUpRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <footer className="doc-modal-foot">
          <span className="mono">INTERACTIVE VISUAL · CONCEPT ILLUSTRATION</span>
          <span className="mono">ESC TO CLOSE</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
