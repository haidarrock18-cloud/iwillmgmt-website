import type { BrandId } from '../lib/brands'

/** Fixed, CSS/SVG-only background scenes for the brand theme buttons. */

function GraffitiWall() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="gw-brick" width="120" height="56" patternUnits="userSpaceOnUse">
          <rect width="120" height="56" fill="#1b1114" />
          <path d="M0 0h120M0 28h120M60 0v28M0 28v28M120 28v28" stroke="rgba(0,0,0,0.5)" strokeWidth="2" fill="none" />
        </pattern>
        <radialGradient id="gw-orange" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E4572E" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#E4572E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gw-yellow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2E863" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F2E863" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gw-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38E1D4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#38E1D4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gw-violet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7B61FF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#7B61FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gw-shade" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#0a0a0b" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0a0a0b" stopOpacity="0.68" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#gw-brick)" />
      <circle cx="220" cy="200" r="330" fill="url(#gw-orange)" />
      <circle cx="1250" cy="190" r="310" fill="url(#gw-violet)" />
      <circle cx="1130" cy="760" r="360" fill="url(#gw-cyan)" />
      <circle cx="270" cy="760" r="320" fill="url(#gw-yellow)" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
        <path d="M70 690 C 200 560, 330 760, 520 640 S 780 520, 900 600" stroke="#F2E863" strokeWidth="18" />
        <path d="M1120 330 C 1240 210, 1360 380, 1270 500 S 1100 600, 1020 520" stroke="#E4572E" strokeWidth="16" />
        <path d="M980 700 L 1120 620 L 1090 760 Z" stroke="#38E1D4" strokeWidth="10" />
        <path d="M420 170 l 24 74 78 6 -60 48 20 76 -62 -42 -62 42 20 -76 -60 -48 78 -6z" stroke="#7B61FF" strokeWidth="9" />
        <path d="M210 360 C 320 300, 520 300, 660 340" stroke="#E4572E" strokeWidth="12" strokeDasharray="2 26" />
      </g>
      <g fill="#E4572E" opacity="0.7">
        <rect x="150" y="690" width="8" height="62" rx="4" />
        <rect x="178" y="700" width="6" height="40" rx="3" />
        <rect x="1250" y="430" width="8" height="70" rx="4" />
      </g>
      <g fill="#F2E863" opacity="0.6">
        <rect x="890" y="604" width="7" height="54" rx="3.5" />
        <rect x="520" y="640" width="6" height="46" rx="3" />
      </g>
      <g fill="#F2E863" opacity="0.55">
        <circle cx="760" cy="210" r="7" />
        <circle cx="800" cy="238" r="4" />
        <circle cx="734" cy="246" r="3" />
        <circle cx="1180" cy="640" r="6" />
        <circle cx="1214" cy="668" r="3" />
      </g>
      <g fill="#38E1D4" opacity="0.5">
        <circle cx="330" cy="520" r="6" />
        <circle cx="300" cy="560" r="3" />
      </g>
      <rect width="1440" height="900" fill="url(#gw-shade)" />
    </svg>
  )
}

const FLOOR_LINES = [-1100, -820, -560, -320, -100, 100, 320, 560, 820, 1100]

function NeonRoom() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="ne-violet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7B61FF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7B61FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ne-cyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38E1D4" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#38E1D4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ne-pink" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF4FA3" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FF4FA3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ne-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0730" stopOpacity="0" />
          <stop offset="100%" stopColor="#1a0f4a" stopOpacity="0.85" />
        </linearGradient>
        <radialGradient id="ne-shade" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#04020e" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#04020e" stopOpacity="0.74" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="#07051a" />
      <circle cx="1120" cy="180" r="520" fill="url(#ne-violet)" />
      <circle cx="220" cy="780" r="560" fill="url(#ne-cyan)" />
      <ellipse cx="700" cy="250" rx="640" ry="270" fill="url(#ne-pink)" />
      <rect y="620" width="1440" height="280" fill="url(#ne-floor)" />
      <line x1="0" y1="620" x2="1440" y2="620" stroke="#38E1D4" strokeOpacity="0.6" strokeWidth="2" />
      <g stroke="#7B61FF" strokeOpacity="0.5" strokeWidth="1.5" fill="none">
        {FLOOR_LINES.map((dx) => (
          <line key={dx} x1="720" y1="620" x2={720 + dx} y2="900" />
        ))}
        <line x1="0" y1="652" x2="1440" y2="652" strokeOpacity="0.3" />
        <line x1="0" y1="692" x2="1440" y2="692" strokeOpacity="0.3" />
        <line x1="0" y1="742" x2="1440" y2="742" strokeOpacity="0.3" />
        <line x1="0" y1="804" x2="1440" y2="804" strokeOpacity="0.3" />
        <line x1="0" y1="880" x2="1440" y2="880" strokeOpacity="0.3" />
      </g>
      <g className="neon-rings" fill="none">
        <circle cx="720" cy="250" r="150" stroke="#38E1D4" strokeWidth="2.5" strokeOpacity="0.65" />
        <circle cx="720" cy="250" r="176" stroke="#7B61FF" strokeWidth="1.5" strokeOpacity="0.55" />
        <circle cx="720" cy="250" r="230" stroke="#FF4FA3" strokeWidth="1" strokeOpacity="0.3" />
      </g>
      <rect width="1440" height="900" fill="url(#ne-shade)" />
    </svg>
  )
}

function ResonanceField() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="rs-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0803" />
          <stop offset="100%" stopColor="#140e05" />
        </linearGradient>
        <radialGradient id="rs-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C9A227" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#C9A227" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rs-shade" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#090602" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#090602" stopOpacity="0.62" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#rs-bg)" />
      <ellipse cx="720" cy="820" rx="760" ry="460" fill="url(#rs-warm)" />
      <g className="res-rings" fill="none" stroke="#E8C458">
        <ellipse cx="720" cy="650" rx="560" ry="150" strokeOpacity="0.1" />
        <ellipse cx="720" cy="650" rx="420" ry="112" strokeOpacity="0.16" />
        <ellipse cx="720" cy="650" rx="290" ry="78" strokeOpacity="0.24" />
        <ellipse cx="720" cy="650" rx="170" ry="46" strokeOpacity="0.34" />
      </g>
      <g fill="#E8C458" opacity="0.45">
        <circle cx="240" cy="260" r="2.5" />
        <circle cx="520" cy="180" r="2" />
        <circle cx="900" cy="220" r="2.5" />
        <circle cx="1240" cy="320" r="2" />
        <circle cx="1080" cy="470" r="1.6" />
        <circle cx="420" cy="440" r="1.6" />
      </g>
      <rect width="1440" height="900" fill="url(#rs-shade)" />
    </svg>
  )
}

export default function ThemeLayer({ theme }: { theme: BrandId | null }) {
  return (
    <div aria-hidden="true" className="theme-layer">
      <div className={`theme-scene theme-graffiti${theme === 'graffitiart' ? ' is-on' : ''}`}>
        <GraffitiWall />
      </div>
      <div className={`theme-scene theme-neon${theme === 'gloweventslb' ? ' is-on' : ''}`}>
        <NeonRoom />
      </div>
      <div className={`theme-scene theme-handpan${theme === 'iwillhandpan' ? ' is-on' : ''}`}>
        <ResonanceField />
      </div>
    </div>
  )
}
