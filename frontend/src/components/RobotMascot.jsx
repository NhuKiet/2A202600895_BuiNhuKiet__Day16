import React from "react";

/**
 * VinLifeSkill mascot — a friendly talking sprout in a blue pot.
 * Kept under the original component name so all existing imports keep working.
 *
 * Animations (defined in App.css):
 *   .sprout-body   → gentle breathing/idle sway
 *   .sprout-wave   → right leaf waving (replaces previous robot-wave)
 *   .sprout-blink  → eyes blinking
 *   .sprout-dew    → glowing dewdrop pulse (replaces robot-ping)
 */
export function RobotMascot({ className = "" }) {
  return (
    <span className={`inline-block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 160" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="sprout-pot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="sprout-leaf-back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="sprout-leaf-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="55%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <radialGradient id="sprout-dew" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="60%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#0f5132" />
          </radialGradient>
        </defs>

        {/* ground shadow */}
        <ellipse cx="60" cy="154" rx="30" ry="4" fill="#1e3a8a" opacity="0.12" />

        {/* idle bobbing group: head + leaves */}
        <g className="sprout-body" style={{ transformOrigin: "60px 112px" }}>
          {/* stem (emerges from the soil up into the leaf base) */}
          <path
            d="M60 114 Q58 100 60 78"
            stroke="#15803d"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* stem highlight */}
          <path
            d="M60 110 Q59 98 60 82"
            stroke="#bbf7d0"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* back-left leaf (ear) */}
          <g style={{ transformOrigin: "44px 72px" }}>
            <ellipse
              cx="44"
              cy="58"
              rx="13"
              ry="22"
              transform="rotate(-28 44 58)"
              fill="url(#sprout-leaf-back)"
            />
            <path
              d="M50 46 Q44 60 39 70"
              stroke="#166534"
              strokeWidth="1.1"
              fill="none"
              opacity="0.5"
            />
          </g>

          {/* back-right leaf (waving hand) */}
          <g className="sprout-wave" style={{ transformOrigin: "76px 74px" }}>
            <ellipse
              cx="76"
              cy="58"
              rx="13"
              ry="22"
              transform="rotate(28 76 58)"
              fill="url(#sprout-leaf-back)"
            />
            <path
              d="M70 46 Q76 60 81 70"
              stroke="#166534"
              strokeWidth="1.1"
              fill="none"
              opacity="0.5"
            />
          </g>

          {/* face leaf — heart-shaped body, tapered into the pot */}
          <path
            d="M60 114
               C 24 108, 20 56, 44 44
               C 53 40, 58 50, 60 60
               C 62 50, 67 40, 76 44
               C 100 56, 96 108, 60 114 Z"
            fill="url(#sprout-leaf-front)"
            stroke="#15803d"
            strokeWidth="1.2"
          />

          {/* subtle leaf shine */}
          <path
            d="M40 56 Q52 50 58 64"
            stroke="#ffffff"
            strokeWidth="2"
            fill="none"
            opacity="0.35"
            strokeLinecap="round"
          />

          {/* central vein */}
          <path
            d="M60 60 L60 108"
            stroke="#166534"
            strokeWidth="1"
            fill="none"
            opacity="0.4"
            strokeLinecap="round"
          />

          {/* cheeks */}
          <circle cx="44" cy="80" r="3.2" fill="#fca5a5" opacity="0.8" />
          <circle cx="76" cy="80" r="3.2" fill="#fca5a5" opacity="0.8" />

          {/* eyes — blink per-eye so each closes around its own center */}
          <g
            className="sprout-eye"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <ellipse cx="51" cy="70" rx="3.6" ry="4.8" fill="#172554" />
            <circle cx="52.4" cy="68.2" r="1.3" fill="#ffffff" />
          </g>
          <g
            className="sprout-eye"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <ellipse cx="69" cy="70" rx="3.6" ry="4.8" fill="#172554" />
            <circle cx="70.4" cy="68.2" r="1.3" fill="#ffffff" />
          </g>

          {/* smile */}
          <path
            d="M52 82 Q60 90 68 82"
            stroke="#172554"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M57 86 Q60 88 63 86"
            stroke="#172554"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>

        {/* dewdrop on top with pulsing glow */}
        <g>
          <circle
            cx="60"
            cy="22"
            r="7"
            fill="url(#sprout-dew)"
            className="sprout-dew"
            style={{ transformOrigin: "60px 22px" }}
          />
          <circle cx="60" cy="22" r="5" fill="url(#sprout-dew)" />
          <ellipse cx="58" cy="20" rx="1.6" ry="2.2" fill="#ffffff" opacity="0.75" />
        </g>

        {/* pot rim — slightly raised so the leaf taper meets it */}
        <rect x="32" y="110" width="56" height="11" rx="3" fill="#2563eb" />
        <rect x="34" y="112" width="52" height="3" rx="1.5" fill="#60a5fa" opacity="0.55" />

        {/* pot body */}
        <path
          d="M38 121 L82 121 L78 150 L42 150 Z"
          fill="url(#sprout-pot)"
        />
        {/* pot highlight */}
        <rect x="46" y="125" width="5" height="20" rx="2.5" fill="#ffffff" opacity="0.18" />
        {/* soil line tucked under the rim */}
        <ellipse cx="60" cy="116" rx="22" ry="2.4" fill="#1f2937" opacity="0.55" />
      </svg>
    </span>
  );
}

export default RobotMascot;
