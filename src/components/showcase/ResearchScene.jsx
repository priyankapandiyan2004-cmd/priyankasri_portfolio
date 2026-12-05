/**
 * Unique research visuals. Each scene is decorative and illustrative —
 * none of them claims a validated clinical device or live deployment.
 */

export default function ResearchScene({ kind }) {
  if (kind === 'fire-detection') return <FireScene />
  if (kind === 'healthcare-ai') return <HealthcareScene />
  return <ProsthesisDiagram />
}

/* ------------------------------------------------------------- prosthesis */

export function ProsthesisDiagram() {
  const sensors = [
    { x: 194, y: 139, label: 'PRESSURE', delay: '0s' },
    { x: 246, y: 160, label: 'TEMP', delay: '0.8s' },
    { x: 208, y: 196, label: 'HUMIDITY', delay: '1.6s' },
    { x: 252, y: 219, label: 'USAGE', delay: '2.4s' },
    { x: 196, y: 246, label: 'SYMPTOMS', delay: '3.2s' },
  ]

  return (
    <svg
      className="prosthesis-svg"
      viewBox="0 0 460 360"
      role="img"
      aria-label="Illustration of a lower-limb prosthesis with pressure, temperature, humidity and usage sensors feeding an explainable AI model"
    >
      <defs>
        <linearGradient id="prosthesis-limb" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#3a2b5e" />
          <stop offset="55%" stopColor="#241b3d" />
          <stop offset="100%" stopColor="#161225" />
        </linearGradient>
        <linearGradient id="prosthesis-metal" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#9fb4cc" />
          <stop offset="50%" stopColor="#5d6d81" />
          <stop offset="100%" stopColor="#313b48" />
        </linearGradient>
        <linearGradient id="prosthesis-accent" x1="0" x2="1">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#4cc9ff" />
        </linearGradient>
        <radialGradient id="prosthesis-halo" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="1" y="1" width="458" height="358" rx="18" fill="#0a0914" stroke="#2b2240" />
      <rect x="1" y="1" width="458" height="358" rx="18" fill="url(#prosthesis-halo)" />
      <g stroke="#221b36" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 52} y1="18" x2={20 + i * 52} y2="342" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1="18" y1={24 + i * 50} x2="442" y2={24 + i * 50} />
        ))}
      </g>

      <text x="24" y="34" fill="#7e7398" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        RESIDUAL LIMB / SOCKET
      </text>
      <text x="330" y="34" fill="#7e7398" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        EXPLAINABLE AI
      </text>

      <path
        d="M172 62 C168 96 154 112 160 150 C163 172 176 184 178 210 L178 312 L206 312 L206 214 C210 190 230 178 236 152 C242 120 226 96 224 62 Z"
        fill="url(#prosthesis-limb)"
        stroke="#5b4a86"
        strokeWidth="1.4"
      />
      <path
        d="M160 150 C178 160 222 160 236 152"
        fill="none"
        stroke="#7c6aa8"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <text x="158" y="128" fill="#9c8fc0" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
        SOCKET
      </text>

      <path d="M186 260 L186 332" stroke="url(#prosthesis-metal)" strokeWidth="7" strokeLinecap="round" />
      <path d="M186 332 L212 332" stroke="url(#prosthesis-metal)" strokeWidth="8" strokeLinecap="round" />
      <path d="M186 300 L206 300" stroke="#4a5666" strokeWidth="3" />
      <rect x="181" y="256" width="10" height="10" rx="2" fill="#5d6d81" />

      {sensors.map((sensor, index) => (
        <g key={sensor.label}>
          <circle
            className="sensor-ring"
            cx={sensor.x}
            cy={sensor.y}
            r="11"
            fill="none"
            stroke="url(#prosthesis-accent)"
            strokeWidth="1.2"
            style={{ animationDelay: sensor.delay }}
          />
          <circle className="sensor-node" cx={sensor.x} cy={sensor.y} r="3.4" fill="#7af0ff" style={{ animationDelay: sensor.delay }} />
          <circle cx={sensor.x} cy={sensor.y} r="7" fill="none" stroke="#4cc9ff" strokeOpacity="0.35" />
          <path
            d={`M${sensor.x + 10} ${sensor.y} C ${sensor.x + 46} ${sensor.y}, 292 ${120 + index * 34}, 314 ${140 + index * 28}`}
            fill="none"
            stroke="#7c5db8"
            strokeWidth="1"
            strokeDasharray="3 5"
            opacity="0.75"
          />
          <text
            x={36}
            y={132 + index * 28}
            fill="#8f82ab"
            fontSize="7"
            fontFamily="JetBrains Mono, monospace"
            letterSpacing="0.8"
          >
            {sensor.label}
          </text>
        </g>
      ))}

      <rect x="314" y="102" width="118" height="158" rx="12" fill="#100d1d" stroke="#4c3b74" />
      <rect x="314" y="102" width="118" height="158" rx="12" fill="url(#prosthesis-halo)" />
      <text x="328" y="124" fill="#c9b8ee" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
        SHAP / RISK
      </text>
      <line x1="328" y1="134" x2="418" y2="134" stroke="#3b2f58" />
      {[
        { y: 150, w: 62, label: 'LOW', color: '#34d8a0' },
        { y: 178, w: 82, label: 'MOD', color: '#ffd27a' },
        { y: 206, w: 44, label: 'HIGH', color: '#c084fc' },
      ].map((bar) => (
        <g key={bar.label}>
          <text x="328" y={bar.y + 6} fill="#7e7398" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
            {bar.label}
          </text>
          <rect x="356" y={bar.y} width="62" height="7" rx="3.5" fill="#241d38" />
          <rect
            className="xai-bar"
            x="356"
            y={bar.y}
            width={bar.w}
            height="7"
            rx="3.5"
            fill={bar.color}
            opacity="0.85"
            style={{ animationDelay: `${bar.y / 180}s` }}
          />
        </g>
      ))}
      <text x="328" y="240" fill="#7e7398" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
        WHY THIS PREDICTION?
      </text>
      <circle cx="402" cy="236" r="2.4" fill="#7af0ff">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

