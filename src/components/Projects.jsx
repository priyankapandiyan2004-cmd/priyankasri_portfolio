import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Building2, Car, FileText, LayoutDashboard, ScanSearch } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import TiltCard from './TiltCard.jsx'
import ProjectShowcase from './showcase/ProjectShowcase.jsx'
import { profile, projects } from '../data/portfolio.js'

const glyphs = {
  vehicle: Car,
  building: Building2,
  file: FileText,
  scan: ScanSearch,
  portal: LayoutDashboard,
}

function ProjectCard({ project, index, onOpen }) {
  const Icon = glyphs[project.glyph] || Car

  const open = () => onOpen(project)

  const handleClick = (event) => {
    if (event.target.closest('a, button')) return
    open()
  }

  const handleKeyDown = (event) => {
    if (event.target.closest('a, button')) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      open()
    }
  }

  return (
    <TiltCard
      as="article"
      className="project-card is-clickable"
      style={{ '--accent': project.accent, '--tilt-accent': project.accent }}
      max={11}
      scale={1.025}
      lift={-10}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open the expanded interactive view for ${project.title}`}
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
        <div className="project-card-foot">
          <a
            className="project-link"
            href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let's talk about: ${project.title}`)}`}
            onClick={(event) => event.stopPropagation()}
          >
            Discuss this build <ArrowUpRight size={15} />
          </a>
          <span className="project-open-cue mono">
            Open visual <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <section className="section projects" id="projects">
      <Reveal>
        <SectionHead
          eyebrow="Work / Selected"
          title="Projects"
          number="04"
          meta="Five builds that started with a real problem — from roadside help to AI-assisted document, hiring and placement tools."
        />
      </Reveal>

      <div className="project-grid">
        {projects.map((project, index) => (
          <Reveal delay={index * 0.08} key={project.title}>
            <ProjectCard project={project} index={index} onOpen={setActiveProject} />
          </Reveal>
        ))}
      </div>

      <Reveal className="projects-foot" delay={0.1}>
        <span className="mono">CLICK A CARD TO OPEN ITS INTERACTIVE VISUAL</span>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          Explore GitHub <ArrowUpRight size={15} />
        </a>
      </Reveal>

      <AnimatePresence>
        {activeProject && (
          <ProjectShowcase
            project={activeProject}
            projects={projects}
            onClose={() => setActiveProject(null)}
            onSelect={setActiveProject}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
