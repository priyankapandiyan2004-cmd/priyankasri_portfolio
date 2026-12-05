import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Eye, FileText, Mail, X } from 'lucide-react'
import Icon from './Icon.jsx'
import TiltCard from '../TiltCard.jsx'
import { profile } from '../../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export default function CertificationsPanel({ door }) {
  const { certifications, note } = door.panel
  const [preview, setPreview] = useState(null)
  const closeRef = useRef(null)

  const withFile = certifications.filter((item) => item.file)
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
    <div className="dx-certs">
      <div className="dx-statline mono">
        <span>07 CREDENTIALS</span>
        <span>{withFile.length} ORIGINAL FILES</span>
        <span>LEARNING / 2024—2026</span>
      </div>

      <p className="dx-note">{note}</p>

      <div className="dx-cert-grid">
        {certifications.map((cert, index) => (
          <TiltCard
            as="button"
            type="button"
            className={`dx-cert-card${cert.file ? ' has-file' : ''}`}
            key={cert.title}
            style={{ '--tilt-accent': '#f0b87a' }}
            max={11}
            scale={1.03}
            lift={-10}
            onClick={() => setPreview(cert)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.58 + index * 0.06, duration: 0.6 }}
            aria-label={`Preview ${cert.title}`}
          >
            <span className="dx-cert-art" aria-hidden="true">
              <span className="dx-cert-art-grid" />
              <span className="dx-cert-art-glow" />
              <span className="dx-cert-glyph">
                <Icon name={cert.icon} size={30} strokeWidth={1.4} />
              </span>
              <span className="dx-cert-art-id mono">PS / CREDENTIAL {String(index + 1).padStart(2, '0')}</span>
              <span className="dx-cert-art-sheen" />
              {cert.file && <span className="dx-cert-file-badge mono">{isPdfLabel(cert) ? 'PDF' : 'IMG'}</span>}
            </span>
            <span className="dx-cert-meta">
              <span className="dx-cert-title">{cert.title}</span>
              {cert.issuer && <span className="dx-cert-issuer">{cert.issuer}</span>}
              <span className="dx-cert-open mono">
                <Eye size={13} /> {cert.file ? 'Preview file' : 'View record'}
              </span>
            </span>
          </TiltCard>
        ))}
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div
            className="doc-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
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
                  <h3 id="cert-preview-title">{preview.title}</h3>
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
    </div>
  )
}

function isPdfLabel(cert) {
  return cert.file?.toLowerCase().endsWith('.pdf')
}
