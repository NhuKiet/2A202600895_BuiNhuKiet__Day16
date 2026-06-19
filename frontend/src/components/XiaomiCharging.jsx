import React, { useEffect, useState } from "react";

/**
 * Xiaomi-style electric charging ring on a dark card.
 * Fills from 0 → value on mount with an energy stream + rising particles.
 *
 * Pair with `XiaomiChargingCard` below for the dark-glow wrapper, or
 * compose your own dark container.
 */
export const XiaomiCharging = ({ value = 0, size = 124 }) => {
  const [fill, setFill] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFill(value), 150);
    return () => clearTimeout(t);
  }, [value]);

  const stroke = 5;
  const r = (size - stroke - 14) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (fill / 100) * c;

  return (
    <div className="relative inline-flex flex-col items-center" style={{ width: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
      >
        <defs>
          <filter id="xm-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="b1" />
            <feGaussianBlur in="b1" stdDeviation="6" result="b2" />
            <feMerge>
              <feMergeNode in="b2" />
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="xm-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <linearGradient id="xm-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>

        {/* outer ambient halo */}
        <circle
          cx={cx}
          cy={cy}
          r={r + 6}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          opacity="0.15"
          filter="url(#xm-soft)"
        />

        {/* faint track */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={stroke}
          fill="transparent"
        />

        <g style={{ transform: "rotate(-90deg)", transformOrigin: `${cx}px ${cy}px` }}>
          {/* wide outer blurred glow */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke="#3b82f6"
            strokeWidth={stroke + 8}
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={c}
            strokeDashoffset={offset}
            opacity="0.55"
            filter="url(#xm-glow)"
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1)" }}
          />
          {/* mid glow */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke="url(#xm-stroke)"
            strokeWidth={stroke + 2}
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={c}
            strokeDashoffset={offset}
            opacity="0.85"
            filter="url(#xm-soft)"
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1)" }}
          />
          {/* sharp core stroke */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke="#dbeafe"
            strokeWidth={stroke - 2}
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </g>
      </svg>

      {/* energy stream flowing UP into the ring from below */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{ top: `${cy + r - 2}px`, height: 80, width: 14 }}
      >
        <span className="xm-stream absolute inset-x-[-6px] inset-y-0 rounded-full bg-gradient-to-t from-transparent via-blue-500/45 to-blue-300/85 blur-md" />
        <span className="xm-stream absolute inset-x-[3px] inset-y-0 rounded-full bg-gradient-to-t from-transparent via-blue-400/70 to-blue-200 blur-[2px]" />
        <span className="xm-stream absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-t from-transparent via-blue-200 to-white" />
        <span className="xm-particle xm-particle-1 absolute left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_6px_2px_rgba(147,197,253,0.9)]" />
        <span className="xm-particle xm-particle-2 absolute left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-blue-200 shadow-[0_0_6px_2px_rgba(147,197,253,0.8)]" />
        <span className="xm-particle xm-particle-3 absolute left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-white shadow-[0_0_5px_2px_rgba(191,219,254,0.9)]" />
      </div>

      {/* center label overlay */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-blue-300/80">
          Đang nạp
        </span>
        <span className="mt-1 text-2xl font-bold tabular-nums text-white drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]">
          {Math.round(fill)}%
        </span>
      </div>
    </div>
  );
};

/**
 * Dark card wrapper matching the Xiaomi-style charging aesthetic.
 * Use the same widget on the dashboard hero and the activity detail header.
 */
export const XiaomiChargingCard = ({
  value = 0,
  size = 124,
  label = "Tiến độ chung",
  caption,
  testIds = {},
  className = "",
}) => {
  return (
    <div
      data-testid={testIds.root}
      className={`relative flex shrink-0 items-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#070b1c] via-[#0b1224] to-[#0a0f24] px-5 py-4 ring-1 ring-blue-500/30 shadow-[0_18px_50px_-12px_rgba(37,99,235,0.55),0_0_0_1px_rgba(96,165,250,0.15)_inset] ${className}`}
    >
      <div aria-hidden className="pointer-events-none absolute -top-10 left-1/4 h-32 w-32 rounded-full bg-blue-500/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-12 right-6 h-28 w-28 rounded-full bg-indigo-500/25 blur-3xl" />

      <div className="relative">
        <XiaomiCharging value={value} size={size} />
      </div>
      <div className="relative leading-tight">
        <p data-testid={testIds.label} className="text-sm font-semibold text-white">
          {label}
        </p>
        {caption && (
          <p data-testid={testIds.caption} className="mt-0.5 text-xs text-blue-200/80 tabular-nums">
            {caption}
          </p>
        )}
        <span data-testid={testIds.percent} className="sr-only">
          {value}%
        </span>
      </div>
    </div>
  );
};

export default XiaomiCharging;
