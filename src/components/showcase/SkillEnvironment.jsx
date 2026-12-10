import useReducedMotion from '../../hooks/useReducedMotion.js'
import useVisibilityPause from '../../hooks/useVisibilityPause.js'

/**
 * Maps a skill group title/icon to one of six hand-built CSS 3D environments.
 * These are illustrative mini-scenes built from primitives — no invented bars,
 * scores or claims, just recognisable objects for each discipline.
 */
export function resolveSkillEnv(title = '', icon = '') {
  const value = `${title} ${icon}`.toLowerCase()
  if (value.includes('frontend') || value.includes('web') || value.includes('globe') || value.includes('layers')) {
    return 'web'
  }
  if (value.includes('database') || value.includes('sql') || value.includes('dbms')) return 'database'
  if (value.includes('analytics') || value.includes('chart') || value.includes('power bi')) return 'analytics'
  if (value.includes('tool') || value.includes('wrench')) return 'tools'
  if (value.includes('ui') || value.includes('design') || value.includes('pen')) return 'design'
  if (value.includes('prompt')) return 'prompt'
  if (value.includes('ai') || value.includes('sparkle') || value.includes('brain')) return 'ai'
  return 'code'
}

function WindowBar({ label }) {
  return (
    <span className="env-window-bar">
      <i />
      <i />
      <i />
      <span className="env-window-label mono">{label}</span>
    </span>
  )
}

function CodeScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <div className="env-code-window">
        <WindowBar label="index.js" />
        <span className="env-code-lines">
          <i className="env-code-line w-62 tone-a" />
          <i className="env-code-line w-84 tone-b" />
          <i className="env-code-line w-48 tone-c" />
          <i className="env-code-line w-72 tone-a" />
          <i className="env-code-line w-36 tone-b" />
        </span>
        <i className="env-caret" />
      </div>
      <span className="env-token env-token-a mono">{'{ }'}</span>
      <span className="env-token env-token-b mono">&lt;/&gt;</span>
      <span className="env-token env-token-c mono">fn()</span>
      <span className="env-orbit env-orbit-a" />
      <span className="env-orbit env-orbit-b" />
    </>
  )
}

function WebScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <span className="env-browser env-browser-back" />
      <span className="env-browser env-browser-mid" />
      <span className="env-browser env-browser-front">
        <span className="env-browser-bar">
          <i />
          <i />
          <i />
        </span>
        <span className="env-browser-hero" />
        <span className="env-browser-row">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="env-cursor" />
      <span className="env-token env-token-b mono">&lt;/&gt;</span>
    </>
  )
}

function DatabaseScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <span className="env-db">
        <i className="env-db-disc" />
        <i className="env-db-disc" />
        <i className="env-db-disc" />
      </span>
      <span className="env-table">
        <span className="env-table-head" />
        <i style={{ '--row-w': '82%' }} />
        <i style={{ '--row-w': '64%' }} />
        <i style={{ '--row-w': '74%' }} />
      </span>
      <span className="env-token env-token-a mono">SQL</span>
      <span className="env-orbit env-orbit-a" />
    </>
  )
}

function AnalyticsScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <span className="env-analytics">
        <span className="env-analytics-head mono">
          <b>REPORT</b>
          <i />
          <i />
        </span>
        <svg className="env-analytics-line" viewBox="0 0 120 46" aria-hidden="true">
          <path className="env-analytics-area" d="M4 40 L20 30 L36 34 L52 20 L68 24 L84 12 L100 16 L116 6 L116 44 L4 44 Z" />
          <path className="env-analytics-stroke" d="M4 40 L20 30 L36 34 L52 20 L68 24 L84 12 L100 16 L116 6" />
          <circle cx="84" cy="12" r="2.6" />
        </svg>
      </span>
      <span className="env-chart env-chart-compact">
        <i style={{ '--bar-h': '34%' }} />
        <i style={{ '--bar-h': '62%' }} />
        <i style={{ '--bar-h': '48%' }} />
        <i style={{ '--bar-h': '82%' }} />
      </span>
      <span className="env-token env-token-b mono">BI</span>
      <span className="env-orbit env-orbit-b" />
    </>
  )
}

function PromptScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <div className="env-code-window env-prompt-window">
        <WindowBar label="prompt.md" />
        <span className="env-prompt-lines">
          <i className="env-prompt-line w-84 tone-a" />
          <i className="env-prompt-line w-62 tone-b" />
          <i className="env-prompt-line w-72 tone-c" />
          <i className="env-prompt-line w-48 tone-a" />
        </span>
        <i className="env-caret" />
      </div>
      <span className="env-chat env-chat-a">
        <i />
        <i />
        <i />
      </span>
      <span className="env-chat env-chat-b">
        <i />
        <i />
      </span>
      <span className="env-token env-token-a mono">AI</span>
      <span className="env-orbit env-orbit-a" />
    </>
  )
}

function ToolsScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <div className="env-terminal">
        <WindowBar label="zsh — 80×24" />
        <span className="env-term-line">
          <b>$</b> git status
        </span>
        <span className="env-term-line muted">On branch main</span>
        <span className="env-term-line muted">nothing to commit</span>
        <span className="env-term-line">
          <b>$</b> <i className="env-term-caret" />
        </span>
      </div>
      <span className="env-commit-rail">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="env-token env-token-b mono">main</span>
    </>
  )
}

function DesignScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <span className="env-artboard env-artboard-back" />
      <span className="env-artboard env-artboard-mid" />
      <span className="env-artboard env-artboard-front">
        <span className="env-wire-header" />
        <span className="env-wire-row">
          <i />
          <i />
        </span>
        <span className="env-wire-row wide">
          <i />
          <i />
          <i />
        </span>
      </span>
      <span className="env-swatch env-swatch-a" />
      <span className="env-swatch env-swatch-b" />
      <span className="env-swatch env-swatch-c" />
      <span className="env-pen-dot" />
    </>
  )
}

function AiScene() {
  return (
    <>
      <span className="env-grid" />
      <span className="env-glow" />
      <svg className="env-network" viewBox="0 0 180 100" aria-hidden="true">
        <g className="env-network-links">
          <path d="M34 28 L72 18 L112 32 L146 22" />
          <path d="M34 28 L60 52 L104 60 L146 46" />
          <path d="M34 70 L60 52 L96 80 L146 70" />
          <path d="M112 32 L104 60 L96 80" />
          <path d="M72 18 L60 52 L96 80" />
        </g>
        <g className="env-network-nodes">
          <circle cx="34" cy="28" r="4.5" />
          <circle cx="72" cy="18" r="3.4" />
          <circle cx="112" cy="32" r="4.5" />
          <circle cx="146" cy="22" r="3.4" />
          <circle cx="60" cy="52" r="3.4" />
          <circle cx="104" cy="60" r="4.5" />
          <circle cx="34" cy="70" r="3.4" />
          <circle cx="96" cy="80" r="4.5" />
          <circle cx="146" cy="46" r="3.4" />
          <circle cx="146" cy="70" r="3.4" />
          <circle className="env-network-pulse" cx="104" cy="60" r="9" />
        </g>
      </svg>
      <span className="env-prompt">
        <span className="mono">PROMPT</span>
        <i />
        <i />
        <i />
      </span>
      <span className="env-orbit env-orbit-a" />
      <span className="env-orbit env-orbit-b" />
    </>
  )
}

const SCENES = {
  code: CodeScene,
  web: WebScene,
  database: DatabaseScene,
  analytics: AnalyticsScene,
  tools: ToolsScene,
  design: DesignScene,
  ai: AiScene,
  prompt: PromptScene,
}

/**
 * Animated mini 3D scene for a skill group. Purely decorative: the card or
 * dialog around it carries all accessible text.
 */
export default function SkillEnvironment({ title = '', icon = '', variant, detail = false, className = '' }) {
  const key = variant || resolveSkillEnv(title, icon)
  const Scene = SCENES[key] || CodeScene
  const reduced = useReducedMotion()
  const [ref, paused] = useVisibilityPause(reduced)

  const move = (event) => {
    const element = ref.current
    if (reduced || !element || event.pointerType === 'touch') return
    const rect = element.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.setProperty('--env-ry', `${x * 16}deg`)
    element.style.setProperty('--env-rx', `${y * -12}deg`)
    element.style.setProperty('--env-mx', `${(x + 0.5) * 100}%`)
    element.style.setProperty('--env-my', `${(y + 0.5) * 100}%`)
  }

  const reset = () => {
    const element = ref.current
    if (!element) return
    element.style.setProperty('--env-ry', '0deg')
    element.style.setProperty('--env-rx', '0deg')
    element.style.setProperty('--env-mx', '50%')
    element.style.setProperty('--env-my', '50%')
  }

  return (
    <span
      ref={ref}
      className={`skill-env skill-env-${key}${paused ? ' is-paused' : ''}${detail ? ' is-detail' : ''}${className ? ` ${className}` : ''}`}
      data-env={key}
      aria-hidden="true"
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <span className="skill-env-inner">
        <Scene />
      </span>
      <span className="skill-env-hud mono">
        <i className="skill-env-live" />
        {detail ? 'LIVE ENVIRONMENT' : '3D TOOLKIT'}
      </span>
    </span>
  )
}
