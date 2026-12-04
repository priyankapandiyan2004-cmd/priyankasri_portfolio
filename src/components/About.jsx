import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import SectionHead, { Reveal } from './SectionHead.jsx'
import { profile, stats } from '../data/portfolio.js'

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal>
        <SectionHead
          eyebrow="About / Intro"
          title="Profile"
          number="01"
          meta="A builder with a designer's eye and an analyst's curiosity."
        />
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-copy" delay={0.05}>
          <p className="about-lead">
            Motivated MCA student with strong skills in <b>Full-Stack Development</b>, <b>UI/UX Design</b>, and{' '}
            <b>Data Analytics</b>.
          </p>
          <p className="about-text">
            I&apos;m passionate about building scalable web applications and solving real-world problems using modern
            technologies — eager to contribute to innovative teams and grow through hands-on experience.
          </p>

          <div className="about-pillars">
            <div className="about-pillar">
              <span className="about-pillar-icon">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>Full-stack thinking</strong>
                <span>From database shape to final pixel.</span>
              </div>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-icon">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>Human-centred interfaces</strong>
                <span>Wireframes, prototypes and usable flows.</span>
              </div>
            </div>
            <div className="about-pillar">
              <span className="about-pillar-icon">
                <Sparkles size={16} />
              </span>
              <div>
                <strong>Data-backed decisions</strong>
                <span>Turning raw numbers into clear stories.</span>
              </div>
            </div>
          </div>

          <a className="text-link" href="#contact">
            Let&apos;s work together <ArrowUpRight size={15} />
          </a>
        </Reveal>

        <Reveal className="about-side" delay={0.14}>
          <div className="profile-card">
            <div className="profile-card-top">
              <div>
                <span className="mono profile-card-label">PROFILE.DATA</span>
                <h3>{profile.name}</h3>
              </div>
              <span className="status-badge">
                <span /> Available
              </span>
            </div>

            <dl className="profile-rows">
              <div>
                <dt className="mono">STUDYING AT</dt>
                <dd>
                  <MapPin size={14} /> {profile.college}
                </dd>
              </div>
              <div>
                <dt className="mono">DEGREE</dt>
                <dd>MCA · Expected 2027</dd>
              </div>
              <div>
                <dt className="mono">FOCUS</dt>
                <dd>Full-stack · UI/UX · Data</dd>
              </div>
              <div>
                <dt className="mono">LANGUAGES</dt>
                <dd>Tamil · English</dd>
              </div>
              <div>
                <dt className="mono">STATUS</dt>
                <dd className="profile-open">
                  <span className="status-dot" /> Open to work
                </dd>
              </div>
            </dl>

            <div className="profile-card-foot mono">
              <span>MCA / 2027</span>
              <span>HOLY CROSS COLLEGE</span>
              <span className="profile-card-code">PS—2026</span>
            </div>
          </div>

          <div className="about-note">
            <span className="about-note-mark mono">“</span>
            <p>Good products feel obvious. Getting there is the interesting part.</p>
          </div>
        </Reveal>
      </div>

      <Reveal className="kpi-strip" delay={0.1}>
        {stats.map((stat) => (
          <div className="kpi" key={stat.label}>
            <span className="kpi-value display">{stat.value}</span>
            <span className="kpi-label mono">{stat.label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
