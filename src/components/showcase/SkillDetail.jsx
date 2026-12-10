import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import SkillGlyph from './SkillGlyph.jsx'
import SkillEnvironment from './SkillEnvironment.jsx'
import { getGroupInfo, getItemInfo } from '../../data/skillDetails.js'

export default function SkillDetail({ group, onClose }) {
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

  if (!group) return null

  const info = getGroupInfo(group.title)

  return (
    <motion.div
      className="doc-modal skill-detail"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-detail-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <button type="button" className="doc-modal-backdrop" aria-label="Close skill details" onClick={onClose} />

      <motion.div
        className="doc-modal-card skill-detail-card"
        initial={{ opacity: 0, y: 34, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 22, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="doc-modal-head">
          <div>
            <span className="mono doc-modal-eyebrow">SKILL DETAIL</span>
            <h3 id="skill-detail-title">{group.title}</h3>
            <p>{info.blurb}</p>
          </div>
          <button type="button" className="doc-modal-close" onClick={onClose} aria-label="Close skill details" ref={closeRef}>
            <X size={18} />
          </button>
        </header>

        <div className="skill-detail-body">
          <SkillEnvironment title={group.title} icon={group.icon} detail className="skill-detail-env" />

          <ul className="skill-detail-list">
            {group.items.map((item) => {
              const detail = getItemInfo(item)
              return (
                <li key={item}>
                  <span className="skill-detail-icon" aria-hidden="true">
                    <SkillGlyph name={item} />
                  </span>
                  <div>
                    <strong>{item}</strong>
                    <p>{detail.desc}</p>
                    {detail.proof && <span className="skill-detail-proof mono">USED IN · {detail.proof}</span>}
                  </div>
                </li>
              )
            })}
          </ul>

          {info.use && (
            <div className="skill-detail-use">
              <span className="mono">WHERE IT SHOWS UP</span>
              <p>{info.use}</p>
            </div>
          )}

          <p className="skill-detail-note mono">NO PERCENTAGE SCORES · DESCRIBED HONESTLY</p>
        </div>

        <footer className="doc-modal-foot">
          <span className="mono">{group.items.length} SKILLS IN THIS GROUP</span>
          <span className="mono">ESC TO CLOSE</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
