import React from "react";

/**
 * VinLifeSkill wordmark — matches the brand:
 *   "Vin" in royal blue + green sprout "Y" mark + "LifeSkill" in green.
 */
export const VinLifeSkillLogo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <span className="text-[1.35rem] sm:text-[1.5rem] font-extrabold tracking-tight leading-none text-[#1e3aaa]">
        Vin
      </span>

      {/* sprout Y mark — green */}
      <svg
        viewBox="0 0 24 36"
        className="h-7 sm:h-8 w-auto -mt-3"
        aria-hidden="true"
      >
        {/* left leaf */}
        <path
          d="M12 22 C 6 18, 3 10, 4 3 C 9 5, 12 13, 12 22 Z"
          fill="#16a34a"
        />
        {/* right leaf */}
        <path
          d="M12 22 C 18 18, 21 10, 20 3 C 15 5, 12 13, 12 22 Z"
          fill="#16a34a"
        />
        {/* central stem */}
        <path
          d="M12 22 L12 33"
          stroke="#16a34a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="text-[1.35rem] sm:text-[1.5rem] font-extrabold tracking-tight leading-none text-[#16a34a]">
        LifeSkill
      </span>
    </div>
  );
};

export default VinLifeSkillLogo;
