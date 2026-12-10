import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Mail, X } from 'lucide-react'
import { GithubIcon } from '../BrandIcons.jsx'
import ProjectScene, { normalizeProjectKind } from './ProjectScene.jsx'
import SceneStage from './SceneStage.jsx'
import { profile } from '../../data/portfolio.js'

export default function ProjectShowcase({ project, projects = [], onClose, onSelect }) {
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  if (!project) return null

  const list = projects.length ? projects : [project]
  const currentIndex = Math.max(0, list.findIndex((item) => item.title === project.title))
  const nextProject = list.length > 1 ? list[(currentIndex + 1) % list.length] : null
  const stack = project.tech || project.stack || []
  const points = project.points || []
  const features = project.features || []
  const objectives = project.objectives || []
  const screenshots = project.screenshots || []
  const accent = project.accent || '#c4a8ff'

  return (
    <motion.div
      className="doc-modal project-showcase"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-showcase-title"
      style={{ '--accent': accent }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <button type="button" className="doc-modal-backdrop" aria-label="Close project view" onClick={onClose} />

      <motion.div
        className="doc-modal-card is-wide showcase-card"
        initial={{ opacity: 0, y: 38, scale: 0.96, rotateX: 6, rotateY: -3 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="doc-modal-head showcase-head">
          <div>
            <span className="mono doc-modal-eyebrow">PROJECT / EXPANDED VIEW</span>
            <h3 id="project-showcase-title">{project.title}</h3>
            <p>{project.subtitle || project.tag}</p>
          </div>
          <button type="button" className="doc-modal-close" onClick={onClose} aria-label="Close project view" ref={closeRef}>
            <X size={18} />
          </button>
        </header>

        <div className="showcase-body">
          <SceneStage
            className="showcase-visual"
            variant="project"
            accent={accent}
            tag={project.tag || 'SELECTED BUILD'}
            layers={stack.slice(0, 3).map((tech, index) => ({
              label: tech,
              pos: ['tl', 'tr', 'br'][index],
              z: 54 - index * 12,
            }))}
          >
            <ProjectScene kind={normalizeProjectKind(project.glyph)} />
          </SceneStage>

          <div className="showcase-info">
            <span className="showcase-kicker mono">WHAT IT DOES</span>
            <p className="showcase-summary">{project.summary}</p>

            {project.problem && (
              <>
                <span className="showcase-kicker mono">PROBLEM STATEMENT</span>
                <p className="showcase-summary">{project.problem}</p>
              </>
            )}

            {objectives.length > 0 && (
              <>
                <span className="showcase-kicker mono">OBJECTIVES</span>
                <ul className="showcase-points">
                  {objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>
              </>
            )}

            {points.length > 0 && (
              <>
                <span className="showcase-kicker mono">{features.length ? 'HIGHLIGHTS' : 'BUILD NOTES'}</span>
                <ul className="showcase-points">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </>
            )}

            {features.length > 0 && (
              <>
                <span className="showcase-kicker mono">KEY FEATURES</span>
                <ul className="showcase-points">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            )}

            {screenshots.length > 0 && (
              <>
                <span className="showcase-kicker mono">SCREENSHOTS</span>
                <div className="showcase-shots">
                  {screenshots.map((shot) => (
                    <a key={shot.src} href={shot.src} target="_blank" rel="noreferrer">
                      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                    </a>
                  ))}
                </div>
              </>
            )}

            <span className="showcase-kicker mono">BUILT WITH</span>
            <ul className="showcase-stack">
              {stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            {project.contribution && (
              <>
                <span className="showcase-kicker mono">MY CONTRIBUTION</span>
                <p className="showcase-summary">{project.contribution}</p>
              </>
            )}

            <div className="showcase-actions">
              {project.repo && (
                <a className="showcase-repo" href={project.repo} target="_blank" rel="noreferrer">
                  <GithubIcon size={15} /> GitHub repository <ArrowUpRight size={14} />
                </a>
              )}
              {project.demo && (
                <a className="showcase-repo" href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={15} /> Live demo <ArrowUpRight size={14} />
                </a>
              )}
              <a
                className="dx-primary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Project walkthrough — ${project.title}`)}`}
              >
                <Mail size={15} /> Ask about this build <ArrowUpRight size={14} />
              </a>
              {nextProject && onSelect && (
                <button type="button" className="showcase-next" onClick={() => onSelect(nextProject)}>
                  Next build: {nextProject.title} <ArrowUpRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        <footer className="doc-modal-foot">
          <span className="mono">INTERACTIVE VISUAL · CONCEPT ILLUSTRATION</span>
          <span className="mono">ESC TO CLOSE</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