/* ------------------------------------------------------------------- fire */

function FireScene() {
  return (
    <svg
      className="research-scene-svg"
      viewBox="0 0 460 360"
      role="img"
      aria-label="Illustration of an IoT fire detection concept: temperature and smoke sensors feed a monitoring dashboard that raises an alert"
    >
      <defs>
        <linearGradient id="rf-panel" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#102b34" />
          <stop offset="100%" stopColor="#0a121f" />
        </linearGradient>
        <radialGradient id="rf-heat" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#5fd4d8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#5fd4d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rf-flame" x1="0" x2="0" y1="1" y2="0">
          <stop offset="0%" stopColor="#f0b87a" />
          <stop offset="60%" stopColor="#ff8a5c" />
          <stop offset="100%" stopColor="#ffd27a" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="458" height="358" rx="18" fill="#08131c" stroke="#24424a" />
      <rect x="1" y="1" width="458" height="358" rx="18" fill="url(#rf-heat)" />
      <g stroke="#18313a" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`rv${i}`} x1={20 + i * 52} y1="18" x2={20 + i * 52} y2="342" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`rh${i}`} x1="18" y1={24 + i * 50} x2="442" y2={24 + i * 50} />
        ))}
      </g>

      <text x="24" y="34" fill="#6f9f9f" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        SENSOR ENVIRONMENT
      </text>
      <text x="316" y="34" fill="#6f9f9f" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        MONITORING DASHBOARD
      </text>

      <rect x="28" y="82" width="196" height="226" rx="14" fill="#0b1a22" stroke="#2f5560" />
      <path d="M54 282 L54 150 L124 120 L194 150 L194 282 Z" fill="#12262e" stroke="#3a6a72" />
      <rect x="74" y="176" width="30" height="26" rx="3" fill="#7ee8f0" opacity="0.2" />
      <rect x="118" y="176" width="30" height="26" rx="3" fill="#7ee8f0" opacity="0.28" />
      <rect x="74" y="218" width="30" height="26" rx="3" fill="#7ee8f0" opacity="0.18" />
      <rect x="118" y="218" width="30" height="26" rx="3" fill="#ffd27a" opacity="0.24" />
      <rect x="96" y="252" width="24" height="30" rx="3" fill="#f0b87a" opacity="0.4" />

      <g className="rf-flame">
        <path d="M164 280 C156 260 172 250 168 236 C182 246 190 260 184 280 Z" fill="url(#rf-flame)" opacity="0.9" />
        <path d="M170 280 C166 268 176 262 174 254 C182 262 186 270 182 280 Z" fill="#ffe4bd" opacity="0.8" />
      </g>

      <g className="rf-smoke">
        <circle cx="156" cy="224" r="5" fill="#7f97a8" />
        <circle cx="166" cy="202" r="7" fill="#6f8798" />
        <circle cx="152" cy="178" r="9" fill="#5f7788" />
        <circle cx="168" cy="150" r="11" fill="#536b7c" />
      </g>

      <g className="rf-sensor rf-sensor-temp">
        <circle cx="64" cy="108" r="16" fill="#102a30" stroke="#7ee8f0" />
        <path d="M64 100 L64 112" stroke="#7ee8f0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="64" cy="116" r="2.4" fill="#7ee8f0" />
        <text x="86" y="112" fill="#9fe8f0" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          TEMP SENSOR
        </text>
      </g>
      <g className="rf-sensor rf-sensor-smoke">
        <circle cx="64" cy="136" r="16" fill="#102a30" stroke="#ffd27a" />
        <path d="M57 142 C60 136 68 138 71 132" fill="none" stroke="#ffd27a" strokeWidth="2" strokeLinecap="round" />
        <text x="86" y="140" fill="#ffe0a8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          SMOKE SENSOR
        </text>
      </g>

      <path
        className="rf-flow"
        d="M194 124 C226 124 236 150 262 154"
        fill="none"
        stroke="#7ee8f0"
        strokeWidth="1.4"
        strokeDasharray="4 7"
      />

      <rect x="262" y="76" width="170" height="234" rx="14" fill="url(#rf-panel)" stroke="#3b6f78" />
      <text x="278" y="100" fill="#9fe8f0" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
        FIRE WATCH
      </text>
      <line x1="278" y1="108" x2="416" y2="108" stroke="#274b52" />

      <g className="rf-alert">
        <rect x="278" y="120" width="138" height="34" rx="8" fill="#2a1414" stroke="#ff8a5c" />
        <circle cx="294" cy="137" r="5" fill="#ff8a5c" />
        <text x="306" y="135" fill="#ffc2a8" fontSize="7" fontFamily="JetBrains Mono, monospace">
          FIRE RISK
        </text>
        <text x="306" y="145" fill="#ffd9c2" fontSize="6.2" fontFamily="JetBrains Mono, monospace">
          ALERT TRIGGERED
        </text>
      </g>

      {[
        { y: 172, label: 'TEMPERATURE', w: 96, color: '#ffd27a' },
        { y: 200, label: 'SMOKE LEVEL', w: 74, color: '#7ee8f0' },
        { y: 228, label: 'SIGNAL', w: 112, color: '#5fd4d8' },
      ].map((bar) => (
        <g key={bar.label}>
          <text x="278" y={bar.y - 6} fill="#7897a0" fontSize="6.2" fontFamily="JetBrains Mono, monospace">
            {bar.label}
          </text>
          <rect x="278" y={bar.y} width="138" height="7" rx="3.5" fill="#173038" />
          <rect className="rf-bar" x="278" y={bar.y} width={bar.w} height="7" rx="3.5" fill={bar.color} opacity="0.85" />
        </g>
      ))}

      <g className="rf-bell">
        <circle cx="402" cy="137" r="11" fill="#2a1414" stroke="#ff8a5c" />
        <path d="M397 140 C397 133 407 133 407 140 L408 143 L396 143 Z" fill="none" stroke="#ffb28f" strokeWidth="1.4" />
        <circle cx="402" cy="146" r="1.6" fill="#ffb28f" />
      </g>

      <text x="278" y="268" fill="#6f8f98" fontSize="6.2" fontFamily="JetBrains Mono, monospace">
        ALERT SENT TO MONITOR
      </text>
      <rect x="278" y="276" width="138" height="3" rx="1.5" fill="#173038" />
      <rect className="rf-meter" x="278" y="276" width="138" height="3" rx="1.5" fill="#ff8a5c" opacity="0.85" />
      <text x="278" y="294" fill="#6f8f98" fontSize="6" fontFamily="JetBrains Mono, monospace">
        CONCEPT / SENSOR-BASED SYSTEM
      </text>
    </svg>
  )
}

