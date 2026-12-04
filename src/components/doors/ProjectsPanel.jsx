import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Mail } from 'lucide-react'
import Icon from './Icon.jsx'
import { profile } from '../../data/portfolio.js'

export default function ProjectsPanel({ door }) {
  const projects = door.panel.projects

  return (
    <div className="dx-projects">
      <div className="dx-statline mono">
        <span>04 BUILDS</span>
        <span>FULL-STACK · WEB · AI</span>
        <span>SELECTED WORK</span>
      </div>

      <div className="dx-project-grid">
        {projects.map((project, index) => (
          <motion.article
            className="dx-project-card"
            key={project.title}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="dx-project-card-head">
              <span className="dx-project-card-glyph">
                <Icon name={project.glyph} size={22} strokeWidth={1.6} />
              </span>
              <span className="dx-project-card-index mono">0{index + 1}</span>
            </div>

            <span className="dx-project-card-tag mono">{project.tag}</span>
            <h3 className="dx-project-card-title">{project.title}</h3>
            <p className="dx-project-card-sub">{project.subtitle}</p>
            <p className="dx-project-card-copy">{project.summary}</p>

            <ul className="dx-project-card-tech" aria-label={`${project.title} technologies`}>
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="dx-project-card-links">
              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={14} /> Live demo <ArrowUpRight size={13} />
                </a>
              ) : (
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project walkthrough — ${project.title}`)}`}
                >
                  <Mail size={14} /> Ask about this build <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        className="dx-callout"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <span className="mono">MORE WORK / PROFILE</span>
        <p>My GitHub profile is the best place to see repositories and experiments. Happy to walk through any build in person.</p>
        <a href={profile.github} target="_blank" rel="noreferrer" className="dx-link">
          Explore GitHub <ArrowUpRight size={14} />
        </a>
      </motion.div>
    </div>
  )
}
