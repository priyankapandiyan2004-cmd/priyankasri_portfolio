import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { navItems, profile } from '../data/portfolio.js'

const menuVariants = {
  closed: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  open: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.05, delayChildren: 0.15 },
  },
  exit: { opacity: 0, clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.35 } },
}

const itemVariants = {
  closed: { y: 30, opacity: 0 },
  open: { y: 0, opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['top', ...navItems.map((item) => item.id)]
    let frame = 0

    const compute = () => {
      frame = 0
      const anchor = window.innerHeight * 0.42
      let current = 'top'
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= anchor) current = id
      })
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="PS PRIYANKASRI — back to top" onClick={() => setOpen(false)}>
          <span className="brand-mark">PS</span>
          <span className="brand-text">
            PRIYANKA<span>SRI</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="nav-cta"
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-door-experience'))}
        >
          Let&apos;s talk <ArrowUpRight size={15} strokeWidth={2.2} />
        </button>

        <button
          className={`nav-toggle${open ? ' is-open' : ''}`}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="exit"
          >
            <div className="mobile-menu-inner">
              <div className="mobile-menu-label mono">NAVIGATION / 3D PORTFOLIO</div>
              <nav aria-label="Mobile">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    variants={itemVariants}
                    onClick={() => setOpen(false)}
                  >
                    <span className="mobile-link-index mono">0{index + 1}</span>
                    {item.label}
                    <ArrowUpRight size={22} />
                  </motion.a>
                ))}
              </nav>
              <motion.div className="mobile-menu-foot" variants={itemVariants}>
                <a href={`mailto:${profile.email}`}>
                  <Mail size={16} /> {profile.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
