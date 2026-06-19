import React from "react";

/**
 * VinLifeSkill logo lockup — reuses the same chest-panel leaf "V" icon
 * from the official RobotMascot so the brand mark is consistent everywhere.
 * Colors, gradient stops, and shapes mirror the provided RobotMascot.tsx.
 */
export const VinLifeSkillLogo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-flex h-10 w-10 items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
          <defs>
            <linearGradient id="vls-logo-bg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#60a5fa" />
              <stop offset="0.52" stopColor="#2563eb" />
              <stop offset="1" stopColor="#10b981" />
            </linearGradient>
            <radialGradient
              id="vls-logo-shine"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(14 10) rotate(52) scale(22)"
            >
              <stop stopColor="#ffffff" stopOpacity="0.42" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#vls-logo-bg)" />
          <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#vls-logo-shine)" />
          {/* leaf "V" mark — scaled from the mascot's chest panel (paths originally on 120x150) */}
          {/* Original chest center ≈ (60, 92). We translate to (20, 22) and scale ~0.95 */}
          <g transform="translate(-37 -67.6) scale(0.95)">
            <path d="M60 104 L60 97" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <path d="M60 99 C55.8 94.6 51.8 88.7 48 84.5 C50.2 91.5 54 96.6 60 99 Z" fill="#ffffff" />
            <path d="M60 99 C64.2 94.6 68.2 88.7 72 84.5 C69.8 91.5 66 96.6 60 99 Z" fill="#ffffff" fillOpacity="0.92" />
          </g>
        </svg>
      </span>
      <span className="text-[1.15rem] font-semibold tracking-tight leading-none">
        <span className="text-slate-900">Vin</span>
        <span className="text-[#2563eb]">Life</span>
        <span className="text-[#10b981]">Skill</span>
      </span>
    </div>
  );
};

export default VinLifeSkillLogo;
