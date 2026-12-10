const KIND_MAP = {
  vehicle: 'vehicle',
  car: 'vehicle',
  building: 'estate',
  file: 'doc',
  fileText: 'doc',
  scan: 'resume',
  scanSearch: 'resume',
  portal: 'portal',
}

export function normalizeProjectKind(glyph) {
  return KIND_MAP[glyph] || 'vehicle'
}

export default function ProjectScene({ kind = 'vehicle' }) {
  if (kind === 'estate') return <EstateScene />
  if (kind === 'doc') return <DocScene />
  if (kind === 'resume') return <ResumeScene />
  if (kind === 'portal') return <PortalScene />
  return <VehicleScene />
}

function Frame({ label, children, viewBox = '0 0 560 320' }) {
  return (
    <svg className="scene-svg" viewBox={viewBox} role="img" aria-label={label}>
      <rect x="0.5" y="0.5" width="559" height="319" rx="18" fill="#080c1c" stroke="#26305a" />
      <g stroke="#1b2547" strokeWidth="1" opacity="0.55">
        {Array.from({ length: 9 }, (_, index) => (
          <line key={`sv${index}`} x1={28 + index * 63} y1="14" x2={28 + index * 63} y2="306" />
        ))}
        {Array.from({ length: 5 }, (_, index) => (
          <line key={`sh${index}`} x1="14" y1={38 + index * 62} x2="546" y2={38 + index * 62} />
        ))}
      </g>
      {children}
    </svg>
  )
}

/* ---------------------------------------------------------------- vehicle */

