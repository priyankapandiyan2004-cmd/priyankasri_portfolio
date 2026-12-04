import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { DoorOpen } from 'lucide-react'
import Entrance from './Entrance.jsx'
import DoorHall from './DoorHall.jsx'
import DoorContent from './DoorContent.jsx'
import ContactPopup from '../ContactPopup.jsx'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import '../../styles/doors.css'

export default function DoorExperience() {
  const [phase, setPhase] = useState('entrance')
  const [activeDoor, setActiveDoor] = useState(null)
  const [dismissed, setDismissed] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const rootRef = useRef(null)
  const returnFocusRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (dismissed) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [dismissed])

  useEffect(() => {
    const openContact = () => {
      setDismissed(false)
      setPhase('hall')
      setActiveDoor(null)
      setContactOpen(true)
    }
    window.addEventListener('open-door-experience', openContact)
    return () => window.removeEventListener('open-door-experience', openContact)
  }, [])

  useEffect(() => {
    if (dismissed) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      if (contactOpen) {
        setContactOpen(false)
        return
      }
      if (activeDoor) {
        setActiveDoor(null)
        return
      }
      if (phase === 'hall') setPhase('entrance')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dismissed, contactOpen, activeDoor, phase])

  useEffect(() => {
    if (dismissed) return undefined
    const onKey = (event) => {
      if (event.key !== 'Tab' || !rootRef.current) return
      const nodes = Array.from(
        rootRef.current.querySelectorAll(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((node) => node.offsetParent !== null)
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (!rootRef.current.contains(document.activeElement)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [dismissed, phase, activeDoor, contactOpen])

  const openDoor = (door) => {
    returnFocusRef.current = document.activeElement
    setActiveDoor(door)
  }

  const closeDoor = () => {
    setActiveDoor(null)
    window.setTimeout(() => returnFocusRef.current?.focus?.(), 360)
  }

  const enterWorld = () => {
    setPhase('hall')
    setActiveDoor(null)
  }

  const exitExperience = () => {
    setActiveDoor(null)
    setContactOpen(false)
    setDismissed(true)
  }

  if (dismissed) {
    return (
      <button type="button" className="door-launcher" onClick={() => setDismissed(false)}>
        <span className="door-launcher-icon">
          <DoorOpen size={16} />
        </span>
        <span className="door-launcher-label">
          <span className="mono">{phase === 'hall' ? 'RETURN TO' : 'OPEN'}</span>
          <strong>3D Door Experience</strong>
        </span>
      </button>
    )
  }

  return (
    <div
      className={`door-experience${activeDoor ? ' is-revealed' : ''}`}
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive 3D door portfolio"
    >
      <AnimatePresence initial={false} mode="sync">
        {phase === 'entrance' ? (
          <Entrance
            key="entrance"
            onEnter={enterWorld}
            onSkip={enterWorld}
            onClassic={exitExperience}
          />
        ) : (
          <DoorHall
            key="hall"
            activeDoor={activeDoor}
            onOpen={openDoor}
            onBack={() => setPhase('entrance')}
            onContact={() => {
              setActiveDoor(null)
              setContactOpen(true)
            }}
            onClassic={exitExperience}
            reduced={reduced}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeDoor && <DoorContent key={activeDoor.id} door={activeDoor} onClose={closeDoor} />}
      </AnimatePresence>

      <AnimatePresence>{contactOpen && <ContactPopup key="contact-popup" onClose={() => setContactOpen(false)} />}</AnimatePresence>
    </div>
  )
}
