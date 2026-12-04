import { BarChart3, Code2, Globe2, PenTool, Sparkles, Wrench } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import { skillGroups } from '../data/portfolio.js'

const icons = {
  code: Code2,
  globe: Globe2,
  chart: BarChart3,
  wrench: Wrench,
  pen: PenTool,
  sparkles: Sparkles,
}

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <Reveal>
        <SectionHead
          eyebrow="About / Arsenal"
          title="Technical Skills"
          number="02"
          meta="The toolkit I use to move from a rough idea to something people can use."
        />
      </Reveal>

      <div className="skill-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon] || Code2
          return (
            <Reveal className="skill-card" delay={index * 0.05} key={group.title}>
              <div className="skill-card-top">
                <span className="skill-icon">
                  <Icon size={19} strokeWidth={1.7} />
                </span>
                <span className="skill-index mono">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="skill-card-line" aria-hidden="true" />
            </Reveal>
          )
        })}
      </div>

      <Reveal className="skill-note" delay={0.08}>
        <span className="skill-note-dot" />
        <p>
          <strong>Currently exploring:</strong> AI-assisted interfaces, deeper data storytelling, and shipping
          production-ready full-stack products.
        </p>
      </Reveal>
    </section>
  )
}
