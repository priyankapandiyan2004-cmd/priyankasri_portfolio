import { motion } from 'framer-motion'
import useTilt from '../hooks/useTilt'

const motionElements = {
  article: motion.article,
  button: motion.button,
  a: motion.a,
  section: motion.section,
  div: motion.div,
}

/**
 * Reusable 3D surface: tilt, lift, spring return, cursor-following spotlight
 * and a specular reflection layer. Content stays above the glare.
 */
export default function TiltCard({
  as = 'div',
  children,
  className = '',
  style,
  max = 9,
  scale = 1.018,
  lift = -7,
  disabled = false,
  glare = true,
  ...rest
}) {
  const tilt = useTilt({ max, scale, lift, disabled })
  const Component = motionElements[as] || motion.div

  return (
    <Component
      ref={tilt.ref}
      className={`tilt-card${tilt.active ? ' is-tilting' : ''}${className ? ` ${className}` : ''}`}
      style={{ ...style, ...tilt.style }}
      {...tilt.handlers}
      {...rest}
    >
      {glare && <span className="tilt-glare" aria-hidden="true" />}
      {children}
    </Component>
  )
}