function VehicleScene() {
  return (
    <Frame label="Animated roadside assistance scene: a car stops with a breakdown alert, a mechanic inspects it and a nearby service provider receives the request">
      <defs>
        <linearGradient id="pv-road" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#16223f" />
          <stop offset="100%" stopColor="#0a1022" />
        </linearGradient>
        <linearGradient id="pv-body" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffc078" />
          <stop offset="55%" stopColor="#f08a4b" />
          <stop offset="100%" stopColor="#9c4a35" />
        </linearGradient>
        <linearGradient id="pv-glass" x1="0" x2="1">
          <stop offset="0%" stopColor="#8fe6ff" />
          <stop offset="100%" stopColor="#3b6c96" />
        </linearGradient>
      </defs>

      <text x="26" y="34" fill="#ffb27a" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        ROADSIDE / LIVE REQUEST
      </text>
      <text x="430" y="34" fill="#6f7ea8" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
        GPS LOCKED
      </text>

      <path d="M24 212 L536 212 L560 306 L0 306 Z" fill="url(#pv-road)" stroke="#233357" />
      <line x1="0" y1="212" x2="560" y2="212" stroke="#3a4c78" strokeWidth="1.4" />
      <line
        className="pv-road-dash"
        x1="280"
        y1="224"
        x2="280"
        y2="306"
        stroke="#f3d9b0"
        strokeWidth="3"
        strokeDasharray="18 24"
        opacity="0.55"
      />
      <path d="M24 236 L536 236" stroke="#2c3c64" strokeDasharray="4 14" opacity="0.6" />

      <g className="pv-car">
        <ellipse cx="212" cy="268" rx="108" ry="12" fill="#020610" opacity="0.55" />
        <path
          d="M120 244 L132 216 Q138 204 154 204 L250 204 Q266 204 274 216 L292 244 Z"
          fill="url(#pv-body)"
          stroke="#ffd5a6"
          strokeWidth="1.2"
        />
        <path d="M150 220 L162 208 L206 208 L206 220 Z" fill="url(#pv-glass)" opacity="0.9" />
        <path d="M214 208 L246 208 Q256 208 262 220 L214 220 Z" fill="url(#pv-glass)" opacity="0.75" />
        <rect x="118" y="238" width="178" height="24" rx="10" fill="#22182b" stroke="#ffb27a" strokeWidth="1.1" />
        <rect x="128" y="244" width="16" height="7" rx="3" fill="#ffe2bd" />
        <rect x="270" y="244" width="14" height="7" rx="3" fill="#ff7a7a" className="pv-tail" />
        <circle className="pv-wheel" cx="154" cy="266" r="19" fill="#0b1020" stroke="#63749b" strokeWidth="4" />
        <circle className="pv-wheel" cx="260" cy="266" r="19" fill="#0b1020" stroke="#63749b" strokeWidth="4" />
        <circle cx="154" cy="266" r="4" fill="#9fb0d4" />
        <circle cx="260" cy="266" r="4" fill="#9fb0d4" />
        <rect x="196" y="246" width="24" height="9" rx="2" fill="#ffe2bd" opacity="0.85" />
      </g>

      <g className="pv-alert">
        <circle className="pv-alert-ring" cx="208" cy="168" r="14" fill="none" stroke="#ff9a6b" strokeWidth="2" />
        <circle className="pv-alert-ring pv-alert-ring-b" cx="208" cy="168" r="14" fill="none" stroke="#ffd27a" strokeWidth="1.4" />
        <circle cx="208" cy="168" r="13" fill="#2a1420" stroke="#ff9a6b" strokeWidth="1.4" />
        <path d="M208 160 L208 170" stroke="#ffd27a" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="208" cy="175" r="1.5" fill="#ffd27a" />
      </g>

      <g className="pv-mechanic">
        <ellipse cx="382" cy="276" rx="34" ry="7" fill="#020610" opacity="0.5" />
        <circle cx="382" cy="212" r="10" fill="#f0c8a4" />
        <rect x="370" y="222" width="24" height="34" rx="8" fill="#6f5bd0" />
        <path d="M374 232 L356 250" stroke="#f0c8a4" strokeWidth="5" strokeLinecap="round" />
        <path d="M390 232 L404 244" stroke="#f0c8a4" strokeWidth="5" strokeLinecap="round" />
        <path d="M374 256 L368 280" stroke="#2a3350" strokeWidth="7" strokeLinecap="round" />
        <path d="M390 256 L396 280" stroke="#2a3350" strokeWidth="7" strokeLinecap="round" />
        <g className="pv-wrench">
          <path d="M350 242 L332 262" stroke="#9fe8ff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="330" cy="264" r="3.4" fill="none" stroke="#9fe8ff" strokeWidth="2" />
        </g>
        <text x="356" y="298" fill="#8f9ec4" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
          MECHANIC / EN ROUTE
        </text>
      </g>

      <g className="pv-service">
        <rect x="392" y="64" width="138" height="92" rx="12" fill="#101a36" stroke="#4c6a9c" />
        <text x="406" y="84" fill="#8fe6ff" fontSize="7" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
          SERVICE PROVIDER
        </text>
        <line x1="406" y1="92" x2="516" y2="92" stroke="#2a3d68" />
        <circle cx="414" cy="110" r="7" fill="#173a36" stroke="#34d8a0" />
        <path d="M411 110 L413 112.5 L418 107" stroke="#34d8a0" strokeWidth="1.6" fill="none" />
        <text x="428" y="113" fill="#cfe3ff" fontSize="7" fontFamily="JetBrains Mono, monospace">
          REQUEST ASSIGNED
        </text>
        <rect x="406" y="124" width="108" height="4" rx="2" fill="#22304f" />
        <rect className="pv-progress" x="406" y="124" width="108" height="4" rx="2" fill="#7ee8f0" />
        <text x="406" y="144" fill="#7183ab" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          ETA / NEAREST DRIVER
        </text>
      </g>

      <path
        className="pv-signal"
        d="M296 196 C330 174 348 150 392 112"
        fill="none"
        stroke="#7ee8f0"
        strokeWidth="1.4"
        strokeDasharray="5 8"
        opacity="0.85"
      />
      <circle cx="392" cy="112" r="3" fill="#7ee8f0" />
    </Frame>
  )
}

/* ----------------------------------------------------------------- estate */

