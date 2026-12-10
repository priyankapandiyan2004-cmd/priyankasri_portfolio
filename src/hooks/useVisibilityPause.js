import { useEffect, useRef, useState } from 'react'

/**
 * Pauses an animated scene while it is outside the viewport.
 *
 * The first render is paused so a scene only starts once it is actually on
 * screen. When `disabled` is true (for example under prefers-reduced-motion)
 * the hook stays unpaused and leaves the static presentation alone.
 */
export default function useVisibilityPause(disabled = false) {
  const ref = useRef(null)
  const [paused, setPaused] = useState(!disabled)

  useEffect(() => {
    const element = ref.current
    if (!element || disabled) {
      setPaused(false)
      return undefined
    }
    if (typeof IntersectionObserver === 'undefined') {
      setPaused(false)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [disabled])

  return [ref, disabled ? false : paused]
}
