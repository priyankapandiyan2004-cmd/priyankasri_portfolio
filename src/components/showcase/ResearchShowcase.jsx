import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, FileText, X } from 'lucide-react'
import ResearchScene from './ResearchScene.jsx'
import SceneStage from './SceneStage.jsx'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const LAYERS = {
  'skin-risk': [
    { label: 'SENSOR DATA', pos: 'tl', z: 56 },
    { label: 'XAI · SHAP', pos: 'tr', z: 42 },
    { label: 'RISK LEVELS', pos: 'br', z: 30 },
  ],
  'fire-detection': [
    { label: 'TEMP + SMOKE', pos: 'tl', z: 56 },
    { label: 'EDGE ALERT', pos: 'tr', z: 42 },
    { label: 'DASHBOARD', pos: 'br', z: 30 },
  ],
  'healthcare-ai': [
    { label: 'PATIENT DATA', pos: 'tl', z: 56 },
    { label: 'AI ASSIST', pos: 'tr', z: 42 },
    { label: 'CLINICIAN DECIDES', pos: 'br', z: 30 },
  ],
}

const OBJECTIVES = {
  'skin-risk':
    'Explore whether multimodal socket-interface data and explainable AI can support earlier identification of skin risk for lower-limb prosthesis users.',
  'fire-detection':
    'Explore a sensor-based approach that detects fire conditions in an environment and raises a timely alert for monitoring.',
  'healthcare-ai':
    'Explore how AI can support healthcare services and data-informed decisions while keeping clinicians in control.',
}

const APPROACH = {
  'skin-risk': [
    'Pressure, temperature, humidity, usage duration and reported symptoms as inputs.',
    'Random Forest and XGBoost proposed as candidate classifiers.',
    'SHAP proposed to explain Low, Moderate and High risk predictions.',
  ],
  'fire-detection': [
    'Temperature and smoke sensors monitor the environment.',
    'Readings are compared against fire-risk conditions.',
    'An alert is raised to a monitoring dashboard for review.',
  ],
  'healthcare-ai': [
    'Patient data is organised for AI-assisted analysis.',
    'Patterns and summaries inform clinical decisions.',
    'Healthcare professionals review and retain the final decision.',
  ],
}

export default function ResearchShowcase({ work, research, onClose }) {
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

  if (!work) return null

  const featured = Boolean(work.featured)
  const objective = OBJECTIVES[work.id] || work.summary
  const approach = APPROACH[work.id] || []

  return (
    <motion.div
      className="doc-modal research-showcase"
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-showcase-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <button type="button" className="doc-modal-backdrop" aria-label="Close research view" onClick={onClose} />

      <motion.div
        className={`doc-modal-card is-wide research-showcase-card is-${work.tone || 'violet'}`}
        initial={{ opacity: 0, y: 38, scale: 0.96, rotateX: 6, rotateY: 3 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="doc-modal-head showcase-head">
          <div>
            <span className="mono doc-modal-eyebrow">{featured ? 'PRIMARY RESEARCH' : 'RESEARCH WORK'}</span>
            <h3 id="research-showcase-title">{work.title}</h3>
            <p>{work.status}</p>
          </div>
          <button type="button" className="doc-modal-close" onClick={onClose} aria-label="Close research view" ref={closeRef}>
            <X size={18} />
          </button>
        </header>

        <div className="showcase-body research-showcase-body">
          <SceneStage
            className="showcase-visual research-showcase-visual"
            variant="research"
            accent={work.tone === 'teal' ? '#5fd4d8' : work.tone === 'pink' ? '#e8a7c3' : '#b59af5'}
            tag={work.badge}
            layers={LAYERS[work.id] || []}
          >
            <ResearchScene kind={work.id} />
          </SceneStage>

          <div className="showcase-info">
            <span className="showcase-kicker mono">OBJECTIVE</span>
            <p className="showcase-summary">{objective}</p>

            <span className="showcase-kicker mono">WHAT THIS EXPLORES</span>
            <p className="showcase-summary">{work.summary}</p>

            {approach.length > 0 && (
              <>
                <span className="showcase-kicker mono">APPROACH / FOCUS</span>
                <ul className="showcase-points">
                  {approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            {featured && research?.statusNote && (
              <p className="research-framework-note">
                <strong>Framework note:</strong> {research.statusNote}
              </p>
            )}

            <div className="showcase-actions">
              {featured && research?.paper?.file && (
                <a className="dx-primary" href={asset(research.paper.file)} target="_blank" rel="noreferrer noopener">
                  <FileText size={15} /> Open manuscript <ArrowUpRight size={14} />
                </a>
              )}
              <span className="mono research-showcase-focus">{work.focus}</span>
            </div>
          </div>
        </div>

        <footer className="doc-modal-foot">
          <span className="mono">ILLUSTRATIVE RESEARCH VISUAL · NOT A CLINICAL DEVICE</span>
          <span className="mono">ESC TO CLOSE</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