function EstateScene() {
  return (
    <Frame label="Animated property browsing scene: a building with lit windows, floating listing cards, a location pin and a virtual tour progress bar">
      <defs>
        <linearGradient id="pe-tower" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#33437a" />
          <stop offset="100%" stopColor="#151d3b" />
        </linearGradient>
        <linearGradient id="pe-tower-2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2a3560" />
          <stop offset="100%" stopColor="#10162e" />
        </linearGradient>
        <linearGradient id="pe-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#101a38" />
          <stop offset="100%" stopColor="#080c1c" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="560" height="320" rx="18" fill="url(#pe-sky)" />
      <circle cx="94" cy="70" r="34" fill="#f3d9b0" opacity="0.08" />
      <circle cx="94" cy="70" r="20" fill="#f3d9b0" opacity="0.12" />

      <text x="26" y="34" fill="#8fc7ff" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        PROPERTY BROWSER / LIVE
      </text>
      <text x="430" y="34" fill="#6f7ea8" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        3 LISTINGS
      </text>

      <g className="pe-scan">
        <circle cx="196" cy="196" r="96" fill="none" stroke="#7eb6ff" strokeWidth="1" opacity="0.35" strokeDasharray="5 9" />
        <circle cx="196" cy="196" r="116" fill="none" stroke="#7eb6ff" strokeWidth="0.8" opacity="0.18" />
      </g>

      <path d="M118 306 L118 128 L198 104 L278 128 L278 306 Z" fill="url(#pe-tower)" stroke="#5a6fa8" />
      <path d="M198 104 L198 306" stroke="#6d84bd" strokeWidth="1" opacity="0.55" />
      <path d="M118 128 L278 128" stroke="#6d84bd" strokeWidth="1" opacity="0.45" />
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 4 }, (_, col) => (
          <rect
            className={`pe-window${(row * 4 + col) % 3 === 0 ? ' is-bright' : ''}`}
            key={`w${row}-${col}`}
            x={132 + col * 34}
            y={148 + row * 28}
            width="18"
            height="14"
            rx="2"
            fill="#8fc7ff"
            opacity="0.35"
            style={{ animationDelay: `${((row * 4 + col) % 7) * 0.34}s` }}
          />
        )),
      )}

      <path d="M300 306 L300 170 L358 152 L416 170 L416 306 Z" fill="url(#pe-tower-2)" stroke="#4a5c8e" />
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 3 }, (_, col) => (
          <rect
            className="pe-window"
            key={`w2-${row}-${col}`}
            x={312 + col * 34}
            y={188 + row * 26}
            width="18"
            height="12"
            rx="2"
            fill="#7eb6ff"
            opacity="0.28"
            style={{ animationDelay: `${((row * 3 + col) % 5) * 0.5}s` }}
          />
        )),
      )}

      <g className="pe-pin">
        <path d="M196 128 C196 112 220 112 220 128 C220 142 208 154 208 160 C208 154 196 142 196 128 Z" fill="#f0b87a" stroke="#ffe4bd" strokeWidth="1" />
        <circle cx="208" cy="128" r="5" fill="#241a2e" />
      </g>

      <g className="pe-card pe-card-a">
        <rect x="330" y="58" width="186" height="78" rx="10" fill="#0e1730" stroke="#4f6f9f" />
        <rect x="340" y="68" width="54" height="58" rx="7" fill="#1d3760" />
        <path d="M340 114 L358 96 L372 110 L386 94 L394 104 L394 126 L340 126 Z" fill="#3a5f94" opacity="0.8" />
        <text x="404" y="84" fill="#cfe3ff" fontSize="8" fontFamily="JetBrains Mono, monospace">
          SKYLINE RESIDENCE
        </text>
        <text x="404" y="98" fill="#7f90b8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          2 BHK · BALCONY
        </text>
        <rect x="404" y="108" width="100" height="3" rx="1.5" fill="#243252" />
        <rect x="404" y="116" width="62" height="3" rx="1.5" fill="#243252" />
      </g>

      <g className="pe-card pe-card-b">
        <rect x="352" y="150" width="186" height="78" rx="10" fill="#0e1730" stroke="#5b7fae" />
        <rect x="362" y="160" width="54" height="58" rx="7" fill="#1d3760" />
        <path d="M362 206 L384 180 L402 198 L416 184 L416 218 L362 218 Z" fill="#3a5f94" opacity="0.8" />
        <text x="426" y="176" fill="#cfe3ff" fontSize="8" fontFamily="JetBrains Mono, monospace">
          GARDEN COURT
        </text>
        <text x="426" y="190" fill="#7f90b8" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          3 BHK · PARKING
        </text>
        <rect x="426" y="200" width="96" height="3" rx="1.5" fill="#243252" />
        <rect x="426" y="208" width="54" height="3" rx="1.5" fill="#243252" />
      </g>

      <g className="pe-tour">
        <rect x="330" y="252" width="186" height="46" rx="10" fill="#0b1428" stroke="#344b74" />
        <text x="344" y="270" fill="#8fc7ff" fontSize="6.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
          VIRTUAL TOUR
        </text>
        <rect x="344" y="280" width="158" height="4" rx="2" fill="#22304f" />
        <rect className="pe-tour-bar" x="344" y="280" width="158" height="4" rx="2" fill="#7eb6ff" />
        <circle className="pe-cursor" cx="500" cy="280" r="4" fill="#ffe4bd" />
      </g>
    </Frame>
  )
}

/* -------------------------------------------------------------------- doc */

