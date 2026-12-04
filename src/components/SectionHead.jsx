import { motion } from 'framer-motion'

export function Reveal({ children, className = '', delay = 0, amount = 0.18 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function SectionHead({ eyebrow, title, number, meta }) {
  return (
    <div className="section-head">
      <div className="section-head-main">
        <div className="section-eyebrow mono">
          <span className="eyebrow-mark" />
          {eyebrow}
        </div>
        <h2 className="section-title display">{title}</h2>
      </div>
      <div className="section-head-side">
        {meta && <p className="section-meta">{meta}</p>}
        <span className="section-num display" aria-hidden="true">
          {number}
        </span>
      </div>
    </div>
  )
}
