import { Briefcase } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import { experience } from '../data/portfolio.js'

export default function Experience() {
  return (
    <section className="section experience" id="experience">
      <Reveal>
        <SectionHead
          eyebrow="Work / Hands-on"
          title="Experience"
          number="05"
          meta="Internships and training that put the fundamentals into practice."
        />
      </Reveal>

      <div className="timeline">
        {experience.map((item, index) => (
          <Reveal className="timeline-item" delay={index * 0.06} key={item.title}>
            <div className="timeline-marker" aria-hidden="true">
              <span />
            </div>
            <div className="timeline-content">
              <div className="timeline-top">
                <span className="timeline-index mono">0{index + 1}</span>
                <span className="timeline-icon">
                  <Briefcase size={16} />
                </span>
                <span className="timeline-meta mono">{item.meta}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
