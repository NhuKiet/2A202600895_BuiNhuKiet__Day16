import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  LogOut,
  Send,
  Sparkles,
  CheckCircle2,
  Trophy,
  Flag,
  Trees,
  Home,
  School,
  Heart,
  BookOpen,
  Star,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { VinLifeSkillLogo } from "@/components/VinLifeSkillLogo";
import { RobotMascot } from "@/components/RobotMascot";
import { ACTIVITY_DETAILS } from "@/constants/activityData";

const USER = { initials: "NA", name: "Nguyễn An", role: "Học sinh" };

// Rotating list of cute station icons so each scenario feels different.
const STATION_ICONS = [Trees, Home, School, Heart, BookOpen, Star, Flag, Trophy];

/* ─────────────────────────  page  ───────────────────────── */

export default function Play() {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = ACTIVITY_DETAILS[id];

  // index of the currently active station
  const initialIdx = useMemo(() => {
    if (!activity) return 0;
    const first = activity.scenarios.findIndex(
      (s) => s.status !== "completed"
    );
    return first === -1 ? activity.scenarios.length - 1 : first;
  }, [activity]);

  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const [completed, setCompleted] = useState(
    () => new Set(
      (activity?.scenarios ?? [])
        .map((s, i) => (s.status === "completed" ? i : -1))
        .filter((i) => i >= 0)
    )
  );
  const [walking, setWalking] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [thinking, setThinking] = useState(false);
  const [showVictory, setShowVictory] = useState(false);

  const total = activity?.scenarios.length ?? 0;
  const isFinalCompleted = completed.size === total && total > 0;
  const currentScenario = activity?.scenarios[activeIdx];

  // reset feedback/answer whenever the active station changes
  useEffect(() => {
    setAnswer("");
    setFeedback(null);
  }, [activeIdx]);

  if (!activity) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB]">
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

  const handleSubmitAnswer = () => {
    if (!answer.trim() || thinking) return;
    setThinking(true);
    setTimeout(() => {
      setFeedback({
        ok: true,
        text:
          "Cách phản ứng của em rất tốt! Em đã thể hiện sự bình tĩnh và biết tôn trọng cảm xúc của bản thân. Tiếp tục giữ thái độ này nhé.",
      });
      setThinking(false);
    }, 900 + Math.random() * 700);
  };

  const handleAdvance = () => {
    // mark current as completed
    setCompleted((prev) => new Set(prev).add(activeIdx));
    const next = activeIdx + 1;
    if (next >= total) {
      // last one
      setTimeout(() => setShowVictory(true), 250);
      return;
    }
    // walk animation
    setWalking(true);
    setTimeout(() => {
      setActiveIdx(next);
      setWalking(false);
    }, 950);
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] font-sans antialiased text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur border-b border-slate-100">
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
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Link
          to={`/activity/${activity.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {activity.title}
        </Link>

        {/* Game map */}
        <section
          data-testid="play-map"
          className="mt-3 relative rounded-3xl bg-gradient-to-b from-sky-50 to-emerald-50/50 p-6 sm:p-8 ring-1 ring-blue-100 overflow-hidden"
        >
          {/* sky decorations */}
          <div aria-hidden className="pointer-events-none absolute right-6 top-3 text-4xl">☁️</div>
          <div aria-hidden className="pointer-events-none absolute left-10 top-6 text-2xl opacity-70">☀️</div>

          <div className="flex items-end justify-between gap-3 mb-5">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900">
                🎮 Hành trình ải
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Hoàn thành từng ải để di chuyển đến ải tiếp theo
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 shadow-sm tabular-nums">
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              {completed.size}/{total} ải
            </span>
          </div>

          <GameTrack
            scenarios={activity.scenarios}
            activeIdx={activeIdx}
            completed={completed}
            walking={walking}
          />
        </section>

        {/* Question card */}
        {currentScenario && (
          <section
            data-testid="play-question"
            className="mt-6 rounded-2xl bg-white p-5 sm:p-6 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)]"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
                Ải {activeIdx + 1}/{total}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
                <Sparkles className="h-3 w-3" />
                {activity.skill}
              </span>
            </div>

            <h2 className="mt-3 text-base sm:text-lg font-semibold text-slate-900">
              {currentScenario.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {currentScenario.desc}
            </p>

            {/* feedback bubble */}
            {feedback && (
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-emerald-50 px-4 py-3 ring-1 ring-emerald-100">
                <span className="flex h-8 w-8 shrink-0 items-end justify-center overflow-hidden">
                  <RobotMascot className="h-9 w-auto" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-emerald-700">Trợ lý AI</p>
                  <p className="mt-1 text-sm text-emerald-900 leading-relaxed">
                    {feedback.text}
                  </p>
                </div>
              </div>
            )}

            {!feedback ? (
              <div className="mt-4">
                <textarea
                  data-testid="play-input"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Nhập câu trả lời của em…"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-[11px] text-slate-400">
                    {thinking ? "🤖 AI đang nghĩ…" : "Trả lời thật lòng theo cảm xúc của em"}
                  </p>
                  <Button
                    data-testid="play-submit"
                    onClick={handleSubmitAnswer}
                    disabled={!answer.trim() || thinking}
                    className="h-10 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-medium shadow-sm disabled:opacity-50"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Gửi câu trả lời
                  </Button>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFeedback(null);
                    setAnswer("");
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-blue-600 self-start sm:self-auto"
                >
                  ← Trả lời lại
                </button>
                <Button
                  data-testid="play-advance"
                  onClick={handleAdvance}
                  className="h-11 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)]"
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  {activeIdx === total - 1 ? "Hoàn tất hành trình" : "Hoàn thành ải & đi tiếp"}
                </Button>
              </div>
            )}
          </section>
        )}
      </main>

      {showVictory && (
        <VictoryOverlay
          total={total}
          onClose={() => navigate(`/activity/${activity.id}`)}
        />
      )}
    </div>
  );
}

/* ─────────────────────────  Game Track  ───────────────────────── */
const GameTrack = ({ scenarios, activeIdx, completed, walking }) => {
  // compute the avatar's logical x position (after walk it sits at activeIdx;
  // during walking we are still on the previous station then sliding to activeIdx)
  const stepFraction = (idx) =>
    scenarios.length <= 1 ? 0 : idx / (scenarios.length - 1);
  const avatarPct = stepFraction(activeIdx) * 100;
  const filledPct = (completed.size / Math.max(1, scenarios.length - 1)) * 100;

  return (
    <div className="relative pt-2 pb-2">
      {/* dashed background track */}
      <div className="absolute left-5 right-5 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-white ring-1 ring-slate-200" />
      {/* filled portion */}
      <div
        className="absolute left-5 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-[width] duration-700 ease-out"
        style={{ width: `calc((100% - 40px) * ${filledPct / 100})` }}
      />

      {/* stations */}
      <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${scenarios.length}, minmax(0, 1fr))` }}>
        {scenarios.map((s, idx) => {
          const Icon = STATION_ICONS[idx % STATION_ICONS.length];
          const isDone = completed.has(idx);
          const isCurrent = idx === activeIdx;
          const isLocked = !isDone && !isCurrent && idx > activeIdx;
          return (
            <li key={s.id} className="flex flex-col items-center">
              <div
                className={`relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full ring-4 transition-all duration-300 ${
                  isDone
                    ? "bg-gradient-to-br from-emerald-400 to-emerald-600 ring-emerald-100 text-white"
                    : isCurrent
                    ? "bg-gradient-to-br from-blue-400 to-blue-600 ring-blue-100 text-white scale-110"
                    : "bg-slate-100 ring-white text-slate-400"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2.4} />
                ) : (
                  <Icon className="h-6 w-6" strokeWidth={2.2} />
                )}
                {isCurrent && (
                  <span aria-hidden className="absolute inset-0 rounded-full bg-blue-400/30 animate-ping" />
                )}
              </div>
              <p
                className={`mt-2 text-[11px] font-medium tabular-nums ${
                  isLocked ? "text-slate-400" : "text-slate-700"
                }`}
              >
                Ải {idx + 1}
              </p>
            </li>
          );
        })}
      </ol>

      {/* walking avatar */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 transition-[left] duration-[900ms] ease-in-out"
        style={{
          left: `calc(20px + (100% - 40px) * ${avatarPct / 100})`,
        }}
      >
        <div className={`relative -translate-x-1/2 -translate-y-[34px] ${walking ? "play-walk" : ""}`}>
          <RobotMascot className="h-16 w-auto drop-shadow-lg" />
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────  Victory overlay  ───────────────────────── */
const VictoryOverlay = ({ total, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      data-testid="play-victory"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm celebration-fade-in"
    >
      {/* confetti */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-0 w-0">
          {Array.from({ length: 50 }).map((_, i) => {
            const angle = (360 / 50) * i + Math.random() * 7;
            const distance = 240 + Math.random() * 200;
            const rad = (angle * Math.PI) / 180;
            const dx = Math.cos(rad) * distance;
            const dy = Math.sin(rad) * distance;
            const colors = ["#2563EB", "#10B981", "#F59E0B", "#EC4899", "#8B5CF6", "#06B6D4"];
            const color = colors[i % colors.length];
            return (
              <span
                key={i}
                className="confetti-piece"
                style={{
                  background: color,
                  width: 7 + Math.random() * 5,
                  height: (7 + Math.random() * 5) * 0.4,
                  animationDelay: `${Math.random() * 0.2}s`,
                  animationDuration: `${1.5 + Math.random() * 0.8}s`,
                  ["--dx"]: `${dx}px`,
                  ["--dy"]: `${dy}px`,
                  ["--rot"]: `${360 + Math.random() * 540}deg`,
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center ring-1 ring-slate-100 shadow-2xl celebration-pop">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_10px_30px_-8px_rgba(245,158,11,0.6)] celebration-check">
          <Trophy className="h-12 w-12" strokeWidth={2.2} />
        </div>
        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Chinh phục mọi ải!
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Em đã hoàn thành cả {total} ải trong hành trình này. Cố gắng tuyệt vời!
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 ring-1 ring-amber-100">
          <Zap className="h-4 w-4 text-amber-500" />
          <span className="text-xs font-semibold text-amber-700">Năng lượng nạp đầy!</span>
        </div>
        <div className="mt-6">
          <Button
            type="button"
            onClick={onClose}
            className="h-11 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-semibold shadow-sm"
          >
            Về chặng đường
          </Button>
        </div>
      </div>
    </div>
  );
};
