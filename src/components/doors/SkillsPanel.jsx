import { motion } from 'framer-motion'
import Icon from './Icon.jsx'

export default function SkillsPanel({ door }) {
  const groups = door.panel.skills

  return (
    <div className="dx-skills">
      <div className="dx-statline mono">
        <span>08 DISCIPLINES</span>
        <span>DESIGN · CODE · DATA · AI</span>
        <span>TOOLKIT / 2026</span>
      </div>

      <div className="dx-skill-grid">
        {groups.map((group, index) => (
          <motion.article
            className="dx-skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58 + index * 0.055, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="dx-skill-card-scan" aria-hidden="true" />
            <div className="dx-skill-card-head">
              <span className="dx-skill-card-icon">
                <Icon name={group.icon} size={20} strokeWidth={1.6} />
              </span>
              <span className="dx-skill-card-index mono">0{index + 1}</span>
            </div>
            <h3>{group.title}</h3>
            <p className="dx-skill-card-note">{group.note}</p>
            <ul className="dx-skill-chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="dx-callout"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <span className="mono">HOW I WORK</span>
        <p>
          Start with the problem, sketch the flow, then build the smallest useful version. I like clean structure,
          readable code and interfaces that explain themselves.
        </p>
      </motion.div>
    </div>
  )
}