function DocScene() {
  return (
    <Frame label="Animated document cleaning scene: a messy document is uploaded, scanned, extracted and turned into a clean structured preview">
      <text x="26" y="34" fill="#c4a8ff" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        DOCUCLEAN AI / PIPELINE
      </text>
      <text x="430" y="34" fill="#6f7ea8" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        OCR → CLEAN
      </text>

      <g className="pd-raw">
        <rect x="40" y="66" width="148" height="196" rx="10" fill="#141021" stroke="#5b4a86" />
        <path d="M64 86 L164 86" stroke="#5b4a86" strokeWidth="1" opacity="0.4" />
        {Array.from({ length: 7 }, (_, index) => (
          <path
            className="pd-noise-line"
            key={`noise${index}`}
            d={`M58 ${104 + index * 20} L${index % 3 === 0 ? 112 : 146} ${104 + index * 20} L${134 + (index % 2) * 8} ${110 + index * 20}`}
            fill="none"
            stroke="#8b74bb"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ animationDelay: `${index * 0.16}s` }}
          />
        ))}
        <text x="58" y="246" fill="#776295" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          RAW / NOISY
        </text>
      </g>

      <g className="pd-upload">
        <path d="M206 164 L240 164" stroke="#7ee8f0" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M234 156 L242 164 L234 172" fill="none" stroke="#7ee8f0" strokeWidth="1.5" />
        <circle cx="222" cy="128" r="14" fill="#0d2330" stroke="#7ee8f0" />
        <path d="M222 135 L222 123 M217 127 L222 122 L227 127" fill="none" stroke="#7ee8f0" strokeWidth="1.6" />
      </g>

      <g>
        <rect x="254" y="72" width="118" height="184" rx="10" fill="#0d1226" stroke="#3a4f7a" />
        <rect className="pd-scan-beam" x="262" y="80" width="102" height="8" rx="4" fill="#7ee8f0" opacity="0.24" />
        <line className="pd-scan-line" x1="262" y1="84" x2="364" y2="84" stroke="#7ee8f0" strokeWidth="1.4" />
        {Array.from({ length: 6 }, (_, index) => (
          <rect key={`scan${index}`} x="270" y={104 + index * 20} width={index % 2 ? 74 : 88} height="3" rx="1.5" fill="#40577f" />
        ))}
        <text x="270" y="242" fill="#7c8db4" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          EXTRACTING TEXT
        </text>
      </g>

      <g>
        <path d="M386 160 L410 160" stroke="#c4a8ff" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M404 152 L412 160 L404 168" fill="none" stroke="#c4a8ff" strokeWidth="1.5" />
      </g>

      <g className="pd-clean">
        <rect x="424" y="62" width="112" height="204" rx="10" fill="#121a34" stroke="#7a63b8" />
        <rect x="436" y="78" width="52" height="6" rx="3" fill="#c4a8ff" opacity="0.8" />
        {Array.from({ length: 6 }, (_, index) => (
          <rect
            className="pd-clean-line"
            key={`clean${index}`}
            x="436"
            y={98 + index * 18}
            width={index % 3 === 0 ? 36 : 82}
            height="3"
            rx="1.5"
            fill="#a58ce0"
            style={{ animationDelay: `${0.4 + index * 0.18}s` }}
          />
        ))}
        <g className="pd-check">
          <circle cx="480" cy="228" r="14" fill="#102a26" stroke="#34d8a0" />
          <path d="M473 228 L478 233 L488 222" fill="none" stroke="#34d8a0" strokeWidth="2" strokeLinecap="round" />
        </g>
        <text x="436" y="256" fill="#8f9ec4" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          CLEAN OUTPUT
        </text>
      </g>

      <g className="pd-sparks">
        <circle cx="402" cy="96" r="2" fill="#7ee8f0" />
        <circle cx="414" cy="140" r="1.5" fill="#c4a8ff" />
        <circle cx="398" cy="198" r="2" fill="#f3d9b0" />
        <circle cx="410" cy="232" r="1.5" fill="#7ee8f0" />
      </g>
    </Frame>
  )
}

/* ----------------------------------------------------------------- resume */

