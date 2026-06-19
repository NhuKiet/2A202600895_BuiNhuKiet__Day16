import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LogOut,
  ClipboardCheck,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Sparkles,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RobotMascot } from "@/components/RobotMascot";
import { VinLifeSkillLogo } from "@/components/VinLifeSkillLogo";
import { STUDENT } from "@/constants/testIds";

/* ─────────────────────────  mock data  ───────────────────────── */

const USER = {
  name: "Nguyễn An",
  initials: "NA",
  role: "Học sinh",
};

const ACTIVITIES = [
  {
    id: "a1",
    classCode: "10A1",
    title: "Kỹ năng từ chối",
    teacher: "Đoàn Xuân Thạch",
    skill: "Giải quyết vấn đề",
    done: 2,
    total: 2,
    status: "completed", // completed | not_started | in_progress
  },
  {
    id: "a2",
    classCode: "10A1",
    title: "Rèn luyện kỹ năng giải quyết vấn đề học đường",
    teacher: "Đoàn Xuân Thạch",
    skill: "Giải quyết vấn đề",
    done: 0,
    total: 2,
    status: "not_started",
  },
  {
    id: "a3",
    classCode: "10A1",
    title: "Rèn luyện kỹ năng giải quyết vấn đề",
    teacher: "Đoàn Xuân Thạch",
    skill: "Giải quyết vấn đề",
    done: 0,
    total: 3,
    status: "not_started",
  },
  {
    id: "a4",
    classCode: "10A1",
    title: "Kỹ năng tự chăm sóc và bảo vệ bản thân",
    teacher: "Đoàn Xuân Thạch",
    skill: "Tự bảo vệ",
    done: 1,
    total: 3,
    status: "in_progress",
  },
];

/* ─────────────────────────  small atoms  ───────────────────────── */

const STATUS_META = {
  completed: {
    label: "Hoàn thành",
    pillClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    dotClass: "bg-emerald-500",
    accent: "bg-emerald-500",
    bar: "bg-emerald-500",
  },
  not_started: {
    label: "Chưa bắt đầu",
    pillClass: "bg-slate-100 text-slate-600 ring-1 ring-slate-200",
    dotClass: "bg-slate-400",
    accent: "bg-blue-500",
    bar: "bg-blue-500",
  },
  in_progress: {
    label: "Đang làm",
    pillClass: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    dotClass: "bg-amber-500",
    accent: "bg-amber-500",
    bar: "bg-amber-500",
  },
};

/* Xiaomi-style electric charging ring on a dark card. */
const XiaomiCharging = ({ value = 0, size = 124 }) => {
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
        {/* outer wide halo */}
        <span className="xm-stream absolute inset-x-[-6px] inset-y-0 rounded-full bg-gradient-to-t from-transparent via-blue-500/45 to-blue-300/85 blur-md" />
        {/* mid glow */}
        <span className="xm-stream absolute inset-x-[3px] inset-y-0 rounded-full bg-gradient-to-t from-transparent via-blue-400/70 to-blue-200 blur-[2px]" />
        {/* sharp core */}
        <span className="xm-stream absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] rounded-full bg-gradient-to-t from-transparent via-blue-200 to-white" />
        {/* rising particles */}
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

/* Battery-style progress used in hero — fills from 0 → value on mount. */
const BatteryProgress = ({ value = 0, width = 200 }) => {
  const [fill, setFill] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFill(value), 120);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="flex items-center gap-1">
      {/* battery body */}
      <div
        className="relative h-7 rounded-md border-2 border-slate-300 bg-slate-100 p-[3px] overflow-hidden"
        style={{ width }}
      >
        <div
          className="relative h-full rounded-sm bg-gradient-to-r from-[#2563EB] to-[#10B981] transition-[width] duration-[1600ms] ease-out"
          style={{ width: `${fill}%` }}
        >
          {/* moving shimmer while filling */}
          <span
            aria-hidden
            className="absolute inset-y-0 right-0 w-6 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{
              animation: "battery-shimmer 1.6s ease-in-out infinite",
            }}
          />
        </div>
      </div>
      {/* battery cap */}
      <div className="h-3.5 w-1.5 rounded-r-sm bg-slate-300" />
    </div>
  );
};