/* -------------------------------------------------------------- healthcare */

function HealthcareScene() {
  return (
    <svg
      className="research-scene-svg"
      viewBox="0 0 460 360"
      role="img"
      aria-label="Illustration of AI supporting healthcare: patient data flows into an AI analysis layer that informs a clinician's decision"
    >
      <defs>
        <linearGradient id="rh-bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1c1430" />
          <stop offset="100%" stopColor="#080c1c" />
        </linearGradient>
        <radialGradient id="rh-glow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#e8a7c3" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#e8a7c3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rh-hospital" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3c315f" />
          <stop offset="100%" stopColor="#1b1734" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" width="458" height="358" rx="18" fill="url(#rh-bg)" stroke="#3b3158" />
      <rect x="1" y="1" width="458" height="358" rx="18" fill="url(#rh-glow)" />
      <g stroke="#241d3a" strokeWidth="1">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`hv${i}`} x1={20 + i * 52} y1="18" x2={20 + i * 52} y2="342" />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`hh${i}`} x1="18" y1={24 + i * 50} x2="442" y2={24 + i * 50} />
        ))}
      </g>

      <text x="24" y="34" fill="#a992c4" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        HEALTHCARE / DATA FLOW
      </text>
      <text x="300" y="34" fill="#a992c4" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        HUMAN IN THE LOOP
      </text>

      <g>
        <rect x="30" y="92" width="150" height="210" rx="12" fill="url(#rh-hospital)" stroke="#5d4b86" />
        <path d="M30 122 L105 92 L180 122" fill="none" stroke="#5d4b86" strokeWidth="1.4" />
        <rect x="46" y="140" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.24" />
        <rect x="82" y="140" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.18" />
        <rect x="118" y="140" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.22" />
        <rect x="154" y="140" width="14" height="20" rx="3" fill="#9fd6ff" opacity="0.16" />
        <rect x="46" y="176" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.16" />
        <rect x="82" y="176" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.22" />
        <rect x="118" y="176" width="22" height="20" rx="3" fill="#9fd6ff" opacity="0.16" />
        <rect x="84" y="234" width="42" height="48" rx="4" fill="#281f45" stroke="#6d5a9a" />
        <g className="rh-cross">
          <rect x="98" y="244" width="14" height="28" rx="3" fill="#e8a7c3" />
          <rect x="91" y="251" width="28" height="14" rx="3" fill="#e8a7c3" />
        </g>
        <text x="46" y="304" fill="#9b89bb" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          PATIENT DATA SOURCES
        </text>
      </g>

      <g className="rh-data" stroke="#e8a7c3" strokeWidth="1.2" fill="none" strokeDasharray="3 7" opacity="0.8">
        <path d="M180 146 C214 146 222 160 250 164" />
        <path d="M180 178 C214 178 222 176 250 176" />
        <path d="M180 210 C214 210 222 192 250 188" />
      </g>
      <g className="rh-dots">
        <circle r="3" fill="#ffd9e8">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M180 146 C214 146 222 160 250 164" />
        </circle>
        <circle r="3" fill="#ffd9e8">
          <animateMotion dur="3.2s" begin="0.6s" repeatCount="indefinite" path="M180 178 C214 178 222 176 250 176" />
        </circle>
        <circle r="3" fill="#ffd9e8">
          <animateMotion dur="3s" begin="1.2s" repeatCount="indefinite" path="M180 210 C214 210 222 192 250 188" />
        </circle>
      </g>

      <g className="rh-ai">
        <circle cx="228" cy="176" r="42" fill="#161129" stroke="#8f6fc4" strokeWidth="1.2" />
        <circle cx="228" cy="176" r="52" fill="none" stroke="#8f6fc4" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.5" />
        <text x="228" y="170" fill="#d8c4ff" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="1.2">
          AI ANALYSIS
        </text>
        <text x="228" y="182" fill="#9b89bb" fontSize="6.2" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
          PATTERNS · RISK
        </text>
        <circle cx="228" cy="196" r="2.4" fill="#7ee8f0">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>

      <path
        className="rh-flow"
        d="M270 176 C296 176 306 150 330 146"
        fill="none"
        stroke="#8f6fc4"
        strokeWidth="1.3"
        strokeDasharray="4 7"
      />

      <g>
        <rect x="302" y="92" width="130" height="210" rx="12" fill="#120f24" stroke="#5d4b86" />
        <text x="318" y="116" fill="#d8c4ff" fontSize="7.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
          CLINICIAN
        </text>
        <linearGradient id="rh-avatar" x1="0" x2="1">
          <stop offset="0%" stopColor="#e8a7c3" />
          <stop offset="100%" stopColor="#b59af5" />
        </linearGradient>
        <circle cx="367" cy="158" r="20" fill="url(#rh-avatar)" opacity="0.85" />
        <circle cx="367" cy="152" r="7" fill="#241a38" />
        <path d="M353 172 C356 162 378 162 381 172" fill="#241a38" />
        <text x="318" y="196" fill="#9b89bb" fontSize="6.2" fontFamily="JetBrains Mono, monospace">
          REVIEWS AI SUMMARY
        </text>
        <rect x="318" y="206" width="98" height="3" rx="1.5" fill="#2c2447" />
        <rect x="318" y="216" width="72" height="3" rx="1.5" fill="#2c2447" />
        <rect x="318" y="226" width="86" height="3" rx="1.5" fill="#2c2447" />

        <g className="rh-decision">
          <rect x="318" y="244" width="98" height="34" rx="8" fill="#102a26" stroke="#34d8a0" />
          <text x="330" y="258" fill="#9fe8d0" fontSize="6.4" fontFamily="JetBrains Mono, monospace">
            DECISION STAYS
          </text>
          <text x="330" y="268" fill="#9fe8d0" fontSize="6.4" fontFamily="JetBrains Mono, monospace">
            WITH THE CLINICIAN
          </text>
        </g>
        <text x="318" y="294" fill="#6f6188" fontSize="5.8" fontFamily="JetBrains Mono, monospace">
          AI SUPPORTS — NOT REPLACES
        </text>
      </g>
    </svg>
  )
}
