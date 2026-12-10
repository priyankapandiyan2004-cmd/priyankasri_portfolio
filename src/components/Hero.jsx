import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Eye, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import HeroVisual from './HeroVisual.jsx'
import { heroStack, profile } from '../data/portfolio.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

const heroStats = [
  { value: '76%', label: 'MCA score' },
  { value: '5', label: 'Major projects' },
  { value: '16', label: 'Certifications' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) return undefined
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % profile.roles.length)
    }, 2800)
    return () => window.clearInterval(interval)
  }, [reducedMotion])

  return (
    <header className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div className="hero-pills" variants={fadeUp} initial="hidden" animate="show" custom={0.1}>
            <span className="pill pill-live">
              <span className="pill-dot" /> {profile.availability}
            </span>
            <span className="pill mono">{profile.degree}</span>
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp} initial="hidden" animate="show" custom={0.18}>
            <span className="hero-line">
              <span className="hero-name">PRIYANKA</span>
            </span>
            <span className="hero-line hero-line-bottom">
              <span className="hero-name hero-name-outline">SRI</span>
              <span className="hero-period">.</span>
              <span className="hero-year mono">PORTFOLIO / 2026</span>
            </span>
          </motion.h1>

          <motion.div className="hero-role-row" variants={fadeUp} initial="hidden" animate="show" custom={0.28}>
            <span className="role-prefix mono">I WORK AS A</span>
            <span className="role-switcher">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={profile.roles[roleIndex]}
                  className="hero-role"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p className="hero-desc" variants={fadeUp} initial="hidden" animate="show" custom={0.36}>
            I turn ideas into fast, thoughtful web products — then make sense of the data behind them.
          </motion.p>

          <motion.div className="stack-row" variants={fadeUp} initial="hidden" animate="show" custom={0.44}>
            {heroStack.map((tech) => (
              <span className="stack-chip" key={tech}>
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div className="cta-row" variants={fadeUp} initial="hidden" animate="show" custom={0.52}>
            <a className="btn btn-primary" href="#projects">
              View projects <ArrowUpRight size={17} />
            </a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
              <Mail size={16} /> Email me
            </a>
          </motion.div>

          <motion.div className="hero-profile-links" variants={fadeUp} initial="hidden" animate="show" custom={0.56} aria-label="Profile links and resume">
            <a className="hero-profile-btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
              <span className="hero-profile-btn-icon"><LinkedinIcon size={16} /></span>
              <span className="hero-profile-btn-copy">
                <small className="mono">CONNECT</small>
                <strong>LinkedIn</strong>
              </span>
              <ArrowUpRight size={14} className="hero-profile-btn-arrow" />
            </a>
            <a className="hero-profile-btn" href={profile.github} target="_blank" rel="noreferrer noopener">
              <span className="hero-profile-btn-icon"><GithubIcon size={16} /></span>
              <span className="hero-profile-btn-copy">
                <small className="mono">CODE</small>
                <strong>GitHub</strong>
              </span>
              <ArrowUpRight size={14} className="hero-profile-btn-arrow" />
            </a>
            <a className="hero-profile-btn is-resume" href={`${import.meta.env.BASE_URL}${profile.resume}`} download="Priyanka_Sri_Resume.pdf">
              <span className="hero-profile-btn-icon"><Download size={16} /></span>
              <span className="hero-profile-btn-copy">
                <small className="mono">PDF</small>
                <strong>Download Resume</strong>
              </span>
            </a>
            <a className="hero-profile-view" href={`${import.meta.env.BASE_URL}${profile.resume}`} target="_blank" rel="noreferrer noopener">
              <Eye size={14} /> View Resume
            </a>
          </motion.div>

          <motion.div className="hero-stats" variants={fadeUp} initial="hidden" animate="show" custom={0.6}>
            {heroStats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label mono">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <HeroVisual />
      </div>

      <motion.a
        className="scroll-cue"
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="scroll-cue-bar" />
        <span className="mono">SCROLL TO EXPLORE</span>
        <ArrowDown size={13} />
      </motion.a>

      <div className="hero-edge-label mono" aria-hidden="true">
        FULL-STACK / UI-UX / DATA
      </div>
    </header>
  )
}
