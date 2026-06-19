import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  LogOut,
  Send,
  Sparkles,
  GraduationCap,
  Bot,
  CheckCircle2,
  RefreshCcw,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { VinLifeSkillLogo } from "@/components/VinLifeSkillLogo";
import { RobotMascot } from "@/components/RobotMascot";
import { ACTIVITY_DETAILS } from "@/constants/activityData";

const USER = { initials: "NA", name: "Nguyễn An", role: "Học sinh" };

/* Suggestion chips shown above the input on first turn. */
const SUGGESTIONS = [
  "Em sẽ từ chối lịch sự nhưng dứt khoát.",
  "Em cần một chút thời gian để suy nghĩ.",
  "Em sẽ nói rõ lý do với bạn.",
];

/* Mock seed conversation when scenario is opened. */
const seedMessages = (scenario) => [
  {
    role: "ai",
    text: `Chào An! Mình là trợ lý AI. Hôm nay chúng ta cùng luyện tập "${scenario.title}" nhé.`,
    time: "10:01",
  },
  {
    role: "ai",
    text: scenario.desc,
    time: "10:01",
  },
  {
    role: "ai",
    text: "Trong tình huống này, em sẽ phản ứng như thế nào? Hãy chia sẻ suy nghĩ của em nhé.",
    time: "10:02",
  },
];

/* Lightweight mock AI reply — pretends to think then responds. */
const mockReplyFor = (userText) => {
  const trimmed = userText.trim();
  if (!trimmed) return "Em có thể chia sẻ thêm một chút được không?";
  if (trimmed.length < 12) {
    return "Đó là một khởi đầu tốt. Em có thể giải thích rõ hơn vì sao em chọn cách này không?";
  }
  const positive = ["lịch sự", "tôn trọng", "thẳng thắn", "thật lòng", "không"];
  const matched = positive.some((p) => trimmed.toLowerCase().includes(p));
  if (matched) {
    return "Rất tốt! Cách em đưa ra vừa rõ ràng vừa giữ được tình cảm với người kia. Em thử nghĩ xem nếu bạn ấy năn nỉ thêm, em sẽ phản ứng ra sao?";
  }
  return "Cảm ơn chia sẻ của em. Mình muốn cùng em phân tích sâu hơn: điều quan trọng nhất em muốn giữ trong tình huống này là gì?";
};

