import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, BarChart3, Code2, Globe2, PenTool, Sparkles, Wrench } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import TiltCard from './TiltCard.jsx'
import SkillDetail from './showcase/SkillDetail.jsx'
import SkillEnvironment from './showcase/SkillEnvironment.jsx'
import { skillGroups } from '../data/portfolio.js'
import { getGroupInfo } from '../data/skillDetails.js'

const icons = {
  code: Code2,
  globe: Globe2,
  chart: BarChart3,
  wrench: Wrench,
  pen: PenTool,
  sparkles: Sparkles,
}

export default function Skills() {
  const [activeGroup, setActiveGroup] = useState(null)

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
          const info = getGroupInfo(group.title)
          return (
            <Reveal delay={index * 0.05} key={group.title}>
              <TiltCard
                as="button"
                type="button"
                className="skill-card"
                style={{ '--tilt-accent': '#f0b87a' }}
                max={10}
                scale={1.022}
                lift={-9}
                onClick={() => setActiveGroup(group)}
                aria-haspopup="dialog"
                aria-label={`Open ${group.title} skill details`}
              >
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span className="skill-index mono">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <SkillEnvironment title={group.title} icon={group.icon} className="skill-card-env" />
                <h3>{group.title}</h3>
                <p className="skill-blurb">{info.blurb}</p>
                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <span className="skill-open mono">
                  View details <ArrowUpRight size={13} />
                </span>
                <div className="skill-card-line" aria-hidden="true" />
              </TiltCard>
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

      <AnimatePresence>
        {activeGroup && <SkillDetail group={activeGroup} onClose={() => setActiveGroup(null)} />}
      </AnimatePresence>
    </section>
  )
}
