import React from "react";

/**
 * Friendly robot mascot used across VinLifeSkill (login + student dashboard hero).
 * Inline SVG so it scales cleanly and inherits surrounding colors.
 */
export const RobotMascot = ({ className = "", title = "VinLifeSkill mascot" }) => {
  return (
    <svg
      viewBox="0 0 220 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id="rm-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6F0FF" />
          <stop offset="100%" stopColor="#B9CFFF" />
        </linearGradient>
        <linearGradient id="rm-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4F8FF" />
          <stop offset="100%" stopColor="#D6E2FF" />
        </linearGradient>
        <radialGradient id="rm-eye" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#7FF3E1" />
          <stop offset="60%" stopColor="#22C9A6" />
          <stop offset="100%" stopColor="#0E7C6A" />
        </radialGradient>
      </defs>

      {/* antenna */}
      <line x1="110" y1="18" x2="110" y2="42" stroke="#1E3A8A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="14" r="8" fill="#22C55E" stroke="#0F3D1F" strokeWidth="2" />

      {/* head */}
      <rect x="50" y="42" width="120" height="92" rx="22" fill="url(#rm-head)" stroke="#1E3A8A" strokeWidth="4" />

      {/* ear caps */}
      <rect x="36" y="70" width="14" height="36" rx="6" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
      <rect x="170" y="70" width="14" height="36" rx="6" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />

      {/* eyes */}
      <circle cx="86" cy="86" r="14" fill="#0B1E3F" />
      <circle cx="134" cy="86" r="14" fill="#0B1E3F" />
      <circle cx="86" cy="86" r="9" fill="url(#rm-eye)" />
      <circle cx="134" cy="86" r="9" fill="url(#rm-eye)" />
      <circle cx="90" cy="82" r="2.4" fill="#FFFFFF" />
      <circle cx="138" cy="82" r="2.4" fill="#FFFFFF" />

      {/* cheeks */}
      <circle cx="68" cy="108" r="5" fill="#FCA5A5" opacity="0.8" />
      <circle cx="152" cy="108" r="5" fill="#FCA5A5" opacity="0.8" />

      {/* smile */}
      <path
        d="M92 112 Q110 128 128 112"
        stroke="#1E3A8A"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />

      {/* neck */}
      <rect x="98" y="134" width="24" height="10" rx="3" fill="#9CB8F0" stroke="#1E3A8A" strokeWidth="3" />

      {/* body */}
      <rect x="44" y="144" width="132" height="78" rx="20" fill="url(#rm-body)" stroke="#1E3A8A" strokeWidth="4" />

      {/* chest panel */}
      <rect x="78" y="160" width="64" height="42" rx="10" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3" />
      <circle cx="110" cy="181" r="9" fill="#22C55E" stroke="#0F3D1F" strokeWidth="2" />
      <path d="M105 181 l4 4 l6 -7" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* arms */}
      <rect x="22" y="158" width="22" height="50" rx="10" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
      <rect x="176" y="158" width="22" height="50" rx="10" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
    </svg>
  );
};

export default RobotMascot;