/* ─────────────  Page  ───────────── */
export default function Chat() {
  const { id, scenarioId } = useParams();
  const navigate = useNavigate();
  const activity = ACTIVITY_DETAILS[id];
  const scenario = activity?.scenarios.find((s) => String(s.id) === String(scenarioId));

  const [messages, setMessages] = useState(() => (scenario ? seedMessages(scenario) : []));
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  // auto-scroll to newest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  // focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const isCompleted = scenario?.status === "completed";

  const send = (text) => {
    const value = (text ?? draft).trim();
    if (!value || thinking) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    setMessages((prev) => [...prev, { role: "user", text: value, time: stamp }]);
    setDraft("");
    setThinking(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: mockReplyFor(value), time: stamp },
      ]);
      setThinking(false);
    }, 900 + Math.random() * 700);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const showSuggestions = useMemo(
    () => messages.filter((m) => m.role === "user").length === 0 && !thinking,
    [messages, thinking]
  );

  if (!activity || !scenario) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] text-slate-700">
        <div className="text-center">
          <p className="text-lg font-semibold">Không tìm thấy tình huống</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-3 text-sm text-blue-600 hover:underline"
          >
            ← Quay lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="chat-page"
      className="min-h-screen bg-[#F4F7FB] font-sans antialiased text-slate-900"
    >
      {/* Header */}
      <header className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75 border-b border-slate-100">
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

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <Link
          to={`/activity/${activity.id}`}
          data-testid="chat-back-link"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {activity.title}
        </Link>

        {/* Body grid */}
        <div className="mt-3 grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
          {/* Scenario context (sticky on desktop) */}
          <aside
            data-testid="chat-scenario-card"
            className="rounded-2xl bg-white p-5 ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] lg:sticky lg:top-24 lg:self-start"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-100">
                {activity.classCode}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 ring-1 ring-indigo-100">
                <Sparkles className="h-3 w-3" />
                {activity.skill}
              </span>
            </div>

            <p className="mt-3 text-xs font-medium uppercase tracking-wider text-slate-400">
              {scenario.title}
            </p>
            <h2 className="mt-1 text-lg font-semibold leading-snug text-slate-900">
              {activity.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {scenario.desc}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
              <GraduationCap className="h-4 w-4 text-blue-500" />
              {activity.teacher}
            </div>

            {isCompleted && (
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 ring-1 ring-emerald-100">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-xs font-semibold text-emerald-700">
                  Tình huống này đã hoàn thành — em đang xem lại
                </span>
              </div>
            )}

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 ring-1 ring-amber-100">
              <Lightbulb className="h-4 w-4 mt-0.5 text-amber-500 shrink-0" />
              <p className="text-[11px] leading-relaxed text-amber-800">
                Gợi ý: trả lời thật lòng theo cảm xúc của em. Không có câu trả lời đúng tuyệt đối.
              </p>
            </div>
          </aside>

          {/* Chat panel */}
          <section
            data-testid="chat-panel"
            className="flex flex-col rounded-2xl bg-white ring-1 ring-slate-100 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] overflow-hidden"
            style={{ minHeight: "calc(100vh - 220px)" }}
          >
            {/* chat header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#10B981] text-white shadow-sm">
                  <Bot className="h-4 w-4" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-slate-900">Trợ lý VinLifeSkill</p>
                  <p className="text-[11px] text-slate-500">Đang trực tuyến</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMessages(seedMessages(scenario))}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors"
              >
                <RefreshCcw className="h-3.5 w-3.5" />
                Bắt đầu lại
              </button>
            </div>

            {/* messages */}
            <div
              data-testid="chat-messages"
              className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4 bg-gradient-to-b from-slate-50/50 to-transparent"
            >
              {messages.map((m, i) => (
                <MessageBubble key={i} message={m} />
              ))}
              {thinking && <TypingIndicator />}
              <div ref={endRef} />
            </div>

            {/* suggestions */}
            {showSuggestions && (
              <div
                data-testid="chat-suggestions"
                className="border-t border-slate-100 bg-white px-4 sm:px-6 py-3 flex flex-wrap gap-2"
              >
                <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 w-full">
                  Gợi ý nhanh
                </span>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-blue-100 hover:bg-blue-100 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* input */}
            <form
              data-testid="chat-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="border-t border-slate-100 bg-white px-4 sm:px-6 py-4"
            >
              <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-blue-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                <textarea
                  ref={inputRef}
                  data-testid="chat-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  placeholder={isCompleted ? "Xem lại cuộc hội thoại…" : "Nhập câu trả lời của em…"}
                  disabled={isCompleted}
                  className="flex-1 resize-none bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400 max-h-32 py-1.5 disabled:cursor-not-allowed disabled:text-slate-500"
                />
                <Button
                  data-testid="chat-send-button"
                  type="submit"
                  disabled={!draft.trim() || thinking || isCompleted}
                  className="h-9 px-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] text-white font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                  <span className="ml-1.5 hidden sm:inline">Gửi</span>
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                Nhấn Enter để gửi • Shift + Enter để xuống dòng
              </p>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}

/* ─────────────  Sub-components  ───────────── */
const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";
  return (
    <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <span className="relative inline-flex h-8 w-8 shrink-0 items-end justify-center overflow-hidden">
          <RobotMascot className="h-9 w-auto" />
        </span>
      )}
      <div
        data-testid={`chat-message-${message.role}`}
        className={`group relative max-w-[78%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isUser
            ? "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white rounded-br-md"
            : "bg-white text-slate-800 ring-1 ring-slate-100 rounded-bl-md"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
        <span
          className={`mt-1 block text-[10px] tabular-nums ${
            isUser ? "text-white/70" : "text-slate-400"
          }`}
        >
          {message.time}
        </span>
      </div>
      {isUser && (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2DD4BF] to-[#10B981] text-[11px] font-semibold text-white shadow-sm">
          {USER.initials}
        </span>
      )}
    </div>
  );
};

const TypingIndicator = () => (
  <div data-testid="chat-typing" className="flex items-end gap-2">
    <span className="relative inline-flex h-8 w-8 shrink-0 items-end justify-center overflow-hidden">
      <RobotMascot className="h-9 w-auto" />
    </span>
    <div className="rounded-2xl rounded-bl-md bg-white px-4 py-3 ring-1 ring-slate-100 shadow-sm">
      <span className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" />
      </span>
    </div>
  </div>
);
