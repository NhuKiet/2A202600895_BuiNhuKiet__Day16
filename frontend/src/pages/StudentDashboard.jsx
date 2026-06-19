import React, { useMemo } from "react";
import {
  LogOut,
  ClipboardCheck,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Sparkles,
  MessageCircle,
  RotateCcw,
  ArrowRight,
  Flame,
  Target,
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
    accent: "bg-gradient-to-b from-emerald-400 to-emerald-600",
    bar: "bg-gradient-to-r from-emerald-400 to-emerald-600",
    topTint: "from-emerald-50/80 to-transparent",
    glow: "group-hover:shadow-[0_18px_40px_-18px_rgba(16,185,129,0.55)]",
  },
  not_started: {
    label: "Chưa bắt đầu",
    pillClass: "bg-slate-100 text-slate-600 ring-1 ring-slate-200",
    dotClass: "bg-slate-400",
    accent: "bg-gradient-to-b from-blue-400 to-blue-600",
    bar: "bg-gradient-to-r from-blue-400 to-blue-600",
    topTint: "from-blue-50/80 to-transparent",
    glow: "group-hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.55)]",
  },
  in_progress: {
    label: "Đang làm",
    pillClass: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    dotClass: "bg-amber-500",
    accent: "bg-gradient-to-b from-amber-400 to-amber-600",
    bar: "bg-gradient-to-r from-amber-400 to-amber-600",
    topTint: "from-amber-50/80 to-transparent",
    glow: "group-hover:shadow-[0_18px_40px_-18px_rgba(245,158,11,0.55)]",
  },
};

/* Circular progress ring used in hero. */
const ProgressRing = ({
  value = 0,
  size = 110,
  stroke = 9,
  trackColor = "rgba(255,255,255,0.25)",
  barColor = "#ffffff",
  gradientDefs = null,
}) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      {gradientDefs}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={trackColor}
        strokeWidth={stroke}
        fill="transparent"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={barColor}
        strokeWidth={stroke}
        strokeLinecap="round"
        fill="transparent"
        strokeDasharray={c}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset .8s ease" }}
      />
    </svg>
  );
};

