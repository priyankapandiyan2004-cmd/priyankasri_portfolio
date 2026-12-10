import { ArrowUpRight, GraduationCap } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'

export default function Education() {
  return (
    <section className="section education" id="education">
      <Reveal>
        <SectionHead
          eyebrow="About / Journey"
          title="Education"
          number="03"
          meta="Building the fundamentals now, applying them to real products along the way."
        />
      </Reveal>

      <div className="edu-grid">
        <Reveal className="edu-ring-card" delay={0.05}>
          <div className="edu-ring" style={{ '--pct': 76 }}>
            <div className="edu-ring-inner">
              <span className="edu-ring-value display">76%</span>
              <span className="edu-ring-label mono">MCA SCORE</span>
            </div>
          </div>
          <div className="edu-ring-foot">
            <span className="mono">EXPECTED 2027</span>
            <span className="edu-ring-badge">ON TRACK</span>
          </div>
        </Reveal>

        <Reveal className="edu-detail" delay={0.12}>
          <div className="edu-detail-top">
            <span className="edu-icon">
              <GraduationCap size={22} />
            </span>
            <span className="mono edu-period">EXP. 2027</span>
          </div>
          <h3>Master of Computer Applications (MCA)</h3>
          <p className="edu-school">Holy Cross College</p>
          <p className="edu-desc">
            Postgraduate study in advanced computing, software engineering and applied data systems — with a focus on
            turning theory into working, usable software.
          </p>
          <div className="edu-tags">
            <span>Advanced computing</span>
            <span>Software engineering</span>
            <span>Applied data</span>
          </div>
          <div className="edu-divider" />
          <div className="edu-metrics">
            <div>
              <span className="mono">CURRENT SCORE</span>
              <strong>76%</strong>
            </div>
            <div>
              <span className="mono">MAJOR PROJECTS</span>
              <strong>05</strong>
            </div>
            <div>
              <span className="mono">INTERNSHIPS</span>
              <strong>02</strong>
            </div>
          </div>
          <a className="text-link" href="#certifications">
            See certifications <ArrowUpRight size={15} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
