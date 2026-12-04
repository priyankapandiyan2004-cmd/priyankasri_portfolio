import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Preloader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setProgress(100)
      return undefined
    }
    const interval = window.setInterval(() => {
      setProgress((value) => {
        if (value >= 100) return 100
        return Math.min(100, value + Math.ceil(Math.random() * 15))
      })
    }, 55)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="preloader-grid" aria-hidden="true" />
      <div className="preloader-inner">
        <div className="preloader-mark">
          <span className="preloader-ps">PS</span>
          <span className="preloader-orbit" aria-hidden="true" />
        </div>
        <div className="preloader-name">PRIYANKA<span>SRI</span></div>
        <div className="preloader-sub">INITIALIZING 3D SPACE</div>
        <div className="preloader-track">
          <motion.div
            className="preloader-bar"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut', duration: 0.3 }}
          />
        </div>
        <div className="preloader-meta">
          <span>PORTFOLIO / 2026</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </motion.div>
  )
}
