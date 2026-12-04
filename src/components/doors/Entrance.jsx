import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { entrance } from '../../data/doors.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

const PARTICLES = Array.from({ length: 28 }, (_, index) => {
  const a = (index * 137.508) % 100
  const b = (index * 71.32 + 13) % 100
  return {
    left: 4 + (a / 100) * 92,
    top: 8 + (b / 100) * 84,
    size: 1.5 + ((index * 7) % 5) * 0.7,
    delay: -((index * 1.37) % 18),
    duration: 14 + ((index * 5) % 16),
    drift: -30 + ((index * 11) % 60),
    depth: -30 + ((index * 13) % 80),
  }
})

const RAYS = [
  { left: '12%', rotate: -18, width: 90, delay: -2, duration: 13 },
  { left: '28%', rotate: -9, width: 150, delay: -7, duration: 17 },
  { left: '50%', rotate: 0, width: 220, delay: -4, duration: 15 },
  { left: '71%', rotate: 8, width: 150, delay: -11, duration: 19 },
  { left: '88%', rotate: 17, width: 90, delay: -5, duration: 14 },
]

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
}

const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

export default function Entrance({ onEnter, onSkip, onClassic }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const handlePointer = (event) => {
    if (reduced || event.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    ref.current.style.setProperty('--mx', x.toFixed(3))
    ref.current.style.setProperty('--my', y.toFixed(3))
  }

  const resetPointer = () => {
    if (!ref.current) return
    ref.current.style.setProperty('--mx', '0')
    ref.current.style.setProperty('--my', '0')
  }

  return (
    <motion.section
      ref={ref}
      className="entrance"
      aria-label="Entrance to the interactive portfolio"
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="entrance-env" aria-hidden="true">
        <div className="entrance-haze" />
        <div className="entrance-portal">
          <div className="entrance-arch" />
          <div className="entrance-doorway">
            <span className="entrance-slit" />
            <span className="entrance-door-glow" />
            <span className="entrance-door-rim" />
            <span className="entrance-door-scan" />
          </div>
          <div className="entrance-portal-floor" />
        </div>

        <div className="entrance-rays">
          {RAYS.map((ray, index) => (
            <span
              key={index}
              className="entrance-ray"
              style={{
                left: ray.left,
                '--ray-rotate': `${ray.rotate}deg`,
                '--ray-width': `${ray.width}px`,
                animationDelay: `${ray.delay}s`,
                animationDuration: `${ray.duration}s`,
              }}
            />
          ))}
        </div>

        <div className="entrance-particles">
          {PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="entrance-particle"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                '--drift': `${particle.drift}px`,
                '--depth': `${particle.depth}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}
        </div>

        <div className="entrance-grid" />
        <div className="entrance-vignette" />
      </div>

      <motion.div className="entrance-content" variants={stagger} initial="hidden" animate="show">
        <motion.div className="entrance-eyebrow mono" variants={rise}>
          <span className="entrance-live">
            <span /> LIVE EXPERIENCE
          </span>
          <span>{entrance.eyebrow}</span>
        </motion.div>

        <motion.h1 className="entrance-name" variants={rise}>
          <span className="entrance-name-line">PRIYANKA SRI</span>
          <span className="entrance-name-line entrance-name-outline">SOUNDRAPANDIYAN</span>
        </motion.h1>

        <motion.p className="entrance-welcome" variants={rise}>
          <Sparkles size={16} aria-hidden="true" />
          {entrance.tagline}
          <Sparkles size={16} aria-hidden="true" />
        </motion.p>

        <motion.p className="entrance-desc" variants={rise}>
          {entrance.description}
        </motion.p>

        <motion.div className="entrance-actions" variants={rise}>
          <button className="enter-btn" type="button" onClick={onEnter}>
            <span className="enter-btn-sheen" aria-hidden="true" />
            <span className="enter-btn-ring" aria-hidden="true" />
            <span className="enter-btn-label">Enter My World</span>
            <span className="enter-btn-icon">
              <ArrowRight size={18} />
            </span>
          </button>
          <button className="entrance-skip" type="button" onClick={onSkip}>
            Skip to the door hall
          </button>
        </motion.div>

        <motion.div className="entrance-meta mono" variants={rise}>
          {entrance.meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </motion.div>
      </motion.div>

      <div className="entrance-foot">
        <span className="mono">DESIGNED &amp; BUILT BY PRIYANKA SRI</span>
        <button type="button" className="entrance-classic" onClick={onClassic}>
          View classic portfolio <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.section>
  )
}
