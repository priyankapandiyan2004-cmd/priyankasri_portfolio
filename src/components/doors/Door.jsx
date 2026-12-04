import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon.jsx'

export default function Door({ door, index, isActive, dimmed, onOpen, reduced }) {
  return (
    <motion.div
      className="door-slot"
      initial={reduced ? false : { opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.18 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className={`door-portal tone-${door.tone}${isActive ? ' is-open' : ''}${dimmed ? ' is-dimmed' : ''}`}
        style={{
          '--accent': door.accent,
          '--accent-2': door.accent2,
          '--ry': `${(index - 2) * 9}deg`,
          '--z': `${Math.abs(index - 2) * -26}px`,
        }}
        onClick={() => onOpen(door)}
        aria-label={`Open the ${door.label.toLowerCase()} door`}
        aria-expanded={isActive}
        aria-controls={`door-panel-${door.id}`}
      >
        <span className="door-head">
          <span className="door-index mono">{door.index}</span>
          <span className="door-head-label mono">{door.label}</span>
          <span className="door-state mono">{isActive ? 'OPEN' : 'ENTER'}</span>
        </span>

        <span className="door-frame">
          <span className="door-interior" aria-hidden="true">
            <span className="door-light" />
            <span className="door-depth" />
            <span className="door-inside-mark mono">{door.short}</span>
            <span className="door-flare" />
          </span>

          <span className="door-leaf">
            <span className="door-leaf-sheen" />
            <span className="door-leaf-number mono">{door.index}</span>
            <span className="door-emblem">
              <Icon name={door.icon} size={25} strokeWidth={1.5} />
            </span>
            <span className="door-leaf-title mono">{door.label}</span>
            <span className="door-groove door-groove-a" />
            <span className="door-groove door-groove-b" />
            <span className="door-handle">
              <span />
            </span>
            <span className="door-leaf-edge" />
          </span>

          <span className="door-beam" aria-hidden="true" />
          <span className="door-flecks" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="door-frame-edge" aria-hidden="true" />
        </span>

        <span className="door-caption">
          <span className="door-caption-main">{door.label}</span>
          <span className="door-caption-sub mono">{door.short}</span>
          <span className="door-caption-icon">
            <ArrowUpRight size={14} />
          </span>
        </span>
      </button>
    </motion.div>
  )
}
