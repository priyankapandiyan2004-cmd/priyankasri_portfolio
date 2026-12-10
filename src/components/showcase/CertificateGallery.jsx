import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { certificateCategories } from '../../data/portfolio.js'

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const MIN_ZOOM = 1
const MAX_ZOOM = 5
const ZOOM_STEP = 0.4

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const distanceBetween = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

/**
 * Shared certificate gallery for both the classic site and the Five Doors
 * experience. Cards show tightly cropped, high-resolution previews of each
 * original certificate. The lightbox can zoom and pan without altering the
 * source image, and every certificate still links to its page in the combined
 * original PDF.
 */
export default function CertificateGallery({ certifications = [], variant = 'classic' }) {
  const [category, setCategory] = useState('All')
  const [preview, setPreview] = useState(null)
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isGesturing, setIsGesturing] = useState(false)

  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)
  const stageRef = useRef(null)
  const imageRef = useRef(null)
  const scaleRef = useRef(1)
  const offsetRef = useRef({ x: 0, y: 0 })
  const pointersRef = useRef(new Map())
  const gestureRef = useRef(null)

  const counts = useMemo(
    () =>
      certifications.reduce((map, cert) => {
        map[cert.category] = (map[cert.category] || 0) + 1
        return map
      }, {}),
    [certifications],
  )

  const filtered =
    category === 'All' ? certifications : certifications.filter((cert) => cert.category === category)

  const clampOffset = useCallback((nextOffset, nextScale) => {
    const stage = stageRef.current
    const image = imageRef.current
    if (!stage || !image) return { x: 0, y: 0 }

    const overflowX = Math.max(0, (image.offsetWidth * nextScale - stage.clientWidth) / 2)
    const overflowY = Math.max(0, (image.offsetHeight * nextScale - stage.clientHeight) / 2)

    return {
      x: clamp(nextOffset.x, -overflowX, overflowX),
      y: clamp(nextOffset.y, -overflowY, overflowY),
    }
  }, [])

  const commitTransform = useCallback(
    (nextScale, nextOffset) => {
      const safeScale = clamp(nextScale, MIN_ZOOM, MAX_ZOOM)
      const safeOffset = clampOffset(nextOffset, safeScale)
      scaleRef.current = safeScale
      offsetRef.current = safeOffset
      setScale(safeScale)
      setOffset(safeOffset)
    },
    [clampOffset],
  )

  const zoomTo = useCallback(
    (nextScale) => {
      commitTransform(nextScale, offsetRef.current)
    },
    [commitTransform],
  )

  const fitToScreen = useCallback(() => {
    commitTransform(MIN_ZOOM, { x: 0, y: 0 })
  }, [commitTransform])

  const zoomIn = useCallback(() => zoomTo(scaleRef.current + ZOOM_STEP), [zoomTo])
  const zoomOut = useCallback(() => zoomTo(scaleRef.current - ZOOM_STEP), [zoomTo])

  useEffect(() => {
    if (!preview) return undefined

    returnFocusRef.current = document.activeElement
    commitTransform(MIN_ZOOM, { x: 0, y: 0 })
    setIsGesturing(false)
    pointersRef.current.clear()
    gestureRef.current = null
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.stopImmediatePropagation()
        setPreview(null)
        return
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        zoomIn()
      }
      if (event.key === '-') {
        event.preventDefault()
        zoomOut()
      }
      if (event.key === '0') {
        event.preventDefault()
        fitToScreen()
      }
    }

    window.addEventListener('keydown', onKey, true)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey, true)
      document.body.style.overflow = previousOverflow
      returnFocusRef.current?.focus?.()
    }
  }, [preview, commitTransform, fitToScreen, zoomIn, zoomOut])

  useEffect(() => {
    if (!preview) return undefined
    const stage = stageRef.current
    if (!stage) return undefined

    const onWheel = (event) => {
      event.preventDefault()
      const factor = Math.exp(-event.deltaY * 0.0016)
      zoomTo(scaleRef.current * factor)
    }

    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => stage.removeEventListener('wheel', onWheel)
  }, [preview, zoomTo])

  useEffect(() => {
    if (!preview) return undefined
    const onResize = () => commitTransform(scaleRef.current, offsetRef.current)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [preview, commitTransform])

  const startDrag = (pointer) => {
    gestureRef.current = {
      type: 'drag',
      startX: pointer.x,
      startY: pointer.y,
      originX: offsetRef.current.x,
      originY: offsetRef.current.y,
    }
  }

  const startPinch = () => {
    const [first, second] = [...pointersRef.current.values()]
    if (!first || !second) return
    gestureRef.current = {
      type: 'pinch',
      startDistance: Math.max(1, distanceBetween(first, second)),
      startScale: scaleRef.current,
    }
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    try {
      stageRef.current?.setPointerCapture?.(event.pointerId)
    } catch {
      // Synthetic pointers used by tests have no active pointer to capture.
    }
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    setIsGesturing(true)

    if (pointersRef.current.size === 1) {
      startDrag({ x: event.clientX, y: event.clientY })
    } else if (pointersRef.current.size === 2) {
      startPinch()
    }
  }

  const onPointerMove = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointersRef.current.size >= 2) {
      const [first, second] = [...pointersRef.current.values()]
      if (!first || !second) return
      if (gestureRef.current?.type !== 'pinch') startPinch()
      const gesture = gestureRef.current
      if (gesture?.type !== 'pinch') return
      const ratio = distanceBetween(first, second) / gesture.startDistance
      commitTransform(gesture.startScale * ratio, offsetRef.current)
      return
    }

    const gesture = gestureRef.current
    if (gesture?.type !== 'drag') return
    commitTransform(scaleRef.current, {
      x: gesture.originX + event.clientX - gesture.startX,
      y: gesture.originY + event.clientY - gesture.startY,
    })
  }

  const endPointer = (event) => {
    pointersRef.current.delete(event.pointerId)
    try {
      stageRef.current?.releasePointerCapture?.(event.pointerId)
    } catch {
      // Ignore pointers that were never captured.
    }

    if (pointersRef.current.size === 1) {
      const [remaining] = pointersRef.current.values()
      startDrag(remaining)
    } else if (pointersRef.current.size >= 2) {
      startPinch()
    } else {
      gestureRef.current = null
      setIsGesturing(false)
    }
  }

  const handleTileOpen = (cert) => {
    setPreview(cert)
  }

  return (
    <div className={`cert-gallery-block cert-gallery-${variant}`}>
      <div className="cert-filter-bar" role="group" aria-label="Filter certificates by category">
        {certificateCategories.map((item) => {
          const count = item === 'All' ? certifications.length : counts[item] || 0
          if (item !== 'All' && count === 0) return null
          return (
            <button
              type="button"
              key={item}
              className={`cert-filter${category === item ? ' is-active' : ''}`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              <span>{item}</span>
              <b className="mono">{String(count).padStart(2, '0')}</b>
            </button>
          )
        })}
      </div>

      <motion.div
        key={category}
        className="cert-gallery"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {filtered.map((cert, index) => (
          <motion.button
            type="button"
            className="cert-tile"
            key={cert.id || cert.title}
            onClick={() => handleTileOpen(cert)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: Math.min(index * 0.025, 0.24), ease: [0.22, 1, 0.36, 1] }}
            aria-haspopup="dialog"
            aria-label={`Open certificate lightbox for ${cert.title}`}
          >
            <span className="cert-tile-frame">
              <img
                className="cert-tile-image"
                src={asset(cert.image)}
                alt={`Cropped preview of the ${cert.title} certificate`}
                width={cert.imageWidth}
                height={cert.imageHeight}
                style={{ '--cert-ratio': `${cert.imageWidth} / ${cert.imageHeight}` }}
                loading="lazy"
                decoding="async"
              />
              <span className="cert-tile-sheen" aria-hidden="true" />
              <span className="cert-tile-badge mono">{cert.category}</span>
              <span className="cert-tile-page mono">
                CERT {String(cert.page).padStart(2, '0')} / 16
              </span>
            </span>

            <span className="cert-tile-meta">
              <span className="cert-tile-top mono">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>{cert.date}</span>
              </span>
              <strong className="cert-tile-title">{cert.title}</strong>
              <span className="cert-tile-issuer">{cert.issuer}</span>
              <span className="cert-tile-open mono">
                View certificate <Maximize2 size={12} />
              </span>
            </span>
          </motion.button>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <p className="cert-gallery-empty mono">NO CERTIFICATES IN THIS CATEGORY</p>
      )}

      <p className="cert-gallery-note mono">
        {certifications.length} CROPPED ORIGINAL PREVIEWS · ONE COMBINED PDF · NO GENERATED CERTIFICATES
      </p>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {preview && (
              <motion.div
                className="doc-modal cert-modal cert-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            style={{ '--accent': '#f0b87a' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <button
              type="button"
              className="doc-modal-backdrop cert-lightbox-backdrop"
              aria-label="Close certificate lightbox"
              onClick={() => setPreview(null)}
            />

            <motion.div
              className="cert-lightbox-shell"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.985 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <header className="cert-lightbox-head">
                <div className="cert-lightbox-title">
                  <span className="mono cert-lightbox-eyebrow">
                    CERTIFICATE · {preview.category.toUpperCase()}
                  </span>
                  <h3 id="cert-modal-title">{preview.title}</h3>
                  <p>
                    {preview.issuer} · {preview.date}
                  </p>
                </div>
                <button
                  type="button"
                  className="cert-lightbox-close"
                  onClick={() => setPreview(null)}
                  aria-label="Close certificate lightbox"
                  ref={closeRef}
                >
                  <X size={16} />
                  <span>Close</span>
                </button>
              </header>

              <div
                ref={stageRef}
                className={`cert-lightbox-stage cert-modal-body${scale > 1.01 ? ' is-zoomed' : ''}${
                  isGesturing ? ' is-gesturing' : ''
                }`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endPointer}
                onPointerCancel={endPointer}
                onDoubleClick={() => zoomTo(scaleRef.current > 1.1 ? MIN_ZOOM : 2)}
                aria-label={`Certificate preview. Zoom ${Math.round(scale * 100)} percent.`}
              >
                <img
                  ref={imageRef}
                  className="cert-lightbox-image cert-modal-image"
                  src={asset(preview.image)}
                  alt={`Full cropped certificate: ${preview.title}`}
                  width={preview.imageWidth}
                  height={preview.imageHeight}
                  draggable="false"
                  decoding="async"
                  style={{
                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                  }}
                />
                <span className="cert-lightbox-hint mono" aria-hidden="true">
                  {scale > 1.01 ? 'DRAG TO PAN · WHEEL / PINCH TO ZOOM' : 'WHEEL / PINCH / DOUBLE-CLICK TO ZOOM'}
                </span>
              </div>

              <footer className="cert-lightbox-foot">
                <div className="cert-lightbox-controls" aria-label="Certificate zoom controls">
                  <button
                    type="button"
                    className="cert-lightbox-tool"
                    onClick={zoomIn}
                    disabled={scale >= MAX_ZOOM - 0.01}
                  >
                    <ZoomIn size={14} />
                    <span>Zoom In</span>
                  </button>
                  <button
                    type="button"
                    className="cert-lightbox-tool"
                    onClick={zoomOut}
                    disabled={scale <= MIN_ZOOM + 0.01}
                  >
                    <ZoomOut size={14} />
                    <span>Zoom Out</span>
                  </button>
                  <button type="button" className="cert-lightbox-tool" onClick={fitToScreen}>
                    <Maximize2 size={14} />
                    <span>Fit to Screen</span>
                  </button>
                  <span className="cert-lightbox-zoom mono" aria-live="polite">
                    {Math.round(scale * 100)}%
                  </span>
                </div>

                <div className="cert-lightbox-foot-meta">
                  <span className="mono cert-lightbox-shortcut">WHEEL / PINCH TO ZOOM · ESC TO CLOSE</span>
                  <a
                    className="cert-lightbox-pdf"
                    href={`${asset(preview.file)}#page=${preview.page}`}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Open original PDF · page {preview.page} <ArrowUpRight size={14} />
                  </a>
                </div>
              </footer>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  )
}
