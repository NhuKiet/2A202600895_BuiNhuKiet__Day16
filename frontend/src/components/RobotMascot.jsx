import React from "react";

/**
 * VinLifeSkill robot mascot — provided by product. Do not change colors / shape.
 * Includes the leaf "V" logo inside the chest panel.
 */
export function RobotMascot({ className = "" }) {
  return (
    <span className={`inline-block ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 150" className="h-full w-full overflow-visible">
        <ellipse cx="60" cy="142" rx="26" ry="5" fill="#1e3a8a" opacity="0.12" />
        <line x1="60" y1="24" x2="60" y2="13" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="9" r="5" fill="#22c55e" />
        <circle cx="60" cy="9" r="5" fill="#22c55e" className="robot-ping" />
        <rect x="46" y="116" width="11" height="18" rx="5" fill="#1d4ed8" />
        <rect x="63" y="116" width="11" height="18" rx="5" fill="#1d4ed8" />
        <rect x="42" y="130" width="17" height="7" rx="3.5" fill="#1e3a8a" />
        <rect x="61" y="130" width="17" height="7" rx="3.5" fill="#1e3a8a" />
        <rect x="24" y="80" width="12" height="30" rx="6" fill="#1d4ed8" />
        <circle cx="30" cy="112" r="7" fill="#3b82f6" />
        <rect x="36" y="74" width="48" height="44" rx="16" fill="#2563eb" />
        <rect x="44" y="84" width="32" height="20" rx="8" fill="#1e40af" />
        <defs>
          <linearGradient id="robotLogoBg" x1="43" y1="76" x2="77" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#60a5fa" />
            <stop offset="0.52" stopColor="#2563eb" />
            <stop offset="1" stopColor="#10b981" />
          </linearGradient>
          <radialGradient id="robotLogoShine" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(55 84) rotate(52) scale(25)">
            <stop stopColor="#ffffff" stopOpacity="0.42" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g>
          <rect x="43" y="78" width="34" height="30" rx="9" fill="url(#robotLogoBg)" />
          <rect x="43" y="78" width="34" height="30" rx="9" fill="url(#robotLogoShine)" />
          <path d="M60 104 L60 97" stroke="#ffffff" strokeWidth="2.9" strokeLinecap="round" />
          <path d="M60 99 C55.8 94.6 51.8 88.7 48 84.5 C50.2 91.5 54 96.6 60 99 Z" fill="#ffffff" />
          <path d="M60 99 C64.2 94.6 68.2 88.7 72 84.5 C69.8 91.5 66 96.6 60 99 Z" fill="#ffffff" fillOpacity="0.9" />
        </g>
        <rect x="32" y="26" width="56" height="46" rx="18" fill="#ffffff" stroke="#bfdbfe" strokeWidth="3" />
        <rect x="28" y="42" width="7" height="14" rx="3.5" fill="#93c5fd" />
        <rect x="85" y="42" width="7" height="14" rx="3.5" fill="#93c5fd" />
        <rect x="40" y="34" width="40" height="26" rx="13" fill="#1e3a8a" />
        <circle cx="52" cy="47" r="4.5" fill="#38bdf8" />
        <circle cx="68" cy="47" r="4.5" fill="#38bdf8" />
        <path d="M53 54 Q60 59 67 54" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <g className="robot-wave">
          <rect x="83" y="46" width="12" height="38" rx="6" fill="#1d4ed8" />
          <circle cx="89" cy="44" r="9" fill="#3b82f6" />
          <circle cx="89" cy="44" r="9" fill="none" stroke="#1d4ed8" strokeWidth="2" />
        </g>
      </svg>
    </span>
  );
}

export default RobotMascot;
