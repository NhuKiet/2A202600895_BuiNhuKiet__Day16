import React from "react";

/**
 * VinLifeSkill logo lockup: the green "Y" leaf icon + wordmark.
 * Standalone so the same lockup can be reused on login + dashboard.
 */
export const VinLifeSkillLogo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1E40AF] shadow-sm ring-1 ring-blue-200/60">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          {/* stylised Y / leaf */}
          <path
            d="M6 4 C9 9 9 11 12 13 L12 20"
            stroke="#22C55E"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M18 4 C15 9 15 11 12 13"
            stroke="#22C55E"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M5.5 5.5 C6.5 3.5 9 3 10 5"
            stroke="#86EFAC"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      <span className="text-[1.15rem] font-semibold tracking-tight text-slate-900">
        Vin<span className="text-[#2563EB]">Life</span>
        <span className="text-[#22C55E]">Skill</span>
      </span>
    </div>
  );
};

export default VinLifeSkillLogo;
