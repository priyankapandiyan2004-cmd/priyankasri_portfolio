import { motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap, Mail, MapPin, Sparkles } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../BrandIcons.jsx'
import { profile } from '../../data/portfolio.js'

const iconMap = {
  mail: Mail,
  github: GithubIcon,
  linkedin: LinkedinIcon,
}

export default function AboutPanel({ door }) {
  const about = door.panel.about
  const portrait = `${import.meta.env.BASE_URL}images/profile.png`

  return (
    <div className="dx-about">
      <div className="dx-statline mono">
        <span>PROFILE / THE PERSON</span>
        <span>BCA → MCA</span>
        <span>OPEN TO WORK</span>
      </div>

      <div className="about-door-grid">
        <motion.aside
          className="about-door-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-door-portrait">
            <img
              src={portrait}
              alt="Portrait of Priyanka Sri Soundrapandiyan"
              width="1254"
              height="1254"
              loading="eager"
              decoding="async"
            />
            <span className="about-door-portrait-glow" aria-hidden="true" />
          </div>
          <div className="about-door-identity">
            <span className="about-door-status">
              <span className="status-dot" /> {about.availability}
            </span>
            <h3>Priyanka Sri Soundrapandiyan</h3>
            <p className="mono">MCA STUDENT · BUILDER · DESIGNER</p>
          </div>
          <dl className="about-door-facts">
            <div>
              <dt className="mono">STUDYING</dt>
              <dd>
                <MapPin size={13} /> {profile.college}
              </dd>
            </div>
            <div>
              <dt className="mono">CURRENT</dt>
              <dd>
                <GraduationCap size={14} /> MCA · Expected 2027
              </dd>
            </div>
            <div>
              <dt className="mono">LANGUAGES</dt>
              <dd>{about.languages.join(' · ')}</dd>
            </div>
          </dl>
          <div className="about-door-contact">
            {about.links.map((link) => {
              const LinkIcon = iconMap[link.icon]
              return (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer noopener' : undefined}>
                  <span className="about-door-contact-icon">
                    <LinkIcon size={14} />
                  </span>
                  <span>
                    <strong>{link.label}</strong>
                    <span>{link.value}</span>
                  </span>
                  <ArrowUpRight size={13} />
                </a>
              )
            })}
          </div>
        </motion.aside>

        <motion.div
          className="about-door-main"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="about-door-lead">{about.lead}</p>
          <p className="about-door-copy">{about.intro}</p>

          <div className="about-door-timeline">
            {about.education.map((item) => (
              <div className="about-door-edu" key={item.degree}>
                <span className="about-door-edu-marker mono">{item.label}</span>
                <div>
                  <h4>{item.degree}</h4>
                  <p className="about-door-edu-school">
                    {item.school} <i /> {item.detail}
                  </p>
                  <p className="about-door-edu-note">{item.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-door-pillars">
            {about.pillars.map((pillar) => (
              <div className="about-door-pillar" key={pillar.title}>
                <span className="about-door-pillar-icon">
                  <Sparkles size={15} />
                </span>
                <div>
                  <strong>{pillar.title}</strong>
                  <span>{pillar.text}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="about-door-cta">
            <a className="dx-primary" href={`mailto:${profile.email}`}>
              <Mail size={15} /> Let&apos;s work together
            </a>
            <a className="dx-link" href={profile.github} target="_blank" rel="noreferrer noopener">
              <GithubIcon size={15} /> Explore GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="about-door-foot mono">
        <span>GOOD PRODUCTS FEEL OBVIOUS.</span>
        <span>GETTING THERE IS THE INTERESTING PART.</span>
        <span>PS / 2026</span>
      </div>
    </div>
  )
}
