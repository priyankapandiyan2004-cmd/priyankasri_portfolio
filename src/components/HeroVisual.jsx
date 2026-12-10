import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Pause, Play, Square } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import useSpeech from '../hooks/useSpeech.js'
import useTypewriter from '../hooks/useTypewriter.js'

const photo = `${import.meta.env.BASE_URL}images/profile.png`

const PARTICLE_COLORS = ['#c4b5fd', '#a78bfa', '#818cf8', '#22d3ee', '#e0e7ff']

// Deterministic ring of particles so the layout is stable between renders.
const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 4) * 0.17
  const radiusX = 45 + (i % 5) * 2.6
  const radiusY = 46 + ((i * 3) % 5) * 2.3
  return {
    left: 50 + Math.cos(angle) * radiusX,
    top: 50 + Math.sin(angle) * radiusY,
    size: 2 + (i % 4),
    depth: i % 3 === 0 ? 70 : i % 3 === 1 ? 20 : -25,
    driftX: ((i % 5) - 2) * 8,
    driftY: -(7 + (i % 4) * 5),
    duration: 7 + (i % 6) * 1.5,
    delay: -(i * 0.85),
    peak: 0.45 + (i % 4) * 0.15,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  }
})

export default function HeroVisual() {
  const reducedMotion = useReducedMotion()
  const stageRef = useRef(null)
  const introSpeech = useSpeech(profile.voiceIntro, { rate: 0.98, pitch: 1.16, volume: 0.92 })
  const speaking = introSpeech.status === 'speaking'
  const voiceActive = introSpeech.status !== 'idle'

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 110, damping: 16, mass: 0.7 })
  const springY = useSpring(rotateY, { stiffness: 110, damping: 16, mass: 0.7 })
  const glowX = useTransform(springY, [-14, 14], ['26%', '74%'])
  const glowY = useTransform(springX, [-12, 12], ['74%', '26%'])
  const shine = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(circle at ${x} ${y}, rgba(167,139,250,0.26), rgba(34,211,238,0.1) 34%, transparent 62%)`,
  )

  const typed = useTypewriter(profile.typewriterLines, !reducedMotion)

  const setParallax = (x, y) => {
    const el = stageRef.current
    if (!el) return
    el.style.setProperty('--parallax-x', `${x}px`)
    el.style.setProperty('--parallax-y', `${y}px`)
    el.style.setProperty('--glow-x', `${50 + x * 1.4}%`)
    el.style.setProperty('--glow-y', `${50 + y * 1.4}%`)
  }

  const handleTilt = (event) => {
    // Mouse only: touch and pen keep the card stable and save battery.
    if (reducedMotion || event.pointerType !== 'mouse') return
    if (window.matchMedia('(hover: none)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 14)
    rotateX.set(py * -12)
    setParallax(px * -20, py * -16)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
    setParallax(0, 0)
  }

  return (
    <div className="hero-visual">
      <motion.div
        ref={stageRef}
        className={`holo-stage${speaking ? ' is-speaking' : ''}`}
        onPointerMove={handleTilt}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        style={{ rotateX: springX, rotateY: springY }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="holo-aura" aria-hidden="true" />

        <div className="holo-rings" aria-hidden="true">
          <span className="holo-ring holo-ring-flat" />
          <div className="holo-ring-plane holo-plane-a">
            <span className="holo-ring holo-arc holo-arc-a" />
          </div>
          <div className="holo-ring-plane holo-plane-b">
            <span className="holo-ring holo-arc holo-arc-b" />
          </div>
        </div>

        <div className="holo-particles" aria-hidden="true">
          {PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="holo-particle"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                background: particle.color,
                boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
                '--z': `${particle.depth}px`,
                '--dx': `${particle.driftX}px`,
                '--dy': `${particle.driftY}px`,
                '--peak': particle.peak,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>

        <div className="holo-float">
          <div className="holo-scale">
            <div className="holo-card">
              <motion.div className="holo-shine" style={{ background: shine }} />
              <div className="holo-frame">
                <img
                  src={photo}
                  alt="Priyankasri S"
                  className="holo-photo"
                  width="1254"
                  height="1254"
                  decoding="async"
                  fetchPriority="high"
                  draggable="false"
                />
                <div className="holo-scanlines" aria-hidden="true" />
                <div className="holo-scan" aria-hidden="true" />
                <div className="holo-vignette" aria-hidden="true" />
                <span className="holo-corner tl" aria-hidden="true" />
                <span className="holo-corner tr" aria-hidden="true" />
                <span className="holo-corner bl" aria-hidden="true" />
                <span className="holo-corner br" aria-hidden="true" />

                <div className="holo-top-tag mono">
                  <span className="holo-live-dot" />
                  IDENTITY / 001
                </div>
                <div className="holo-bottom-tag">
                  <span className="mono">HOLO-PROFILE</span>
                  <strong>{profile.college}</strong>
                </div>
              </div>

              <div className="floating-chip chip-react">
                <span className="chip-dot" /> React.js
              </div>
              <div className="floating-chip chip-node">
                <span className="chip-dot mint" /> Node.js
              </div>
              <div className="floating-chip chip-data">
                <span className="chip-dot" /> Data
              </div>
            </div>
          </div>
        </div>

        <div className="holo-floor" aria-hidden="true" />
      </motion.div>

      <motion.div
        className="ai-bubble"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ai-bubble-head">
          <span className={`ai-dot${voiceActive ? ' is-live' : ''}`} />
          <span className="ai-label mono">LISTEN TO MY INTRODUCTION</span>
          <span className="ai-voice-badge mono" aria-live="polite">
            {introSpeech.status === 'speaking'
              ? 'PLAYING'
              : introSpeech.status === 'paused'
                ? 'PAUSED'
                : 'READY'}
          </span>
        </div>
        <p className="ai-text">
          {typed}
          {!reducedMotion && <span className="ai-cursor" aria-hidden="true" />}
        </p>
        <div className="ai-voice-row">
          <div className={`ai-wave${speaking ? ' is-speaking' : ''}`} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="ai-voice-controls" role="group" aria-label="Voice introduction controls">
            <button
              className="ai-voice-btn"
              type="button"
              onClick={introSpeech.play}
              disabled={!introSpeech.supported || !profile.voiceIntro}
              aria-label="Play voice introduction"
              title="Play introduction"
            >
              <Play size={12} fill="currentColor" /> Play
            </button>
            <button
              className="ai-voice-btn"
              type="button"
              onClick={introSpeech.pause}
              disabled={!introSpeech.supported || introSpeech.status !== 'speaking'}
              aria-label="Pause voice introduction"
              title="Pause introduction"
            >
              <Pause size={12} fill="currentColor" /> Pause
            </button>
            <button
              className="ai-voice-btn"
              type="button"
              onClick={introSpeech.resume}
              disabled={!introSpeech.supported || introSpeech.status !== 'paused'}
              aria-label="Resume voice introduction"
              title="Resume introduction"
            >
              <Play size={12} fill="currentColor" /> Resume
            </button>
            <button
              className="ai-voice-btn is-stop"
              type="button"
              onClick={introSpeech.stop}
              disabled={!introSpeech.supported || introSpeech.status === 'idle'}
              aria-label="Stop voice introduction"
              title="Stop introduction"
            >
              <Square size={11} fill="currentColor" /> Stop
            </button>
          </div>
        </div>
        <span
          className="ai-voice-note mono"
          aria-live="polite"
          title={introSpeech.voiceName ? `Selected voice: ${introSpeech.voiceName} (${introSpeech.voiceLang})` : undefined}
        >
          {!introSpeech.supported
            ? 'Voice intro is not supported in this browser'
            : introSpeech.status === 'speaking'
              ? 'Speaking… use Pause or Stop anytime'
              : introSpeech.status === 'paused'
                ? 'Paused — choose Resume to continue'
                : introSpeech.hasFemaleVoice
                  ? `Female voice ready${introSpeech.voiceName ? ` · ${introSpeech.voiceName}` : ''}`
                  : introSpeech.voiceName
                    ? `No female voice found — using ${introSpeech.voiceName}`
                    : 'No female voice found — using the browser default'}
        </span>
      </motion.div>
    </div>
  )
}
