import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import Icon from './Icon.jsx'
import TiltCard from '../TiltCard.jsx'
import ResearchShowcase from '../showcase/ResearchShowcase.jsx'
import { ProsthesisDiagram } from '../showcase/ResearchScene.jsx'
import { profile } from '../../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export default function ResearchPanel({ door }) {
  const research = door.panel.research
  const works = research.works || []
  const featured = works.find((work) => work.featured) || works[0]
  const [paperOpen, setPaperOpen] = useState(false)
  const [activeWork, setActiveWork] = useState(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!paperOpen) return undefined
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation()
        setPaperOpen(false)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [paperOpen])

  return (
    <div className="dx-research">
      <div className="dx-statline mono">
        <span>RESEARCH / 03</span>
        <span>{research.domain.toUpperCase()}</span>
        <span>PRESENTED · IOT · HEALTHCARE</span>
      </div>

      <div className="research-hero">
        <motion.div
          className="research-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="research-status">
            <span className="research-status-dot" /> {research.status}
          </span>
          <h3 className="research-title">{research.title}</h3>
          <p className="research-domain mono">{research.domain}</p>
          <p className="research-abstract">{research.abstract}</p>
          <ul className="research-focus" aria-label="Primary research focus areas">
            {research.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="research-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.66, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProsthesisDiagram />
          <span className="research-visual-caption mono">SHAP → FEATURES → XAI RISK</span>
        </motion.div>
      </div>

      <div className="research-works-head">
        <span className="mono">SELECTED RESEARCH / 01 / 03</span>
        <p>Three distinct works, shown separately — no merged or invented publication details.</p>
      </div>

      <div className="research-works">
        {works.map((work, index) => {
          const open = () => setActiveWork(work)
          return (
            <TiltCard
              as="article"
              className={`research-work is-${work.tone}${work.featured ? ' is-featured' : ''} is-clickable`}
              key={work.id}
              style={{
                '--tilt-accent': work.featured ? '#f3d9b0' : work.tone === 'teal' ? '#5fd4d8' : '#e8a7c3',
              }}
              max={9}
              scale={1.018}
              lift={-8}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.72 + index * 0.1, duration: 0.6 }}
              onClick={(event) => {
                if (event.target.closest('button, a')) return
                open()
              }}
              onKeyDown={(event) => {
                if (event.target.closest('button, a')) return
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  open()
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Open the expanded visual for ${work.title}`}
            >
              <span className="research-work-glow" aria-hidden="true" />
              <div className="research-work-head">
                <span className="research-work-index mono">0{index + 1}</span>
                <span className="research-work-icon" aria-hidden="true">
                  <Icon name={work.icon} size={24} strokeWidth={1.6} />
                </span>
              </div>
              <span className="research-work-badge mono">{work.badge}</span>
              <h4 className="research-work-title">{work.title}</h4>
              <p className="research-work-focus mono">{work.focus}</p>
              <p className="research-work-summary">{work.summary}</p>
              <span className="research-work-status mono">{work.status}</span>
              <span className="research-work-open mono">
                Open visual <ArrowUpRight size={13} />
              </span>
              {work.featured && research.paper && (
                <button
                  type="button"
                  className="research-work-link"
                  onClick={(event) => {
                    event.stopPropagation()
                    setPaperOpen(true)
                  }}
                >
                  Preview manuscript <ArrowUpRight size={14} />
                </button>
              )}
            </TiltCard>
          )
        })}
      </div>

      <div className="research-inputs">
        {research.inputs.map((input, index) => (
          <motion.div
            className="research-input"
            key={input.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + index * 0.06, duration: 0.55 }}
          >
            <span className="research-input-icon">
              <Icon name={input.icon} size={18} strokeWidth={1.6} />
            </span>
            <span className="research-input-label">{input.label}</span>
            <span className="research-input-note mono">{input.note}</span>
          </motion.div>
        ))}
      </div>

      <div className="research-note">
        <span className="mono">STATUS / IMPORTANT</span>
        <p>{research.statusNote}</p>
      </div>

      <div className="research-actions">
        <button type="button" className="dx-primary" onClick={() => setPaperOpen(true)}>
          <FileText size={15} /> {research.paper.label}
        </button>
        <a
          className="dx-link"
          href={`mailto:${profile.email}?subject=${encodeURIComponent('Research — information request')}`}
        >
          Request information <ArrowUpRight size={14} />
        </a>
        <span className="mono research-actions-meta">THREE RESEARCH WORKS · 2026</span>
      </div>

      <AnimatePresence>
        {paperOpen && (
          <motion.div
            className="doc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="paper-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              className="doc-modal-backdrop"
              aria-label="Close paper preview"
              onClick={() => setPaperOpen(false)}
            />
            <motion.div
              className="doc-modal-card is-wide"
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <header className="doc-modal-head">
                <div>
                  <span className="mono doc-modal-eyebrow">MANUSCRIPT PREVIEW</span>
                  <h3 id="paper-preview-title">{featured?.title || research.title}</h3>
                  <p>{research.domain}</p>
                </div>
                <button
                  type="button"
                  className="doc-modal-close"
                  onClick={() => setPaperOpen(false)}
                  aria-label="Close paper preview"
                  ref={closeRef}
                >
                  <X size={18} />
                </button>
              </header>

              <div className="doc-modal-body is-pdf">
                <iframe
                  className="doc-frame"
                  src={asset(research.paper.file)}
                  title="Research manuscript preview"
                />
              </div>

              <footer className="doc-modal-foot">
                <a className="dx-link" href={asset(research.paper.file)} target="_blank" rel="noreferrer noopener">
                  Open manuscript <ArrowUpRight size={14} />
                </a>
                <span className="mono">ESC TO CLOSE</span>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeWork && (
          <ResearchShowcase work={activeWork} research={research} onClose={() => setActiveWork(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
