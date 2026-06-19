import React from "react";

/**
 * VinLifeSkill mascot — a more naturalistic sprout that still talks/interacts.
 * Two side leaves + one tall central leaf with a small face, sitting on a soil mound.
 *
 * Animation hooks (defined in App.css):
 *   .sprout-body   — gentle idle breathing
 *   .sprout-wave   — right leaf waving
 *   .sprout-eye    — eyes blinking (applied per-eye)
 *   .sprout-dew    — top dew-drop glow pulse
 */
export function RobotMascot({ className = "" }) {
  return (
    <span className={`inline-block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 160" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="sm-stem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="100%" stopColor="#65a30d" />
          </linearGradient>
          <linearGradient id="sm-leaf-main" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#bbf7d0" />
            <stop offset="35%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>
          <linearGradient id="sm-leaf-side-l" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <linearGradient id="sm-leaf-side-r" x1="1" y1="0" x2="0" y2="0.6">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
          <radialGradient id="sm-soil" cx="50%" cy="20%" r="85%">
            <stop offset="0%" stopColor="#78716c" />
            <stop offset="55%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </radialGradient>
          <radialGradient id="sm-dew" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="60%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#0f5132" />
          </radialGradient>
          <filter id="sm-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
        </defs>

        {/* ground cast shadow */}
        <ellipse cx="60" cy="156" rx="46" ry="4" fill="#0f172a" opacity="0.18" filter="url(#sm-shadow)" />

        {/* soil mound */}
        <path
          d="M8 138 Q60 118 112 138 Q108 156 60 156 Q12 156 8 138 Z"
          fill="url(#sm-soil)"
        />
        {/* soil chunks for texture */}
        <ellipse cx="24" cy="138" rx="5" ry="3" fill="#1c1917" opacity="0.7" />
        <ellipse cx="36" cy="133" rx="3.5" ry="2" fill="#44403c" opacity="0.7" />
        <ellipse cx="82" cy="136" rx="4" ry="2.4" fill="#1c1917" opacity="0.7" />
        <ellipse cx="96" cy="139" rx="4" ry="2.4" fill="#44403c" opacity="0.7" />
        <ellipse cx="50" cy="142" rx="3.5" ry="2" fill="#1c1917" opacity="0.6" />
        <ellipse cx="72" cy="143" rx="3" ry="1.8" fill="#1c1917" opacity="0.6" />
        <circle cx="46" cy="135" r="1.2" fill="#78716c" opacity="0.6" />
        <circle cx="64" cy="132" r="1" fill="#78716c" opacity="0.6" />
        <circle cx="86" cy="133" r="1.2" fill="#78716c" opacity="0.5" />
        {/* top soil highlight */}
        <path
          d="M22 130 Q60 122 98 130"
          stroke="#a8a29e"
          strokeWidth="0.7"
          fill="none"
          opacity="0.35"
        />

        {/* full mascot group — gentle idle breathing */}
        <g className="sprout-body" style={{ transformOrigin: "60px 138px" }}>
          {/* main stem */}
          <path
            d="M60 138 Q57 110 60 82"
            stroke="url(#sm-stem)"
            strokeWidth="3.6"
            fill="none"
            strokeLinecap="round"
          />
          {/* stem highlight */}
          <path
            d="M60 134 Q58 110 60 86"
            stroke="#ecfccb"
            strokeWidth="1.3"
            fill="none"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* LEFT side leaf — pointed, angled outward */}
          <g>
            <path
              d="M60 82
                 C 50 78, 36 70, 22 56
                 C 18 50, 22 44, 30 46
                 C 44 52, 56 70, 60 82 Z"
              fill="url(#sm-leaf-side-l)"
              stroke="#14532d"
              strokeWidth="0.6"
            />
            {/* mid vein */}
            <path
              d="M28 50 Q44 62 58 80"
              stroke="#14532d"
              strokeWidth="0.7"
              fill="none"
              opacity="0.5"
            />
            {/* tiny side veins */}
            <path d="M36 56 L31 60" stroke="#14532d" strokeWidth="0.5" opacity="0.45" />
            <path d="M44 64 L38 70" stroke="#14532d" strokeWidth="0.5" opacity="0.45" />
            {/* leaf highlight */}
            <path d="M30 50 Q40 56 50 70" stroke="#ffffff" strokeWidth="1.2" fill="none" opacity="0.32" strokeLinecap="round" />
          </g>

          {/* RIGHT side leaf — pointed, angled outward + waving */}
          <g className="sprout-wave" style={{ transformOrigin: "60px 82px" }}>
            <path
              d="M60 82
                 C 70 78, 84 70, 98 56
                 C 102 50, 98 44, 90 46
                 C 76 52, 64 70, 60 82 Z"
              fill="url(#sm-leaf-side-r)"
              stroke="#14532d"
              strokeWidth="0.6"
            />
            <path
              d="M92 50 Q76 62 62 80"
              stroke="#14532d"
              strokeWidth="0.7"
              fill="none"
              opacity="0.5"
            />
            <path d="M84 56 L89 60" stroke="#14532d" strokeWidth="0.5" opacity="0.45" />
            <path d="M76 64 L82 70" stroke="#14532d" strokeWidth="0.5" opacity="0.45" />
            <path d="M90 50 Q80 56 70 70" stroke="#ffffff" strokeWidth="1.2" fill="none" opacity="0.32" strokeLinecap="round" />
          </g>

          {/* CENTRAL tall leaf — main "head" with subtle face */}
          <path
            d="M60 18
               C 32 32, 36 76, 60 84
               C 84 76, 88 32, 60 18 Z"
            fill="url(#sm-leaf-main)"
            stroke="#14532d"
            strokeWidth="0.8"
          />
          {/* central vein */}
          <path
            d="M60 22 L60 82"
            stroke="#14532d"
            strokeWidth="0.9"
            fill="none"
            opacity="0.55"
            strokeLinecap="round"
          />
          {/* secondary veins (left + right pairs) */}
          <path d="M60 32 Q50 34 44 40" stroke="#14532d" strokeWidth="0.55" fill="none" opacity="0.42" />
          <path d="M60 32 Q70 34 76 40" stroke="#14532d" strokeWidth="0.55" fill="none" opacity="0.42" />
          <path d="M60 44 Q48 47 40 56" stroke="#14532d" strokeWidth="0.55" fill="none" opacity="0.42" />
          <path d="M60 44 Q72 47 80 56" stroke="#14532d" strokeWidth="0.55" fill="none" opacity="0.42" />
          <path d="M60 58 Q49 61 42 70" stroke="#14532d" strokeWidth="0.5" fill="none" opacity="0.35" />
          <path d="M60 58 Q71 61 78 70" stroke="#14532d" strokeWidth="0.5" fill="none" opacity="0.35" />
          {/* highlight */}
          <path
            d="M50 28 Q56 30 58 42"
            stroke="#ffffff"
            strokeWidth="2"
            fill="none"
            opacity="0.42"
            strokeLinecap="round"
          />

          {/* FACE — small & subtle on the central leaf */}
          <circle cx="49" cy="60" r="2.4" fill="#fda4af" opacity="0.55" />
          <circle cx="71" cy="60" r="2.4" fill="#fda4af" opacity="0.55" />

          <g className="sprout-eye" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <ellipse cx="53" cy="54" rx="2.3" ry="3.1" fill="#0f172a" />
            <circle cx="53.7" cy="52.8" r="0.9" fill="#ffffff" />
          </g>
          <g className="sprout-eye" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <ellipse cx="67" cy="54" rx="2.3" ry="3.1" fill="#0f172a" />
            <circle cx="67.7" cy="52.8" r="0.9" fill="#ffffff" />
          </g>

          {/* smile */}
          <path
            d="M55 64 Q60 70 65 64"
            stroke="#0f172a"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M58 67 Q60 68.5 62 67"
            stroke="#0f172a"
            strokeWidth="0.9"
            fill="none"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>

        {/* dewdrop on the very tip with pulsing aura */}
        <circle
          cx="60"
          cy="14"
          r="5.2"
          fill="url(#sm-dew)"
          className="sprout-dew"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          opacity="0.7"
        />
        <circle cx="60" cy="14" r="3" fill="url(#sm-dew)" />
        <ellipse cx="58.8" cy="12.8" rx="0.9" ry="1.3" fill="#ffffff" opacity="0.85" />
      </svg>
    </span>
  );
}

export default RobotMascot;