const StatCard = ({ icon: Icon, iconBg, iconColor, accentBar, label, value, testId, valueTestId }) => (
  <div
    data-testid={testId}
    className="group relative overflow-hidden flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_18px_36px_-12px_rgba(15,23,42,0.15)]"
  >
    {/* top accent bar */}
    <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${accentBar}`} />
    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg} transition-transform duration-300 group-hover:scale-105`}>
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
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:ring-slate-200 ${meta.glow}`}
    >
      {/* left accent */}
      <span aria-hidden className={`absolute left-0 top-0 h-full w-1.5 ${meta.accent}`} />
      {/* top status tint */}
      <span aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${meta.topTint}`} />

      <div className="relative flex flex-1 flex-col p-5 pl-6">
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
          className="mt-4 text-[1.05rem] font-semibold leading-snug text-slate-900 line-clamp-2 transition-colors group-hover:text-[#1D4ED8]"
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

        {/* spacer */}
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
            className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={`h-full rounded-full ${meta.bar} transition-[width] duration-700 ease-out`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* action */}
        <div className="mt-5">
          {isDone ? (
            <Button
              data-testid={STUDENT.activityAction(a.id)}
              variant="outline"
              className="group/btn w-full h-10 rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 font-medium transition-all"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Xem lại
              <ArrowRight className="ml-auto h-4 w-4 opacity-0 -translate-x-1 transition-all group-hover/btn:opacity-100 group-hover/btn:translate-x-0" />
            </Button>
          ) : (
            <Button
              data-testid={STUDENT.activityAction(a.id)}
              className="group/btn w-full h-10 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-medium shadow-[0_6px_16px_-6px_rgba(37,99,235,0.6)] transition-all"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Trò chuyện với AI
              <ArrowRight className="ml-auto h-4 w-4 opacity-0 -translate-x-1 transition-all group-hover/btn:opacity-100 group-hover/btn:translate-x-0" />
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
    <div className="relative min-h-screen bg-[#F4F7FB] font-sans antialiased text-slate-900 overflow-x-hidden">
      {/* decorative background orbs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[380px] w-[380px] rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-indigo-200/25 blur-3xl" />
      </div>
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
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1E40AF] via-[#2563EB] to-[#10B981] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_-18px_rgba(37,99,235,0.55)]"
        >
          {/* subtle dot grid overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          {/* soft floating orbs */}
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute right-1/4 top-6 h-2 w-2 rounded-full bg-white/70" />
          <div aria-hidden className="pointer-events-none absolute right-10 bottom-10 h-1.5 w-1.5 rounded-full bg-white/50" />

          <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: mascot with halo */}
            <div className="relative flex shrink-0 items-end">
              <span
                aria-hidden
                className="absolute inset-0 -m-6 rounded-full bg-white/15 blur-2xl"
              />
              <RobotMascot className="relative h-32 w-auto sm:h-36 lg:h-44 drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)]" />
            </div>

            {/* Center: headline */}
            <div className="flex-1 text-center lg:text-left lg:px-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Sẵn sàng cho hôm nay
              </span>
              <h1
                data-testid={STUDENT.heroHeadline}
                className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-[2.1rem]"
              >
                Chào An, sẵn sàng luyện tập chưa?
              </h1>
              <p
                data-testid={STUDENT.heroSubtitle}
                className="mt-2 text-sm text-white/90 sm:text-base max-w-xl"
              >
                Các tình huống được giao. Hãy trò chuyện với AI để hoàn thành.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                  <Flame className="h-3.5 w-3.5 text-amber-300" />
                  3 ngày liên tiếp
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                  <Target className="h-3.5 w-3.5 text-emerald-200" />
                  Mục tiêu: 5/ngày
                </span>
              </div>
            </div>

            {/* Right: progress ring — solid white card for high readability */}
            <div
              data-testid={STUDENT.heroProgressRing}
              className="flex shrink-0 items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.4)] ring-1 ring-slate-100"
            >
              <div className="relative inline-flex items-center justify-center">
                <ProgressRing
                  value={stats.overall}
                  size={92}
                  stroke={9}
                  trackColor="#E2E8F0"
                  barColor="url(#hero-ring-grad)"
                  gradientDefs={
                    <defs>
                      <linearGradient id="hero-ring-grad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#10B981" />
                      </linearGradient>
                    </defs>
                  }
                />
                <span
                  data-testid={STUDENT.heroProgressPercent}
                  className="absolute text-lg font-bold text-slate-900 tabular-nums"
                >
                  {stats.overall}%
                </span>
              </div>
              <div className="leading-tight">
                <p data-testid={STUDENT.heroProgressLabel} className="text-sm font-semibold text-slate-900">
                  Tiến độ chung
                </p>
                <p data-testid={STUDENT.heroProgressCount} className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {stats.doneScenarios}/{stats.totalScenarios} tình huống
                </p>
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
            accentBar="bg-gradient-to-r from-blue-400 to-blue-600"
            label="Nhiệm vụ được giao"
            value={stats.assigned}
            testId={STUDENT.statAssigned}
            valueTestId={STUDENT.statAssignedValue}
          />
          <StatCard
            icon={CheckCircle2}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            accentBar="bg-gradient-to-r from-emerald-400 to-emerald-600"
            label="Đã hoàn thành"
            value={stats.completed}
            testId={STUDENT.statCompleted}
            valueTestId={STUDENT.statCompletedValue}
          />
          <StatCard
            icon={Clock3}
            iconBg="bg-amber-50"
            iconColor="text-amber-600"
            accentBar="bg-gradient-to-r from-amber-400 to-amber-600"
            label="Đang thực hiện"
            value={stats.inProgress}
            testId={STUDENT.statInProgress}
            valueTestId={STUDENT.statInProgressValue}
          />
        </section>

        {/* Activities */}
        <section data-testid={STUDENT.activitiesSection} className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span aria-hidden className="h-5 w-1 rounded-full bg-gradient-to-b from-[#2563EB] to-[#10B981]" />
                <h2
                  data-testid={STUDENT.activitiesTitle}
                  className="text-lg font-semibold text-slate-900 sm:text-xl"
                >
                  Hoạt động của tôi
                </h2>
              </div>
              <p className="mt-1 ml-3 text-xs text-slate-500">
                Các nhiệm vụ giáo viên giao cho bạn
              </p>
            </div>
            <span
              data-testid={STUDENT.activitiesCount}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              {ACTIVITIES.length} nhiệm vụ
            </span>
          </div>

          <div
            data-testid={STUDENT.activitiesGrid}
            className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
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
