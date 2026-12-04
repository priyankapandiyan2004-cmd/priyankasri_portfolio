import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Building2, Car, FileText, ScanSearch } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import { profile, projects } from '../data/portfolio.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

const glyphs = {
  vehicle: Car,
  building: Building2,
  file: FileText,
  scan: ScanSearch,
}

function ProjectCard({ project, index }) {
  const reducedMotion = useReducedMotion()
  const cardRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 })
  const Icon = glyphs[project.glyph] || Car

  const handleMove = (event) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * 7)
    rotateX.set(py * -7)
    cardRef.current.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    cardRef.current.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.article
      ref={cardRef}
      className="project-card"
      style={{ rotateX: springX, rotateY: springY, '--accent': project.accent }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <div className="project-spotlight" aria-hidden="true" />
      <div className="project-visual" aria-hidden="true">
        <div className="project-grid-lines" />
        <div className="project-orb project-orb-a" />
        <div className="project-orb project-orb-b" />
        <span className="project-big-num display">0{index + 1}</span>
        <span className="project-glyph">
          <Icon size={38} strokeWidth={1.25} />
        </span>
        <span className="project-visual-label mono">{project.tag.toUpperCase()}</span>
        <span className="project-visual-code mono">SYS.0{index + 1} / ACTIVE</span>
      </div>

      <div className="project-body">
        <div className="project-tag mono">{project.tag}</div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <div className="project-stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <a
          className="project-link"
          href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let's talk about: ${project.title}`)}`}
        >
          Discuss this build <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <Reveal>
        <SectionHead
          eyebrow="Work / Selected"
          title="Projects"
          number="04"
          meta="Four builds that started with a real problem — from roadside help to AI-assisted document and hiring tools."
        />
      </Reveal>

      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal delay={index * 0.08} key={project.title}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>

      <Reveal className="projects-foot" delay={0.1}>
        <span className="mono">MORE BUILDS IN PROGRESS</span>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          Explore GitHub <ArrowUpRight size={15} />
        </a>
      </Reveal>
    </section>
  )
}
