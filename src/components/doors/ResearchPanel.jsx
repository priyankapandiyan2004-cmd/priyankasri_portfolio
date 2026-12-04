import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, FileText, Mail, X } from 'lucide-react'
import Icon from './Icon.jsx'
import { profile } from '../../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export default function ResearchPanel({ door }) {
  const research = door.panel.research
  const works = research.works || []
  const featured = works.find((work) => work.featured) || works[0]
  const [paperOpen, setPaperOpen] = useState(false)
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
        {works.map((work, index) => (
          <motion.article
            className={`research-work is-${work.tone}${work.featured ? ' is-featured' : ''}`}
            key={work.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72 + index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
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
            {work.featured && research.paper && (
              <button type="button" className="research-work-link" onClick={() => setPaperOpen(true)}>
                Preview manuscript <ArrowUpRight size={14} />
              </button>
            )}
          </motion.article>
        ))}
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
    </div>
  )
}

function ProsthesisDiagram() {
  const sensors = [
    { x: 194, y: 139, label: 'PRESSURE', delay: '0s' },
    { x: 246, y: 160, label: 'TEMP', delay: '0.8s' },
    { x: 208, y: 196, label: 'HUMIDITY', delay: '1.6s' },
    { x: 252, y: 219, label: 'USAGE', delay: '2.4s' },
    { x: 196, y: 246, label: 'SYMPTOMS', delay: '3.2s' },
  ]

  return (
    <svg
      className="prosthesis-svg"
      viewBox="0 0 460 360"
      role="img"
      aria-label="Illustration of a lower-limb prosthesis with pressure, temperature, humidity and usage sensors feeding an explainable AI model"
    >
      <defs>
        <linearGradient id="prosthesis-limb" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#3a2b5e" />
          <stop offset="55%" stopColor="#241b3d" />
          <stop offset="100%" stopColor="#161225" />
        </linearGradient>
        <linearGradient id="prosthesis-metal" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#9fb4cc" />
          <stop offset="50%" stopColor="#5d6d81" />
          <stop offset="100%" stopColor="#313b48" />
        </linearGradient>
        <linearGradient id="prosthesis-accent" x1="0" x2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#4cc9ff" />
        </linearGradient>
        <radialGradient id="prosthesis-halo" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="1" y="1" width="458" height="358" rx="18" fill="#0a0914" stroke="#2b2240" />
      <rect x="1" y="1" width="458" height="358" rx="18" fill="url(#prosthesis-halo)" />
      <g stroke="#221b36" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 52} y1="18" x2={20 + i * 52} y2="342" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="18" y1={24 + i * 50} x2="442" y2={24 + i * 50} />
        ))}
      </g>

      <text x="24" y="34" fill="#7e7398" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        RESIDUAL LIMB / SOCKET
      </text>
      <text x="332" y="34" fill="#7e7398" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        EXPLAINABLE AI
      </text>

      <path
        d="M172 62 C168 96 154 112 160 150 C163 172 176 184 178 210 L178 312 L206 312 L206 214 C210 190 230 178 236 152 C242 120 226 96 224 62 Z"
        fill="url(#prosthesis-limb)"
        stroke="#5b4a86"
        strokeWidth="1.4"
      />
      <path
        d="M160 150 C178 160 222 160 236 152"
        fill="none"
        stroke="#7c6aa8"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <text x="158" y="128" fill="#9c8fc0" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        SOCKET
      </text>

      <path d="M186 260 L186 332" stroke="url(#prosthesis-metal)" strokeWidth="7" strokeLinecap="round" />
      <path d="M186 332 L212 332" stroke="url(#prosthesis-metal)" strokeWidth="8" strokeLinecap="round" />
      <path d="M186 300 L206 300" stroke="#4a5666" strokeWidth="3" />
      <rect x="181" y="256" width="10" height="10" rx="2" fill="#5d6d81" />

      {sensors.map((sensor, index) => (
        <g key={sensor.label}>
          <circle
            className="sensor-ring"
            cx={sensor.x}
            cy={sensor.y}
            r="11"
            fill="none"
            stroke="url(#prosthesis-accent)"
            strokeWidth="1.2"
            style={{ animationDelay: sensor.delay }}
          />
          <circle className="sensor-node" cx={sensor.x} cy={sensor.y} r="3.4" fill="#7af0ff" style={{ animationDelay: sensor.delay }} />
          <circle cx={sensor.x} cy={sensor.y} r="7" fill="none" stroke="#4cc9ff" strokeOpacity="0.35" />
          <path
            d={`M${sensor.x + 10} ${sensor.y} C ${sensor.x + 46} ${sensor.y}, 292 ${120 + index * 34}, 314 ${140 + index * 28}`}
            fill="none"
            stroke="#7c5db8"
            strokeWidth="1"
            strokeDasharray="3 5"
            opacity="0.75"
          />
          <text
            x={index % 2 === 0 ? 36 : 36}
            y={132 + index * 28}
            fill="#8f82ab"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            {sensor.label}
          </text>
        </g>
      ))}

      <rect x="314" y="102" width="118" height="158" rx="12" fill="#100d1d" stroke="#4c3b74" />
      <rect x="314" y="102" width="118" height="158" rx="12" fill="url(#prosthesis-halo)" />
      <text x="328" y="124" fill="#c9b8ee" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
        SHAP / RISK
      </text>
      <line x1="328" y1="134" x2="418" y2="134" stroke="#3b2f58" />
      {[
        { y: 150, w: 62, label: 'LOW', color: '#34d8a0' },
        { y: 178, w: 82, label: 'MOD', color: '#ffd27a' },
        { y: 206, w: 44, label: 'HIGH', color: '#c084fc' },
      ].map((bar) => (
        <g key={bar.label}>
          <text x="328" y={bar.y + 6} fill="#7e7398" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
            {bar.label}
          </text>
          <rect x="356" y={bar.y} width="62" height="7" rx="3.5" fill="#241d38" />
          <rect
            className="xai-bar"
            x="356"
            y={bar.y}
            width={bar.w}
            height="7"
            rx="3.5"
            fill={bar.color}
            opacity="0.85"
            style={{ animationDelay: `${bar.y / 180}s` }}
          />
        </g>
      ))}
      <text x="328" y="240" fill="#7e7398" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
        WHY THIS PREDICTION?
      </text>
      <circle cx="402" cy="236" r="2.4" fill="#7af0ff">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
