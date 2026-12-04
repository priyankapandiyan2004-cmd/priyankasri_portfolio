import { BarChart3, Cpu, Database, Headphones, Lightbulb, Sparkles, Trophy } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import { award, certifications, languages } from '../data/portfolio.js'

const icons = [Lightbulb, BarChart3, Headphones, Database, Sparkles, Cpu]

export default function Certifications() {
  return (
    <section className="section certifications" id="certifications">
      <Reveal>
        <SectionHead
          eyebrow="About / Recognition"
          title="Certifications"
          number="06"
          meta="A record of deliberate learning — across data, development and emerging tech."
        />
      </Reveal>

      <div className="cert-grid">
        {certifications.map((cert, index) => {
          const Icon = icons[index % icons.length]
          return (
            <Reveal className="cert-card" delay={index * 0.04} key={cert.title}>
              <span className="cert-icon">
                <Icon size={18} strokeWidth={1.6} />
              </span>
              <div>
                <h3>{cert.title}</h3>
                <span>{cert.issuer}</span>
              </div>
              <span className="cert-index mono">{String(index + 1).padStart(2, '0')}</span>
            </Reveal>
          )
        })}
      </div>

      <Reveal className="award-row" delay={0.08}>
        <span className="award-icon">
          <Trophy size={20} />
        </span>
        <p>{award}</p>
        <span className="award-tag mono">WINNER</span>
      </Reveal>

      <Reveal className="language-row" delay={0.12}>
        <span className="mono language-label">LANGUAGES</span>
        {languages.map((language) => (
          <span className="language-pill" key={language}>
            {language}
          </span>
        ))}
      </Reveal>
    </section>
  )
}
