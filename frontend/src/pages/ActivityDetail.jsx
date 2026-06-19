import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  LogOut,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Lock,
  MessageCircle,
  RotateCcw,
  Star,
  Zap,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { VinLifeSkillLogo } from "@/components/VinLifeSkillLogo";
import { ACTIVITY, ACTIVITY_DETAILS } from "@/constants/activityData";

const USER = { initials: "NA", name: "Nguyễn An", role: "Học sinh" };

/* ─────────────  status meta  ───────────── */
const SCN_META = {
  completed: {
    label: "Hoàn thành",
    pill: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    dot: "bg-emerald-500",
    nodeBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    nodeRing: "ring-emerald-100",
    nodeText: "text-white",
    nodeIcon: CheckCircle2,
  },
  in_progress: {
    label: "Đang làm",
    pill: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    dot: "bg-amber-500",
    nodeBg: "bg-gradient-to-br from-amber-400 to-amber-600",
    nodeRing: "ring-amber-100",
    nodeText: "text-white",
    nodeIcon: Zap,
  },
  not_started: {
    label: "Sẵn sàng",
    pill: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
    dot: "bg-blue-500",
    nodeBg: "bg-gradient-to-br from-blue-400 to-blue-600",
    nodeRing: "ring-blue-100",
    nodeText: "text-white",
    nodeIcon: null,
  },
  locked: {
    label: "Đã khóa",
    pill: "bg-slate-100 text-slate-500 ring-1 ring-slate-200",
    dot: "bg-slate-400",
    nodeBg: "bg-slate-200",
    nodeRing: "ring-slate-100",
    nodeText: "text-slate-500",
    nodeIcon: Lock,
  },
};

