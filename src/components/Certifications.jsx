import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  Database,
  FileText,
  GraduationCap,
  Headphones,
  Mail,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import TiltCard from './TiltCard.jsx'
import { award, certifications, languages, profile } from '../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const icons = {
  chart: BarChart3,
  tag: Sparkles,
  award: Trophy,
  monitor: Headphones,
  database: Database,
  sparkles: Sparkles,
  graduation: GraduationCap,
}

export default function Certifications() {
  const [preview, setPreview] = useState(null)
  const closeRef = useRef(null)
  const isPdf = preview?.file?.toLowerCase().endsWith('.pdf')

  useEffect(() => {
    if (!preview) return undefined
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation()
        setPreview(null)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [preview])

  return (
    <section className="section certifications" id="certifications">
      <Reveal>
        <SectionHead
          eyebrow="About / Recognition"
          title="Certifications"
          number="06"
          meta="A record of deliberate learning — across data, development and emerging tech."
        />
      </Reveal>

      <div className="cert-grid">
        {certifications.map((cert, index) => {
          const Icon = icons[cert.icon] || Sparkles
          return (
            <Reveal delay={index * 0.04} key={cert.title}>
              <TiltCard
                as="button"
                type="button"
                className="cert-card is-clickable"
                style={{ '--tilt-accent': '#f0b87a' }}
                max={10}
                scale={1.025}
                lift={-8}
                onClick={() => setPreview(cert)}
                aria-haspopup="dialog"
                aria-label={`Preview ${cert.title}`}
              >
                <span className="cert-icon">
                  <Icon size={18} strokeWidth={1.6} />
                </span>
                <div>
                  <h3>{cert.title}</h3>
                  <span>{cert.issuer}</span>
                </div>
                {cert.file && <span className="cert-file-badge mono">PDF</span>}
                <span className="cert-index mono">{String(index + 1).padStart(2, '0')}</span>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="award-row" delay={0.08}>
        <span className="award-icon">
          <Trophy size={20} />
        </span>
        <p>{award}</p>
        <span className="award-tag mono">WINNER</span>
      </Reveal>

      <Reveal className="language-row" delay={0.12}>
        <span className="mono language-label">LANGUAGES</span>
        {languages.map((language) => (
          <span className="language-pill" key={language}>
            {language}
          </span>
        ))}
      </Reveal>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="doc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-classic-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <button
              type="button"
              className="doc-modal-backdrop"
              aria-label="Close certificate preview"
              onClick={() => setPreview(null)}
            />
            <motion.div
              className="doc-modal-card"
              initial={{ opacity: 0, y: 34, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <header className="doc-modal-head">
                <div>
                  <span className="mono doc-modal-eyebrow">CERTIFICATE RECORD</span>
                  <h3 id="cert-classic-title">{preview.title}</h3>
                  {preview.issuer && <p>{preview.issuer}</p>}
                </div>
                <button
                  type="button"
                  className="doc-modal-close"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  ref={closeRef}
                >
                  <X size={18} />
                </button>
              </header>

              <div className={`doc-modal-body${isPdf ? ' is-pdf' : ''}`}>
                {preview.file ? (
                  isPdf ? (
                    <iframe className="doc-frame" src={asset(preview.file)} title={`${preview.title} certificate`} />
                  ) : (
                    <img className="doc-image" src={asset(preview.file)} alt={`${preview.title} certificate`} />
                  )
                ) : (
                  <div className="doc-empty">
                    <span className="doc-empty-icon">
                      <FileText size={32} strokeWidth={1.3} />
                    </span>
                    <strong>Original file not uploaded yet</strong>
                    <p>
                      No certificate image or PDF has been added for this record, and nothing has been recreated.
                      The original can be requested directly.
                    </p>
                    <a
                      className="dx-link"
                      href={`mailto:${profile.email}?subject=${encodeURIComponent(`Certificate copy — ${preview.title}`)}`}
                    >
                      <Mail size={14} /> Request a copy
                    </a>
                  </div>
                )}
              </div>

              <footer className="doc-modal-foot">
                {preview.file ? (
                  <a className="dx-link" href={asset(preview.file)} target="_blank" rel="noreferrer">
                    Open original <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="mono">FILE PENDING · NO GENERATED CERTIFICATE</span>
                )}
                <span className="mono">ESC TO CLOSE</span>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
