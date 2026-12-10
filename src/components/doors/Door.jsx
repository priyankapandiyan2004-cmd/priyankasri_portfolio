import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Icon from './Icon.jsx'

const clamp = (value) => Math.min(1, Math.max(0, value))

export default function Door({ door, index, isActive, dimmed, onOpen, reduced }) {
  const portalRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  const onPointerMove = (event) => {
    const element = portalRef.current
    if (!element || reduced) return

    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const x = clamp((event.clientX - rect.left) / rect.width)
    const y = clamp((event.clientY - rect.top) / rect.height)

    element.style.setProperty('--mx', `${x * 100}%`)
    element.style.setProperty('--my', `${y * 100}%`)

    if (event.pointerType === 'touch') return

    element.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`)
    element.style.setProperty('--tilt-x', `${(0.5 - y) * 9}deg`)
    element.style.setProperty('--lift', '28px')
    element.style.setProperty('--scale', '1.015')
  }

  const onPointerEnter = (event) => {
    if (reduced || event.pointerType === 'touch') return
    setHovering(true)
  }

  const onPointerLeave = () => {
    setHovering(false)
    const element = portalRef.current
    if (!element) return
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
    element.style.setProperty('--lift', '0px')
    element.style.setProperty('--scale', '1')
  }

  const onPointerDown = () => {
    if (reduced) return
    const element = portalRef.current
    if (!element) return
    element.style.setProperty('--lift', '12px')
    element.style.setProperty('--scale', '0.985')
  }

  const onPointerUp = () => {
    if (reduced) return
    const element = portalRef.current
    if (!element) return
    element.style.setProperty('--lift', '28px')
    element.style.setProperty('--scale', '1.015')
  }

  return (
    <motion.div
      className="door-slot"
      initial={reduced ? false : { opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.18 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        ref={portalRef}
        type="button"
        className={`door-portal tone-${door.tone}${isActive ? ' is-open' : ''}${dimmed ? ' is-dimmed' : ''}${
          hovering ? ' is-hovering' : ''
        }`}
        style={{
          '--accent': door.accent,
          '--accent-2': door.accent2,
          '--ry': `${(index - 2) * 9}deg`,
          '--z': `${Math.abs(index - 2) * -26}px`,
        }}
        onClick={() => onOpen(door)}
        onPointerMove={onPointerMove}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        aria-label={`Open the ${door.label.toLowerCase().replace(/^my\s+/, '')} door`}
        aria-expanded={isActive}
        aria-controls={`door-panel-${door.id}`}
      >
        <span className="door-hover-light" aria-hidden="true" />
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
            <span className="door-leaf-face">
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

            <span className="door-leaf-back" aria-hidden="true">
              <span className="door-leaf-back-panel" />
              <span className="door-leaf-back-glow" />
            </span>
            <span className="door-leaf-rim door-leaf-rim-right" aria-hidden="true" />
            <span className="door-leaf-rim door-leaf-rim-top" aria-hidden="true" />
            <span className="door-leaf-rim door-leaf-rim-bottom" aria-hidden="true" />
            <span className="door-leaf-rim door-leaf-rim-left" aria-hidden="true" />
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
