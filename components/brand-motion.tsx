// Decorative, CSS-driven motion: no loading dependency or client-side timer.
export function BrandEntrance() {
  return (
    <div className="fwm-entrance" aria-hidden="true">
      <div className="fwm-entrance-mark">
        <svg viewBox="0 0 360 220" fill="none" className="fwm-entrance-outline">
          <path
            pathLength="1"
            d="M20 76V20H106 M254 20H340V76 M340 144V200H254 M106 200H20V144"
          />
        </svg>
        {/* <img src="/images/fwm-logo-light.png" alt="" fetchPriority="high" width={333} height={131} /> */}
        <img
          src="/images/fwm-logo.png"
          alt=""
          fetchPriority="high"
          width={333}
          height={131}
        />
        <span className="fwm-entrance-line" />
      </div>
    </div>
  );
}

// Original editorial vector: a campaign signal expands from a central brand idea.
export function HeroVectorArt() {
  return (
    <div className="fwm-hero-vector" aria-hidden="true">
      <svg viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fwm-signal-face" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#e2ff9c" />
            <stop offset="1" stopColor="#83be30" />
          </linearGradient>
          <pattern
            id="fwm-signal-dots"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#a3e635" opacity=".21" />
          </pattern>
        </defs>
        <g className="fwm-art-grid">
          <circle cx="280" cy="280" r="229" fill="url(#fwm-signal-dots)" />
          <circle
            cx="280"
            cy="280"
            r="230"
            stroke="#60834d"
            strokeDasharray="2 9"
          />
          <path
            d="M280 26V534M26 280H534"
            stroke="#668253"
            strokeOpacity=".32"
            strokeDasharray="3 8"
          />
        </g>
        <g
          className="fwm-art-connectors"
          stroke="#a3e635"
          strokeOpacity=".65"
          strokeWidth="1.4"
        >
          <path pathLength="1" d="M192 215L116 139H64" />
          <path pathLength="1" d="M351 207L424 134H494" />
          <path pathLength="1" d="M350 347L428 425H500" />
          <path pathLength="1" d="M206 350L131 425H58" />
        </g>
        <g className="fwm-art-core">
          <path
            d="M280 130L425 272L280 418L135 272Z"
            fill="#203b25"
            stroke="#527940"
          />
          <path
            d="M280 150L405 275L280 400L155 275Z"
            fill="#132a1b"
            stroke="#a3e635"
            strokeOpacity=".48"
          />
          <path
            d="M280 185L370 275L280 365L190 275Z"
            fill="url(#fwm-signal-face)"
          />
          <path
            d="M225 275L260 310L335 235"
            stroke="#17351e"
            strokeWidth="13"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M208 201h-24v24M352 201h24v24M376 325v24h-24M184 325v24h24"
            stroke="#d4ff8d"
            strokeWidth="2"
          />
          <text
            x="280"
            y="389"
            fill="#d8edc9"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="4"
          >
            ONE FOCUS
          </text>
        </g>
        <g
          className="fwm-art-tile"
          style={{ animationDelay: "calc(var(--fwm-reveal-start) + .66s)" }}
        >
          <rect
            x="38"
            y="62"
            width="137"
            height="112"
            rx="12"
            fill="#1a3422"
            stroke="#71934e"
          />
          <circle cx="104" cy="105" r="23" stroke="#c9f780" strokeWidth="2" />
          <circle cx="104" cy="105" r="13" stroke="#c9f780" strokeWidth="2" />
          <circle cx="104" cy="105" r="4" fill="#c9f780" />
          <path d="M104 105l26-26" stroke="#c9f780" strokeWidth="2" />
          <text
            x="106"
            y="151"
            textAnchor="middle"
            fill="#e6f4dd"
            fontSize="11"
            letterSpacing="2"
          >
            STRATEGY
          </text>
        </g>
        <g
          className="fwm-art-tile"
          style={{ animationDelay: "calc(var(--fwm-reveal-start) + .82s)" }}
        >
          <rect
            x="386"
            y="62"
            width="137"
            height="112"
            rx="12"
            fill="#1a3422"
            stroke="#71934e"
          />
          <path d="M430 124l19-39 20 39-20-10z" fill="#c9f780" />
          <circle cx="475" cy="88" r="9" stroke="#c9f780" strokeWidth="2" />
          <text
            x="454"
            y="151"
            textAnchor="middle"
            fill="#e6f4dd"
            fontSize="11"
            letterSpacing="2"
          >
            CREATIVE
          </text>
        </g>
        <g
          className="fwm-art-tile"
          style={{ animationDelay: "calc(var(--fwm-reveal-start) + .98s)" }}
        >
          <rect
            x="38"
            y="386"
            width="137"
            height="112"
            rx="12"
            fill="#1a3422"
            stroke="#71934e"
          />
          <rect
            x="77"
            y="407"
            width="58"
            height="40"
            rx="4"
            stroke="#c9f780"
            strokeWidth="2"
          />
          <path
            d="M98 418l-10 9 10 9m16-18 10 9-10 9"
            stroke="#c9f780"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="106"
            y="476"
            textAnchor="middle"
            fill="#e6f4dd"
            fontSize="11"
            letterSpacing="2"
          >
            TECHNOLOGY
          </text>
        </g>
        <g
          className="fwm-art-tile"
          style={{ animationDelay: "calc(var(--fwm-reveal-start) + 1.14s)" }}
        >
          <rect
            x="386"
            y="386"
            width="137"
            height="112"
            rx="12"
            fill="#1a3422"
            stroke="#71934e"
          />
          <path
            d="M420 448v-18h13v18m8 0v-28h13v28m8 0v-40h13v40"
            fill="#c9f780"
          />
          <path
            d="M419 419l25-15 29-10m-10 0h10v10"
            stroke="#e9ffd1"
            strokeWidth="2"
          />
          <text
            x="454"
            y="476"
            textAnchor="middle"
            fill="#e6f4dd"
            fontSize="11"
            letterSpacing="2"
          >
            MARKETING
          </text>
        </g>
        <g className="fwm-art-spark" fill="#dfff9c">
          <circle cx="280" cy="50" r="4" />
          <circle cx="510" cy="280" r="4" />
          <circle cx="280" cy="510" r="4" />
          <circle cx="50" cy="280" r="4" />
        </g>
      </svg>
    </div>
  );
}