function ResumeScene() {
  return (
    <Frame label="Animated resume screening scene: a resume is scanned, skills are extracted and compared with a role description, and qualitative match and gap labels appear">
      <text x="26" y="34" fill="#34d8a0" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        RESUME SCREENER / ANALYSIS
      </text>
      <text x="420" y="34" fill="#6f7ea8" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        NO LIVE FEED
      </text>

      <g>
        <rect x="38" y="64" width="156" height="206" rx="10" fill="#101a30" stroke="#3f6c63" />
        <circle cx="72" cy="92" r="14" fill="#1d3a3a" stroke="#34d8a0" />
        <rect x="94" y="82" width="70" height="5" rx="2.5" fill="#9fe8d0" />
        <rect x="94" y="94" width="48" height="3" rx="1.5" fill="#4c7d78" />
        {Array.from({ length: 7 }, (_, index) => (
          <rect key={`r${index}`} x="54" y={124 + index * 16} width={index % 3 === 0 ? 70 : 122} height="3" rx="1.5" fill="#3f6272" />
        ))}
        <rect className="pr-scan-line" x="38" y="88" width="156" height="2" fill="#34d8a0" opacity="0.85" />
        <text x="54" y="258" fill="#6f9f96" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
          CANDIDATE RESUME
        </text>
      </g>

      <g className="pr-chips">
        {[
          { y: 76, label: 'REACT', tone: '#34d8a0' },
          { y: 106, label: 'SQL', tone: '#7ee8f0' },
          { y: 136, label: 'PYTHON', tone: '#c4a8ff' },
          { y: 166, label: 'UI / UX', tone: '#f3d9b0' },
          { y: 196, label: 'NODE', tone: '#7eb6ff' },
        ].map((chip, index) => (
          <g className="pr-chip" key={chip.label} style={{ animationDelay: `${index * 0.3}s` }}>
            <rect x="244" y={chip.y} width="92" height="22" rx="11" fill="#0e1a2c" stroke={chip.tone} strokeOpacity="0.7" />
            <circle cx="258" cy={chip.y + 11} r="3" fill={chip.tone} />
            <text x="268" y={chip.y + 14.5} fill="#d7e6ff" fontSize="7" fontFamily="JetBrains Mono, monospace">
              {chip.label}
            </text>
          </g>
        ))}
      </g>

      <g className="pr-links" stroke="#3f6c63" strokeDasharray="4 6" fill="none">
        <path d="M194 120 C220 120 226 87 244 87" />
        <path d="M194 150 C220 150 226 117 244 117" />
        <path d="M194 180 C220 180 226 147 244 147" />
        <path d="M194 210 C220 210 226 177 244 177" />
      </g>

      <g>
        <rect x="366" y="64" width="172" height="206" rx="12" fill="#0d1526" stroke="#3f6c63" />
        <text x="382" y="86" fill="#9fe8d0" fontSize="7" fontFamily="JetBrains Mono, monospace" letterSpacing="1.3">
          ROLE FIT / SUMMARY
        </text>
        <line x1="382" y1="94" x2="522" y2="94" stroke="#294a48" />

        <g className="pr-verdict pr-verdict-a">
          <rect x="382" y="106" width="140" height="24" rx="6" fill="#102a26" stroke="#34d8a0" />
          <text x="394" y="122" fill="#9fe8d0" fontSize="7" fontFamily="JetBrains Mono, monospace">
            SKILL MATCH
          </text>
          <circle cx="508" cy="118" r="4" fill="#34d8a0" />
        </g>
        <g className="pr-verdict pr-verdict-b">
          <rect x="382" y="138" width="140" height="24" rx="6" fill="#2a2314" stroke="#f0b87a" />
          <text x="394" y="154" fill="#ffd9ac" fontSize="7" fontFamily="JetBrains Mono, monospace">
            SKILL GAP
          </text>
          <circle cx="508" cy="150" r="4" fill="#f0b87a" />
        </g>
        <g className="pr-verdict pr-verdict-c">
          <rect x="382" y="170" width="140" height="24" rx="6" fill="#1e1832" stroke="#c4a8ff" />
          <text x="394" y="186" fill="#d9ccff" fontSize="7" fontFamily="JetBrains Mono, monospace">
            REVIEW NOTES
          </text>
          <circle cx="508" cy="182" r="4" fill="#c4a8ff" />
        </g>

        <rect x="382" y="210" width="140" height="3" rx="1.5" fill="#22304f" />
        <rect className="pr-meter" x="382" y="210" width="140" height="3" rx="1.5" fill="#34d8a0" />
        <text x="382" y="230" fill="#6f7ea8" fontSize="6.3" fontFamily="JetBrains Mono, monospace">
          QUALITATIVE SIGNALS ONLY
        </text>
        <text x="382" y="244" fill="#6f7ea8" fontSize="6.3" fontFamily="JetBrains Mono, monospace">
          HUMAN REVIEW REMAINS
        </text>
      </g>
    </Frame>
  )
}

/* ----------------------------------------------------------------- portal */

