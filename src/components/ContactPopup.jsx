import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Check, Copy, DoorOpen, Mail, Send, X } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import { profile } from '../data/portfolio.js'

const channels = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    eyebrow: 'PROFESSIONAL',
    value: 'Priyanka Sri Soundrapandiyan',
    url: 'linkedin.com/in/priyanka-sri-soundrapandiyan-a00ab82a7',
    href: profile.linkedin,
    Icon: LinkedinIcon,
    tone: 'linkedin',
    action: 'Open Profile',
  },
  {
    id: 'github',
    label: 'GitHub',
    eyebrow: 'CODE & PROJECTS',
    value: 'priyankapandiyan2004-cmd',
    url: 'github.com/priyankapandiyan2004-cmd',
    href: profile.github,
    Icon: GithubIcon,
    tone: 'github',
    action: 'Open Profile',
  },
  {
    id: 'email',
    label: 'Email',
    eyebrow: 'DIRECT MESSAGE',
    value: profile.email,
    url: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    tone: 'email',
    action: 'Send Email',
  },
]

export default function ContactPopup({ onClose }) {
  const [copied, setCopied] = useState(false)
  const closeRef = useRef(null)
  const copyTimer = useRef(null)

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(copyTimer.current)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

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
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  const returnToDoors = () => {
    onClose()
  }

  return (
    <motion.div
      className="contact-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-popup-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button className="contact-popup-backdrop" type="button" aria-label="Close contact section" onClick={onClose} />

      <motion.div
        className="contact-popup-card"
        initial={{ y: 42, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 28, scale: 0.98, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="contact-popup-glow" aria-hidden="true" />

        <header className="contact-popup-head">
          <div>
            <span className="mono contact-popup-eyebrow">CONTACT / OPEN CHANNELS</span>
            <h2 id="contact-popup-title">Let&apos;s Connect</h2>
            <p>Choose a channel below — every link opens the real profile or starts a real message.</p>
          </div>
          <button ref={closeRef} className="contact-popup-close" type="button" onClick={onClose} aria-label="Close contact section">
            <X size={19} />
          </button>
        </header>

        <div className="contact-popup-grid">
          {channels.map(({ id, label, eyebrow, value, url, href, Icon, tone, action }, index) => (
            <motion.article
              className={`contact-popup-card-item is-${tone}`}
              key={id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="contact-popup-card-top">
                <span className="contact-popup-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="mono contact-popup-tag">{eyebrow}</span>
              </div>
              <p className="mono contact-popup-label">{label}</p>
              <h3>{value}</h3>
              <p className="contact-popup-url">{url}</p>
              <div className="contact-popup-actions">
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}>
                  {action}
                  {id === 'email' ? <Send size={14} /> : <ArrowUpRight size={14} />}
                </a>
                {id === 'email' && (
                  <button type="button" onClick={copyEmail} aria-label="Copy email address">
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <footer className="contact-popup-foot">
          <button type="button" className="contact-popup-back" onClick={returnToDoors}>
            <ArrowLeft size={16} /> Back to Five Doors
          </button>
          <span className="mono"><DoorOpen size={13} /> CLICK ANY CARD LINK TO CONNECT</span>
        </footer>
      </motion.div>
    </motion.div>
  )
}
