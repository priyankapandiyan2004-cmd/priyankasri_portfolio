import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon.jsx'
import TiltCard from '../TiltCard.jsx'
import SkillDetail from '../showcase/SkillDetail.jsx'
import SkillEnvironment from '../showcase/SkillEnvironment.jsx'

export default function SkillsPanel({ door }) {
  const groups = door.panel.skills
  const [activeGroup, setActiveGroup] = useState(null)

  return (
    <div className="dx-skills">
      <div className="dx-statline mono">
        <span>08 DISCIPLINES</span>
        <span>DESIGN · CODE · DATA · AI</span>
        <span>TOOLKIT / 2026</span>
      </div>

      <div className="dx-skill-grid">
        {groups.map((group, index) => (
          <TiltCard
            as="button"
            type="button"
            className="dx-skill-card"
            key={group.title}
            style={{ '--tilt-accent': door.accent }}
            max={10}
            scale={1.025}
            lift={-9}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.58 + index * 0.055, duration: 0.6 }}
            onClick={() => setActiveGroup(group)}
            aria-haspopup="dialog"
            aria-label={`Open ${group.title} skill details`}
          >
            <span className="dx-skill-card-scan" aria-hidden="true" />
            <span className="dx-card-glare" aria-hidden="true" />
            <div className="dx-skill-card-head">
              <span className="dx-skill-card-icon">
                <Icon name={group.icon} size={20} strokeWidth={1.6} />
              </span>
              <span className="dx-skill-card-index mono">0{index + 1}</span>
            </div>
            <SkillEnvironment title={group.title} icon={group.icon} className="dx-skill-env" />
            <h3>{group.title}</h3>
            <p className="dx-skill-card-note">{group.note}</p>
            <ul className="dx-skill-chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="dx-skill-open mono">
              View details <ArrowUpRight size={13} />
            </span>
          </TiltCard>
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

      <AnimatePresence>
        {activeGroup && <SkillDetail group={activeGroup} onClose={() => setActiveGroup(null)} />}
      </AnimatePresence>
    </div>
  )
}