/* ─────────────  Timeline  ───────────── */
const Timeline = ({ scenarios }) => {
  const completedCount = scenarios.filter((s) => s.status === "completed").length;
  return (
    <aside
      data-testid={ACTIVITY.timeline}
      className="rounded-2xl bg-white p-5 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] lg:sticky lg:top-24"
    >
      <div className="flex items-baseline justify-between">
        <h3 data-testid={ACTIVITY.timelineTitle} className="text-sm font-semibold text-slate-900">
          Chặng đường của em
        </h3>
        <span data-testid={ACTIVITY.timelineCount} className="text-[11px] font-medium text-slate-500 tabular-nums">
          {completedCount}/{scenarios.length} ải đã qua
        </span>
      </div>

      <ol className="relative mt-5 space-y-7">
        {/* vertical connector line */}
        <span
          aria-hidden
          className="absolute left-[18px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-emerald-300 via-blue-200 to-slate-200"
        />
        {scenarios.map((s, idx) => {
          const meta = SCN_META[s.status];
          const Icon = meta.nodeIcon;
          const isActive = s.status === "in_progress" || s.status === "not_started";
          return (
            <li
              key={s.id}
              data-testid={ACTIVITY.timelineStep(s.id)}
              className="relative flex items-center gap-3"
            >
              {/* node */}
              <span
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-4 ${meta.nodeRing} ${meta.nodeBg} ${meta.nodeText} shadow-sm`}
              >
                {Icon ? <Icon className="h-4 w-4" strokeWidth={2.6} /> : (
                  <span className="text-xs font-bold tabular-nums">{idx + 1}</span>
                )}
                {isActive && s.status === "in_progress" && (
                  <span aria-hidden className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping" />
                )}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 leading-tight">
                  Ải {idx + 1}
                </p>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                  {meta.label}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {completedCount === scenarios.length && (
        <div className="mt-6 flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-50 to-emerald-50 px-3 py-2 ring-1 ring-emerald-100">
          <Trophy className="h-4 w-4 text-amber-500" />
          <span className="text-xs font-semibold text-emerald-700">
            Bạn đã chinh phục mọi ải!
          </span>
        </div>
      )}
    </aside>
  );
};

/* ─────────────  Scenario Card  ───────────── */
const StarRating = ({ score, max = 5 }) => (
  <div className="inline-flex items-center gap-0.5" aria-label={`${score} trên ${max} sao`}>
    {Array.from({ length: max }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < score ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}`}
        strokeWidth={1.5}
      />
    ))}
  </div>
);

const ScenarioCard = ({ scenario, index }) => {
  const meta = SCN_META[scenario.status];
  const isLocked = scenario.status === "locked";
  const isCompleted = scenario.status === "completed";

  return (
    <article
      data-testid={ACTIVITY.scenarioCard(scenario.id)}
      className={`relative rounded-2xl bg-white p-5 sm:p-6 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(15,23,42,0.06),0_16px_36px_-14px_rgba(15,23,42,0.18)] ${
        isLocked ? "opacity-75" : ""
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          {/* header */}
          <div className="flex flex-wrap items-center gap-2">
            <h3
              data-testid={ACTIVITY.scenarioTitle(scenario.id)}
              className="text-base sm:text-lg font-semibold text-slate-900"
            >
              {scenario.title}
            </h3>
            <span
              data-testid={ACTIVITY.scenarioStatus(scenario.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${meta.pill}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
              {meta.label}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 ring-1 ring-indigo-100">
              <Zap className="h-3 w-3" />
              +{scenario.energy} năng lượng
            </span>
          </div>
          {/* desc */}
          <p
            data-testid={ACTIVITY.scenarioDesc(scenario.id)}
            className="mt-3 text-sm leading-relaxed text-slate-600"
          >
            {scenario.desc}
          </p>

          {/* stars when completed */}
          {isCompleted && (
            <div
              data-testid={ACTIVITY.scenarioScore(scenario.id)}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-amber-50/70 px-3 py-1.5 ring-1 ring-amber-100"
            >
              <StarRating score={scenario.score} />
              <span className="text-xs font-medium text-amber-700">
                {scenario.score}/5 điểm
              </span>
            </div>
          )}
        </div>

        {/* action */}
        <div className="shrink-0 sm:ml-4">
          {isLocked ? (
            <Button
              data-testid={ACTIVITY.scenarioAction(scenario.id)}
              variant="outline"
              disabled
              className="h-10 rounded-xl border-slate-200 bg-slate-50 text-slate-400 font-medium"
            >
              <Lock className="mr-2 h-4 w-4" />
              Đã khóa
            </Button>
          ) : isCompleted ? (
            <Button
              data-testid={ACTIVITY.scenarioAction(scenario.id)}
              variant="outline"
              className="h-10 rounded-xl border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Xem lại
            </Button>
          ) : (
            <Button
              data-testid={ACTIVITY.scenarioAction(scenario.id)}
              className="h-10 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium shadow-sm"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              {scenario.status === "in_progress" ? "Tiếp tục" : "Bắt đầu"}
            </Button>
          )}
        </div>
      </div>

      {/* numbered side ribbon */}
      <span
        aria-hidden
        className="absolute -left-1 top-5 hidden sm:flex h-7 w-7 items-center justify-center rounded-md bg-white ring-1 ring-slate-100 text-[11px] font-bold text-slate-400 shadow-sm"
      >
        {index + 1}
      </span>
    </article>
  );
};

/* ─────────────  Page  ───────────── */
export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = ACTIVITY_DETAILS[id];

  if (!activity) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] text-slate-700">
        <div className="text-center">
          <p className="text-lg font-semibold">Không tìm thấy hoạt động</p>
          <button
            onClick={() => navigate("/")}
            className="mt-3 text-sm text-blue-600 hover:underline"
          >
            ← Quay lại trang chính
          </button>
        </div>
      </div>
    );
  }

  const done = activity.scenarios.filter((s) => s.status === "completed").length;
  const total = activity.scenarios.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div
      data-testid={ACTIVITY.page}
      className="min-h-screen bg-[#F4F7FB] font-sans antialiased text-slate-900"
    >
      {/* ─── Header ─── */}
      <header className="w-full bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b border-slate-100 sticky top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center">
            <VinLifeSkillLogo />
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2DD4BF] to-[#10B981] text-sm font-semibold text-white ring-2 ring-white shadow-sm">
              {USER.initials}
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold text-slate-900">{USER.name}</span>
              <span className="text-xs text-slate-500">{USER.role}</span>
            </div>
            <button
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
        {/* Back link */}
        <Link
          to="/"
          data-testid={ACTIVITY.back}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Hoạt động của tôi
        </Link>

        {/* Activity header card */}
        <section className="mt-3 rounded-3xl bg-white p-6 sm:p-8 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_30px_-12px_rgba(15,23,42,0.1)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
                  {activity.classCode}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activity.skill}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <GraduationCap className="h-3.5 w-3.5 text-blue-500" />
                  {activity.teacher}
                </span>
              </div>
              <h1
                data-testid={ACTIVITY.title}
                className="mt-3 text-2xl sm:text-3xl font-bold leading-tight text-slate-900"
              >
                {activity.title}
              </h1>
              <p
                data-testid={ACTIVITY.meta}
                className="mt-2 text-sm text-slate-500"
              >
                Hãy hoàn thành các tình huống dưới đây bằng cách trò chuyện với AI. Mỗi ải vượt qua sẽ <span className="text-amber-600 font-semibold">+{activity.scenarios[0]?.energy ?? 10} năng lượng</span> cho hành trình của em.
              </p>
            </div>

            {/* compact progress */}
            <div
              data-testid={ACTIVITY.progressRing}
              className="flex items-center gap-4 rounded-2xl bg-gradient-to-br from-blue-50 to-emerald-50 px-5 py-4 ring-1 ring-blue-100"
            >
              <div className="relative inline-flex items-center justify-center">
                <svg width="80" height="80" className="-rotate-90">
                  <defs>
                    <linearGradient id="actd-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  <circle cx="40" cy="40" r="34" stroke="#E2E8F0" strokeWidth="7" fill="transparent" />
                  <circle
                    cx="40" cy="40" r="34"
                    stroke="url(#actd-grad)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 34}
                    strokeDashoffset={2 * Math.PI * 34 - (pct / 100) * 2 * Math.PI * 34}
                  />
                </svg>
                <span
                  data-testid={ACTIVITY.progressPercent}
                  className="absolute text-base font-bold text-slate-900 tabular-nums"
                >
                  {pct}%
                </span>
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-slate-900">Tiến độ</p>
                <p data-testid={ACTIVITY.progressCount} className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {done}/{total} ải đã qua
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Body grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
          <Timeline scenarios={activity.scenarios} />

          <div
            data-testid={ACTIVITY.scenariosList}
            className="space-y-4"
          >
            {activity.scenarios.map((s, idx) => (
              <ScenarioCard key={s.id} scenario={s} index={idx} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
