import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const haloRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    let frame = 0
    let targetX = -200
    let targetY = -200
    let x = -200
    let y = -200

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`
      }
      if (!frame) frame = requestAnimationFrame(render)
    }

    const render = () => {
      x += (targetX - x) * 0.12
      y += (targetY - y) * 0.12
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.4 ? requestAnimationFrame(render) : 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div className="cursor-halo" ref={haloRef} />
      <div className="cursor-dot" ref={dotRef} />
    </div>
  )
}
