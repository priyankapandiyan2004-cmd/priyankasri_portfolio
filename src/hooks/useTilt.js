import { useCallback, useRef, useState } from 'react'
import { useMotionValue, useSpring } from 'framer-motion'
import useReducedMotion from './useReducedMotion'

const ROTATE_SPRING = { stiffness: 260, damping: 18, mass: 0.55 }
const LIFT_SPRING = { stiffness: 300, damping: 24, mass: 0.5 }

/**
 * Strong but controlled pointer-driven 3D tilt.
 *
 * Returns motion values for rotate/lift/scale plus the pointer handlers that
 * feed the cursor spotlight (`--mx`, `--my`). Pointer type "touch" keeps the
 * spotlight but skips tilt so taps stay predictable on phones and tablets.
 */
export default function useTilt({ max = 10, scale = 1.02, lift = -8, disabled = false } = {}) {
  const reducedMotion = useReducedMotion()
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const liftValue = useMotionValue(0)
  const scaleValue = useMotionValue(1)

  const springRotateX = useSpring(rotateX, ROTATE_SPRING)
  const springRotateY = useSpring(rotateY, ROTATE_SPRING)
  const springLift = useSpring(liftValue, LIFT_SPRING)
  const springScale = useSpring(scaleValue, LIFT_SPRING)

  const reset = useCallback(() => {
    rotateX.set(0)
    rotateY.set(0)
    liftValue.set(0)
    scaleValue.set(1)
    setActive(false)
  }, [liftValue, rotateX, rotateY, scaleValue])

  const onPointerEnter = useCallback(() => {
    setActive(true)
  }, [])

  const onPointerMove = useCallback(
    (event) => {
      const element = ref.current
      if (!element) return

      const rect = element.getBoundingClientRect()
      if (!rect.width || !rect.height) return

      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height))

      element.style.setProperty('--mx', `${x * 100}%`)
      element.style.setProperty('--my', `${y * 100}%`)

      if (reducedMotion || disabled || event.pointerType === 'touch') return

      rotateY.set((x - 0.5) * max * 2)
      rotateX.set((0.5 - y) * max * 2)
      liftValue.set(lift)
      scaleValue.set(scale)
    },
    [disabled, lift, max, reducedMotion, rotateX, rotateY, liftValue, scale, scaleValue],
  )

  const onPointerDown = useCallback(() => {
    if (reducedMotion || disabled) return
    scaleValue.set(scale * 0.972)
    liftValue.set(lift + 3)
  }, [disabled, lift, reducedMotion, scale, scaleValue, liftValue])

  const onPointerUp = useCallback(() => {
    if (reducedMotion || disabled) return
    scaleValue.set(scale)
    liftValue.set(lift)
  }, [disabled, lift, reducedMotion, scale, scaleValue, liftValue])

  const style = {
    rotateX: springRotateX,
    rotateY: springRotateY,
    y: springLift,
    scale: springScale,
    transformPerspective: 1100,
    transformStyle: 'preserve-3d',
  }

  return {
    ref,
    active,
    style,
    handlers: {
      onPointerEnter,
      onPointerMove,
      onPointerLeave: reset,
      onPointerCancel: reset,
      onPointerDown,
      onPointerUp,
    },
  }
}
