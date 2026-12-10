import useReducedMotion from '../../hooks/useReducedMotion.js'
import useVisibilityPause from '../../hooks/useVisibilityPause.js'

/**
 * Layered 3D stage for the expanded project and research visuals.
 * The SVG scene sits on its own depth plane while labelled HUD chips float in
 * front and a grid/ring layer sits behind — all driven by pointer position.
 * Animations start when the stage enters the viewport and pause off-screen.
 */
export default function SceneStage({
  children,
  layers = [],
  tag,
  variant = 'project',
  accent = '#c4a8ff',
  className = '',
}) {
  const reduced = useReducedMotion()
  const [ref, paused] = useVisibilityPause(reduced)

  const move = (event) => {
    const element = ref.current
    if (reduced || !element || event.pointerType === 'touch') return
    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.setProperty('--srx', `${y * -8}deg`)
    element.style.setProperty('--sry', `${x * 10}deg`)
    element.style.setProperty('--smx', `${(x + 0.5) * 100}%`)
    element.style.setProperty('--smy', `${(y + 0.5) * 100}%`)
    element.style.setProperty('--parallax-x', `${x * -18}px`)
    element.style.setProperty('--parallax-y', `${y * -12}px`)
  }

  const reset = () => {
    const element = ref.current
    if (!element) return
    element.style.setProperty('--srx', '0deg')
    element.style.setProperty('--sry', '0deg')
    element.style.setProperty('--smx', '50%')
    element.style.setProperty('--smy', '50%')
    element.style.setProperty('--parallax-x', '0px')
    element.style.setProperty('--parallax-y', '0px')
  }

  return (
    <div
      ref={ref}
      className={`scene-stage scene-stage-${variant}${paused ? ' is-paused' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--stage-accent': accent }}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <span className="scene-stage-grid" aria-hidden="true" />
      <span className="scene-stage-glow" aria-hidden="true" />
      <span className="scene-stage-rings" aria-hidden="true">
        <i className="scene-ring scene-ring-a" />
        <i className="scene-ring scene-ring-b" />
        <i className="scene-ring scene-ring-c" />
      </span>
      <span className="scene-stage-scan" aria-hidden="true" />

      <div className="scene-stage-parallax">
        <div className="scene-stage-base">{children}</div>
        {layers.map((layer, index) => (
          <span
            key={`${layer.label}-${index}`}
            className={`scene-stage-chip pos-${layer.pos || ['tl', 'tr', 'br'][index % 3]}`}
            style={{ '--chip-z': `${layer.z ?? 48 - index * 10}px` }}
          >
            <span className="scene-stage-chip-dot" aria-hidden="true" />
            {layer.label}
          </span>
        ))}
      </div>

      {tag && <span className="scene-stage-tag mono">{tag}</span>}
      <span className="scene-stage-hint mono">MOVE TO EXPLORE DEPTH</span>
    </div>
  )
}
