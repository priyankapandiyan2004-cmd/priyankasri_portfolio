import { useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, DoorOpen, Mail, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import SectionHead, { Reveal } from './SectionHead.jsx'
import TiltCard from './TiltCard.jsx'
import { profile } from '../data/portfolio.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const area = document.createElement('textarea')
      area.value = profile.email
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 2400)
  }

  const openDoorExperience = () => {
    window.dispatchEvent(new CustomEvent('open-door-experience'))
  }

  return (
    <section className="section contact" id="contact">
      <Reveal>
        <SectionHead eyebrow="Contact / Let's connect" title="Let's Connect" number="07" meta="Have a role, a project, or an idea worth building? Reach out through any channel below." />
      </Reveal>

      <div className="contact-layout">
        <Reveal className="contact-main" delay={0.05}>
          <span className="contact-kicker mono">
            <span className="status-dot" /> OPEN TO WORK · 2026
          </span>
          <h3 className="contact-title display">
            Let&apos;s build
            <br />
            <span className="contact-title-outline">something.</span>
          </h3>
          <p className="contact-copy">
            Open to full-stack, UI/UX, and data roles. Connect with me on LinkedIn or GitHub, or send a message by email — I&apos;d love to hear from you.
          </p>
          <div className="contact-main-actions">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Send size={16} /> Send Email
            </a>
            <button className="btn btn-ghost" type="button" onClick={openDoorExperience}>
              <DoorOpen size={16} /> Back to Doors
            </button>
          </div>
          <div className="contact-meta mono">
            <span><span className="contact-meta-dot" /> RESPONSE: USUALLY WITHIN 24 HOURS</span>
            <span><span className="contact-meta-dot" /> LOCATION: TAMIL NADU, INDIA</span>
          </div>
        </Reveal>

        <div className="contact-cards" aria-label="Contact options">
          <Reveal delay={0.1}>
            <TiltCard as="article" className="contact-option-card" style={{ '--tilt-accent': '#b59af5' }} max={10} scale={1.025} lift={-10}>
              <div className="contact-option-top">
                <span className="contact-option-icon is-linkedin" aria-hidden="true">
                  <LinkedinIcon size={22} />
                </span>
                <span className="contact-option-badge mono">PROFESSIONAL</span>
              </div>
              <p className="contact-option-label mono">LINKEDIN</p>
              <h4 className="contact-option-title">Priyanka Sri Soundrapandiyan</h4>
              <p className="contact-option-value">linkedin.com/in/priyanka-sri-soundrapandiyan-a00ab82a7</p>
              <div className="contact-option-actions">
                <a className="contact-option-btn primary" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                  Open LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.16}>
            <TiltCard as="article" className="contact-option-card" style={{ '--tilt-accent': '#b59af5' }} max={10} scale={1.025} lift={-10}>
              <div className="contact-option-top">
                <span className="contact-option-icon is-github" aria-hidden="true">
                  <GithubIcon size={22} />
                </span>
                <span className="contact-option-badge mono">CODE</span>
              </div>
              <p className="contact-option-label mono">GITHUB</p>
              <h4 className="contact-option-title">priyankapandiyan2004-cmd</h4>
              <p className="contact-option-value">github.com/priyankapandiyan2004-cmd</p>
              <div className="contact-option-actions">
                <a className="contact-option-btn primary" href={profile.github} target="_blank" rel="noreferrer noopener">
                  Open GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.22}>
            <TiltCard as="article" className="contact-option-card" style={{ '--tilt-accent': '#b59af5' }} max={10} scale={1.025} lift={-10}>
              <div className="contact-option-top">
                <span className="contact-option-icon is-email" aria-hidden="true">
                  <Mail size={22} />
                </span>
                <span className="contact-option-badge mono">DIRECT</span>
              </div>
              <p className="contact-option-label mono">EMAIL</p>
              <h4 className="contact-option-title">Send me a message</h4>
              <p className="contact-option-value">{profile.email}</p>
              <div className="contact-option-actions">
                <a className="contact-option-btn primary" href={`mailto:${profile.email}`}>
                  <Send size={14} /> Send Email
                </a>
                <button className="contact-option-btn" type="button" onClick={copyEmail}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>

      <div className={`toast${copied ? ' is-visible' : ''}`} role="status" aria-live="polite">
        <Check size={15} /> Email copied — {profile.email}
      </div>
    </section>
  )
}