const StatCard = ({ icon: Icon, iconBg, iconColor, label, value, testId, valueTestId }) => (
  <div
    data-testid={testId}
    className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]"
  >
    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
      <Icon className={`h-6 w-6 ${iconColor}`} strokeWidth={2.2} />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p data-testid={valueTestId} className="mt-0.5 text-3xl font-bold text-slate-900 tabular-nums">
        {value}
      </p>
    </div>
  </div>
);

const ActivityCard = ({ a }) => {
  const meta = STATUS_META[a.status];
  const pct = a.total === 0 ? 0 : Math.round((a.done / a.total) * 100);
  const isDone = a.status === "completed";

  return (
    <div
      data-testid={STUDENT.activityCard(a.id)}
      className="relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_16px_36px_-14px_rgba(15,23,42,0.18)]"
    >
      <div className="flex flex-1 flex-col p-5">
        {/* top row */}
        <div className="flex items-center justify-between">
          <span
            data-testid={STUDENT.activityClassBadge(a.id)}
            className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-100"
          >
            {a.classCode}
          </span>

          <span
            data-testid={STUDENT.activityStatusPill(a.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${meta.pillClass}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
            {meta.label}
          </span>
        </div>

        {/* title */}
        <h3
          data-testid={STUDENT.activityTitle(a.id)}
          className="mt-4 text-[1.05rem] font-semibold leading-snug text-slate-900 line-clamp-2"
        >
          {a.title}
        </h3>

        {/* teacher */}
        <div
          data-testid={STUDENT.activityTeacher(a.id)}
          className="mt-3 inline-flex items-center gap-2 text-sm text-slate-500"
        >
          <GraduationCap className="h-4 w-4 text-blue-500" />
          <span>{a.teacher}</span>
        </div>

        {/* skill tag */}
        <div className="mt-3">
          <span
            data-testid={STUDENT.activitySkill(a.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {a.skill}
          </span>
        </div>

        <div className="flex-1" />

        {/* progress */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Tiến độ</span>
            <span data-testid={STUDENT.activityProgressLabel(a.id)} className="font-medium text-slate-600 tabular-nums">
              {a.done}/{a.total} tình huống
            </span>
          </div>
          <div
            data-testid={STUDENT.activityProgressBar(a.id)}
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full ${meta.bar} transition-[width] duration-500`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* action */}
        <div className="mt-5">
          {isDone ? (
            <Button
              asChild
              data-testid={STUDENT.activityAction(a.id)}
              variant="outline"
              className="w-full h-10 rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium"
            >
              <Link to={`/activity/${a.id}`}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Xem lại
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              data-testid={STUDENT.activityAction(a.id)}
              className="w-full h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium shadow-sm"
            >
              <Link to={`/activity/${a.id}`}>
                <MessageCircle className="mr-2 h-4 w-4" />
                Trò chuyện với AI
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────  page  ───────────────────────── */

export default function StudentDashboard() {
  const stats = useMemo(() => {
    const assigned = ACTIVITIES.length;
    const completed = ACTIVITIES.filter((a) => a.status === "completed").length;
    const inProgress = ACTIVITIES.filter((a) => a.status === "in_progress").length;
    const totalScenarios = ACTIVITIES.reduce((s, a) => s + a.total, 0);
    const doneScenarios = ACTIVITIES.reduce((s, a) => s + a.done, 0);
    const overall = totalScenarios === 0 ? 0 : Math.round((doneScenarios / totalScenarios) * 100);
    return { assigned, completed, inProgress, totalScenarios, doneScenarios, overall };
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F7FB] font-sans antialiased text-slate-900">
      {/* ─── Header ─── */}
      <header className="w-full bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b border-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="/"
            data-testid={STUDENT.logoLink}
            onClick={(e) => e.preventDefault()}
            className="flex items-center"
          >
            <VinLifeSkillLogo />
          </a>

          <div className="flex items-center gap-3">
            <div
              data-testid={STUDENT.userAvatar}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2DD4BF] to-[#10B981] text-sm font-semibold text-white ring-2 ring-white shadow-sm"
              aria-label={`Avatar ${USER.name}`}
            >
              {USER.initials}
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span data-testid={STUDENT.userName} className="text-sm font-semibold text-slate-900">
                {USER.name}
              </span>
              <span data-testid={STUDENT.userRole} className="text-xs text-slate-500">
                {USER.role}
              </span>
            </div>
            <button
              data-testid={STUDENT.logoutButton}
              type="button"
              aria-label="Đăng xuất"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ─── Content ─── */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Hero banner */}
        <section
          data-testid={STUDENT.heroBanner}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#10B981] p-6 sm:p-8 lg:p-10 shadow-[0_10px_40px_-12px_rgba(37,99,235,0.45)]"
        >
          <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: mascot */}
            <div className="flex shrink-0 items-end">
              <RobotMascot className="h-32 w-auto sm:h-36 lg:h-44" />
            </div>

            {/* Center: headline */}
            <div className="flex-1 text-center lg:text-left lg:px-6">
              <h1
                data-testid={STUDENT.heroHeadline}
                className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-[2rem]"
              >
                Chào An, sẵn sàng luyện tập chưa?
              </h1>
              <p
                data-testid={STUDENT.heroSubtitle}
                className="mt-2 text-sm text-white/90 sm:text-base"
              >
                Các tình huống được giao. Hãy trò chuyện với AI để hoàn thành.
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-amber-200/95">
                <span aria-hidden>⚡</span>
                Làm nhiệm vụ để nạp năng lượng!
              </p>
            </div>

            {/* Right: Xiaomi-style charging card (dark) */}
            <div
              data-testid={STUDENT.heroProgressRing}
              className="relative flex shrink-0 items-center gap-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#070b1c] via-[#0b1224] to-[#0a0f24] px-5 py-4 ring-1 ring-blue-500/30 shadow-[0_18px_50px_-12px_rgba(37,99,235,0.55),0_0_0_1px_rgba(96,165,250,0.15)_inset]"
            >
              {/* ambient glow inside card */}
              <div aria-hidden className="pointer-events-none absolute -top-10 left-1/4 h-32 w-32 rounded-full bg-blue-500/30 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-12 right-6 h-28 w-28 rounded-full bg-indigo-500/25 blur-3xl" />

              <div className="relative">
                <XiaomiCharging value={stats.overall} size={124} />
              </div>
              <div className="relative leading-tight">
                <p data-testid={STUDENT.heroProgressLabel} className="text-sm font-semibold text-white">
                  Tiến độ chung
                </p>
                <p data-testid={STUDENT.heroProgressCount} className="mt-0.5 text-xs text-blue-200/80 tabular-nums">
                  {stats.doneScenarios}/{stats.totalScenarios} tình huống
                </p>
                <span
                  data-testid={STUDENT.heroProgressPercent}
                  className="sr-only"
                >
                  {stats.overall}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Stat cards */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            icon={ClipboardCheck}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            label="Nhiệm vụ được giao"
            value={stats.assigned}
            testId={STUDENT.statAssigned}
            valueTestId={STUDENT.statAssignedValue}
          />
          <StatCard
            icon={CheckCircle2}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            label="Đã hoàn thành"
            value={stats.completed}
            testId={STUDENT.statCompleted}
            valueTestId={STUDENT.statCompletedValue}
          />
          <StatCard
            icon={Clock3}
            iconBg="bg-amber-50"
            iconColor="text-amber-600"
            label="Đang thực hiện"
            value={stats.inProgress}
            testId={STUDENT.statInProgress}
            valueTestId={STUDENT.statInProgressValue}
          />
        </section>

        {/* Activities */}
        <section data-testid={STUDENT.activitiesSection} className="mt-8">
          <div className="flex items-center justify-between">
            <h2
              data-testid={STUDENT.activitiesTitle}
              className="text-lg font-semibold text-slate-900 sm:text-xl"
            >
              Hoạt động của tôi
            </h2>
            <span
              data-testid={STUDENT.activitiesCount}
              className="text-sm text-slate-500"
            >
              {ACTIVITIES.length} nhiệm vụ
            </span>
          </div>

          <div
            data-testid={STUDENT.activitiesGrid}
            className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {ACTIVITIES.map((a) => (
              <ActivityCard key={a.id} a={a} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
