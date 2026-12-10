import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { DoorOpen } from 'lucide-react'
import Entrance from './Entrance.jsx'
import DoorHall from './DoorHall.jsx'
import DoorContent from './DoorContent.jsx'
import ContactPopup from '../ContactPopup.jsx'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import '../../styles/doors.css'

const HISTORY_KEY = 'doorExperience'
const HISTORY_ENTRANCE = 'entrance'
const HISTORY_HALL = 'hall'
const HISTORY_DOOR = 'door'

export default function DoorExperience() {
  const [phase, setPhase] = useState('entrance')
  const [activeDoor, setActiveDoor] = useState(null)
  const [dismissed, setDismissed] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const rootRef = useRef(null)
  const returnFocusRef = useRef(null)
  const reduced = useReducedMotion()

  // The entrance is always the first screen — a refresh starts here again.
  useEffect(() => {
    window.history.replaceState({ [HISTORY_KEY]: HISTORY_ENTRANCE }, '')

    const onPop = (event) => {
      const next = event.state?.[HISTORY_KEY]
      if (next === HISTORY_DOOR) {
        setPhase('hall')
        return
      }
      if (next === HISTORY_HALL) {
        setPhase('hall')
        setActiveDoor(null)
        return
      }
      setPhase('entrance')
      setActiveDoor(null)
      setContactOpen(false)
    }

    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (dismissed) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [dismissed])

  useEffect(() => {
    // The classic Contact section links back to the doors. Send people to the
    // entrance so the first-door flow is never bypassed.
    const openExperience = () => {
      setPhase('entrance')
      setActiveDoor(null)
      setDismissed(false)
      setContactOpen(false)
      window.history.replaceState({ [HISTORY_KEY]: HISTORY_ENTRANCE }, '')
    }
    window.addEventListener('open-door-experience', openExperience)
    return () => window.removeEventListener('open-door-experience', openExperience)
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
        closeDoor()
        return
      }
      if (phase === 'hall') backToEntrance()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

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
    window.history.pushState({ [HISTORY_KEY]: HISTORY_DOOR }, '')
    setActiveDoor(door)
  }

  const closeDoor = () => {
    if (window.history.state?.[HISTORY_KEY] === HISTORY_DOOR) {
      window.history.back()
    } else {
      setActiveDoor(null)
    }
    window.setTimeout(() => returnFocusRef.current?.focus?.(), 380)
  }

  const enterWorld = () => {
    if (window.history.state?.[HISTORY_KEY] === HISTORY_HALL) {
      window.history.replaceState({ [HISTORY_KEY]: HISTORY_HALL }, '')
    } else {
      window.history.pushState({ [HISTORY_KEY]: HISTORY_HALL }, '')
    }
    setPhase('hall')
    setActiveDoor(null)
  }

  const showEntrance = () => {
    window.history.replaceState({ [HISTORY_KEY]: HISTORY_ENTRANCE }, '')
    setPhase('entrance')
    setActiveDoor(null)
    setContactOpen(false)
    setDismissed(false)
  }

  const backToEntrance = () => {
    if (window.history.state?.[HISTORY_KEY] === HISTORY_HALL) {
      window.history.back()
    } else {
      setPhase('entrance')
    }
    setActiveDoor(null)
  }

  const exitExperience = () => {
    setActiveDoor(null)
    setContactOpen(false)
    setPhase('entrance')
    setDismissed(true)
    window.history.replaceState({ [HISTORY_KEY]: HISTORY_ENTRANCE }, '')
  }

  if (dismissed) {
    return (
      <button
        type="button"
        className="door-launcher"
        onClick={showEntrance}
      >
        <span className="door-launcher-icon">
          <DoorOpen size={16} />
        </span>
        <span className="door-launcher-label">
          <span className="mono">OPEN</span>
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
          <Entrance key="entrance" onEnter={enterWorld} />
        ) : (
          <DoorHall
            key="hall"
            activeDoor={activeDoor}
            onOpen={openDoor}
            onBack={backToEntrance}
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