function PortalScene() {
  return (
    <Frame label="Animated JobSim scene: a student enters a professional training dashboard, moves through aptitude, coding, technical and HR rounds, and reaches a final results report">
      <defs>
        <linearGradient id="ps-room" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#081a2e" />
          <stop offset="100%" stopColor="#040a17" />
        </linearGradient>
        <linearGradient id="ps-screen" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0c2440" />
          <stop offset="100%" stopColor="#081426" />
        </linearGradient>
        <linearGradient id="ps-panel" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#0e2744" />
          <stop offset="100%" stopColor="#0a172a" />
        </linearGradient>
        <linearGradient id="ps-beam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#5cd6f5" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#5cd6f5" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ps-light" cx="55%" cy="18%" r="78%">
          <stop offset="0%" stopColor="#5cd6f5" stopOpacity="0.2" />
          <stop offset="58%" stopColor="#5cd6f5" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#5cd6f5" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="560" height="320" rx="18" fill="url(#ps-room)" />
      <rect x="0" y="0" width="560" height="320" rx="18" fill="url(#ps-light)" />
      <path d="M152 42 L534 42 L500 6 L186 6 Z" fill="url(#ps-beam)" opacity="0.5" />

      <g opacity="0.6">
        <path d="M0 232 L560 232 L560 306 L0 306 Z" fill="#061021" />
        <path
          d="M30 232 L106 306 M126 232 L166 306 M232 232 L222 306 M332 232 L326 306 M432 232 L382 306 M530 232 L446 306"
          stroke="#14324f"
          strokeWidth="1"
        />
        <line x1="0" y1="232" x2="560" y2="232" stroke="#1d4a6b" />
      </g>

      <text x="24" y="32" fill="#5cd6f5" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        JOBSIM / PLACEMENT TRAINING
      </text>
      <text x="426" y="32" fill="#6f8fb0" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
        FOUR ROUNDS
      </text>

      <g className="ps-student">
        <ellipse cx="92" cy="290" rx="30" ry="6" fill="#000" opacity="0.42" />
        <path d="M78 168 Q92 160 106 168 L110 214 L74 214 Z" fill="#1d6b8e" stroke="#5cd6f5" strokeWidth="0.8" />
        <path d="M78 168 L66 196" stroke="#e8b58f" strokeWidth="6" strokeLinecap="round" />
        <path d="M106 168 L118 194" stroke="#e8b58f" strokeWidth="6" strokeLinecap="round" />
        <circle cx="92" cy="152" r="13" fill="#e8b58f" />
        <path d="M82 147 Q92 132 103 147 Q94 141 82 147" fill="#1b2a44" />
        <path className="ps-leg-a" d="M82 214 L80 250" stroke="#16344f" strokeWidth="9" strokeLinecap="round" />
        <path className="ps-leg-b" d="M100 214 L104 250" stroke="#16344f" strokeWidth="9" strokeLinecap="round" />
        <rect x="72" y="172" width="12" height="26" rx="5" fill="#123a55" stroke="#2f6d8c" strokeWidth="0.8" />
        <circle cx="92" cy="176" r="2" fill="#5cd6f5" />
        <text x="58" y="274" fill="#7fa6c4" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
          CANDIDATE
        </text>
      </g>

      <g className="ps-camera">
        <ellipse cx="344" cy="292" rx="196" ry="12" fill="#000" opacity="0.48" />

        <g className="ps-glow" opacity="0.24">
          <rect x="144" y="34" width="398" height="260" rx="18" fill="none" stroke="#5cd6f5" strokeWidth="1.4" />
        </g>

        <g className="ps-dash">
          <rect x="152" y="42" width="382" height="244" rx="14" fill="url(#ps-screen)" stroke="#2f6d8c" strokeWidth="1.2" />
          <rect x="152" y="42" width="382" height="30" rx="14" fill="#0d2a45" />
          <rect x="152" y="58" width="382" height="14" fill="#0d2a45" />
          <circle cx="168" cy="57" r="5" fill="#5cd6f5" />
          <text x="180" y="60" fill="#dff7ff" fontSize="7" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
            JOBSIM
          </text>
          <text x="224" y="60" fill="#7fa6c4" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.1">
            TRAINING DASHBOARD
          </text>
          <circle cx="500" cy="57" r="2.6" fill="#34d8a0" />
          <text x="508" y="60" fill="#7fa6c4" fontSize="5.6" fontFamily="JetBrains Mono, monospace">
            4 ROUNDS
          </text>

          {/* Aptitude */}
          <g className="ps-panel ps-panel-a">
            <rect x="166" y="84" width="168" height="82" rx="9" fill="url(#ps-panel)" stroke="#2b5877" />
            <rect className="ps-focus" x="166" y="84" width="168" height="82" rx="9" fill="none" stroke="#5cd6f5" strokeWidth="1.6" opacity="0.16" />
            <text x="176" y="98" fill="#7fd8f2" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              01 / APTITUDE
            </text>
            <rect x="176" y="106" width="142" height="2.4" rx="1.2" fill="#33607d" />
            <rect x="176" y="113" width="104" height="2.4" rx="1.2" fill="#274c66" />
            <rect className="ps-option" x="176" y="122" width="146" height="8" rx="4" fill="#123a55" opacity="0.35" />
            <rect className="ps-option" x="176" y="133" width="146" height="8" rx="4" fill="#123a55" opacity="0.35" style={{ animationDelay: '0.12s' }} />
            <rect className="ps-option" x="176" y="144" width="146" height="8" rx="4" fill="#1b5a70" opacity="0.35" style={{ animationDelay: '0.24s' }} />
            <g className="ps-check">
              <circle cx="316" cy="148" r="4" fill="#102e28" stroke="#34d8a0" strokeWidth="1" />
              <path d="M314 148 L315.8 150 L319 146.5" fill="none" stroke="#34d8a0" strokeWidth="1.1" strokeLinecap="round" />
            </g>
          </g>

          {/* Coding */}
          <g className="ps-panel ps-panel-b">
            <rect x="348" y="84" width="172" height="82" rx="9" fill="url(#ps-panel)" stroke="#2b5877" />
            <rect className="ps-focus" x="348" y="84" width="172" height="82" rx="9" fill="none" stroke="#5cd6f5" strokeWidth="1.6" opacity="0.16" />
            <text x="358" y="98" fill="#7fd8f2" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              02 / CODING
            </text>
            <rect x="358" y="106" width="58" height="2.4" rx="1.2" fill="#33607d" />
            <rect x="358" y="114" width="84" height="2.4" rx="1.2" fill="#33607d" />
            <rect x="358" y="122" width="46" height="2.4" rx="1.2" fill="#33607d" />
            <rect x="358" y="130" width="70" height="2.4" rx="1.2" fill="#33607d" />
            <rect className="ps-code-line" x="358" y="112" width="28" height="2.4" rx="1.2" fill="#7fd8f2" />
            <rect className="ps-code-line" x="358" y="128" width="40" height="2.4" rx="1.2" fill="#f0b87a" style={{ animationDelay: '0.12s' }} />
            <rect className="ps-code-line" x="358" y="136" width="52" height="2.4" rx="1.2" fill="#7fd8f2" style={{ animationDelay: '0.24s' }} />
            <rect className="ps-cursor" x="412" y="135" width="1.6" height="4" fill="#5cd6f5" />
            <rect x="486" y="116" width="24" height="9" rx="4.5" fill="#123a55" stroke="#2f6d8c" />
            <text x="491" y="122.6" fill="#7fd8f2" fontSize="4.4" fontFamily="JetBrains Mono, monospace">
              RUN
            </text>
            <path d="M358 148 L386 148" stroke="#2f6d8c" strokeWidth="1" strokeDasharray="2 2" />
            <text x="392" y="150" fill="#7fa6c4" fontSize="4.8" fontFamily="JetBrains Mono, monospace">
              5 PROBLEMS
            </text>
          </g>

          {/* Technical */}
          <g className="ps-panel ps-panel-c">
            <rect x="166" y="176" width="168" height="82" rx="9" fill="url(#ps-panel)" stroke="#2b5877" />
            <rect className="ps-focus" x="166" y="176" width="168" height="82" rx="9" fill="none" stroke="#5cd6f5" strokeWidth="1.6" opacity="0.16" />
            <text x="176" y="190" fill="#7fd8f2" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              03 / TECHNICAL
            </text>
            <rect x="176" y="198" width="96" height="18" rx="6" fill="#123a55" stroke="#2f6d8c" />
            <rect x="184" y="204" width="76" height="2.4" rx="1.2" fill="#5cd6f5" opacity="0.7" />
            <rect x="184" y="210" width="56" height="2.4" rx="1.2" fill="#5cd6f5" opacity="0.45" />
            <rect x="214" y="220" width="110" height="18" rx="6" fill="#0f3348" stroke="#2f6d8c" />
            <rect x="222" y="226" width="88" height="2.4" rx="1.2" fill="#8fdcf0" opacity="0.65" />
            <rect x="222" y="232" width="64" height="2.4" rx="1.2" fill="#8fdcf0" opacity="0.45" />
            <text x="176" y="250" fill="#7fa6c4" fontSize="4.8" fontFamily="JetBrains Mono, monospace">
              17 WRITTEN QUESTIONS
            </text>
          </g>

          {/* HR / Maya */}
          <g className="ps-panel ps-panel-d">
            <rect x="348" y="176" width="172" height="82" rx="9" fill="url(#ps-panel)" stroke="#2b5877" />
            <rect className="ps-focus" x="348" y="176" width="172" height="82" rx="9" fill="none" stroke="#5cd6f5" strokeWidth="1.6" opacity="0.16" />
            <text x="358" y="190" fill="#7fd8f2" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              04 / HR INTERVIEW
            </text>
            <circle cx="370" cy="214" r="11" fill="#123a55" stroke="#5cd6f5" strokeWidth="0.9" />
            <circle cx="370" cy="211" r="4" fill="#e8b58f" />
            <path d="M363 222 Q370 216 377 222" fill="#1d6b8e" />
            <text x="388" y="209" fill="#dff7ff" fontSize="5.4" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
              MAYA
            </text>
            <circle cx="409" cy="207" r="1.8" fill="#34d8a0" />
            <g fill="#5cd6f5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
                <rect
                  className="ps-wave"
                  key={`wave-${index}`}
                  x={388 + index * 9}
                  y={220 - (index % 4) * 2}
                  width="3"
                  height={10 + (index % 3) * 4}
                  rx="1.5"
                  style={{ animationDelay: `${index * 0.08}s` }}
                />
              ))}
            </g>
            <text x="358" y="250" fill="#7fa6c4" fontSize="4.8" fontFamily="JetBrains Mono, monospace">
              VOICE / TEXT · 15 QUESTIONS
            </text>
          </g>

          <rect x="166" y="266" width="354" height="4" rx="2" fill="#123a55" />
          <rect className="ps-progress" x="166" y="266" width="354" height="4" rx="2" fill="#5cd6f5" />
          <text x="166" y="280" fill="#6f8fb0" fontSize="5" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
            PROGRESS
          </text>
          <text x="486" y="280" fill="#7fd8f2" fontSize="5" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
            READY
          </text>
        </g>

        <g className="ps-results">
          <rect x="198" y="104" width="240" height="148" rx="12" fill="#08182b" stroke="#4fd3f0" strokeWidth="1.2" />
          <rect x="198" y="104" width="240" height="24" rx="12" fill="#0d2a45" />
          <rect x="198" y="116" width="240" height="12" fill="#0d2a45" />
          <text x="214" y="120" fill="#dff7ff" fontSize="6" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
            FINAL PLACEMENT REPORT
          </text>
          <circle cx="244" cy="174" r="30" fill="#07131f" stroke="#163a52" strokeWidth="5" />
          <circle
            className="ps-score"
            cx="244"
            cy="174"
            r="30"
            fill="none"
            stroke="#5cd6f5"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="188.5"
            strokeDashoffset="188.5"
            transform="rotate(-90 244 174)"
          />
          <text x="244" y="179" fill="#dff7ff" fontSize="11" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
            92%
          </text>
          <text x="292" y="152" fill="#7fa6c4" fontSize="5.4" fontFamily="JetBrains Mono, monospace" letterSpacing="1">
            ALL FOUR ROUNDS
          </text>
          <text x="292" y="168" fill="#dff7ff" fontSize="6" fontFamily="JetBrains Mono, monospace">
            APTITUDE ✓
          </text>
          <text x="292" y="182" fill="#dff7ff" fontSize="6" fontFamily="JetBrains Mono, monospace">
            CODING ✓
          </text>
          <text x="292" y="196" fill="#dff7ff" fontSize="6" fontFamily="JetBrains Mono, monospace">
            TECHNICAL ✓
          </text>
          <text x="292" y="210" fill="#dff7ff" fontSize="6" fontFamily="JetBrains Mono, monospace">
            HR INTERVIEW ✓
          </text>
          <rect x="214" y="228" width="92" height="10" rx="5" fill="#0f3348" stroke="#34d8a0" />
          <text x="260" y="235.4" fill="#9fe8d0" fontSize="5.4" fontFamily="JetBrains Mono, monospace" textAnchor="middle" letterSpacing="1">
            PASS · READY
          </text>
          <text x="322" y="236" fill="#7fa6c4" fontSize="4.8" fontFamily="JetBrains Mono, monospace">
            PDF REPORT
          </text>
        </g>
      </g>
    </Frame>
  )
}
