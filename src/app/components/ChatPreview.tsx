import {
  ArrowLeft,
  CheckCheck,
  Mic,
  MoreVertical,
  Paperclip,
  Send,
} from "lucide-react";
import { AtlasMark } from "./AtlasMark";
import { i18n, type Lang } from "./i18n";
import { LanguageGraph } from "./LanguageGraph";

const telegramCopy = {
  ru: {
    online: "в сети",
    date: "Сегодня",
    focus: "Фокус дня",
    accepted: "Принял check-in. Собираю день под реальное состояние.",
    stateLabels: ["Энергия", "Фокус", "Стресс"],
    focusText: "Один спокойный главный фокус, без перегруза.",
    planItems: [
      "Глубокая работа — 90 мин",
      "Прогулка и обед без экранов",
      "Короткая вечерняя рефлексия",
    ],
    handle: "@atlaslifeops",
    placeholder: "Сообщение",
    timeUser: "09:12",
    timeBot: "09:13",
  },
  en: {
    online: "online",
    date: "Today",
    focus: "Daily focus",
    accepted: "Check-in received. Shaping the day around your real state.",
    stateLabels: ["Energy", "Focus", "Stress"],
    focusText: "One calm primary focus, no overload.",
    planItems: [
      "Deep work — 90 min",
      "Walk and lunch without screens",
      "Short evening reflection",
    ],
    handle: "@atlaslifeops",
    placeholder: "Message",
    timeUser: "09:12",
    timeBot: "09:13",
  },
} as const;

export function ChatPreview({ lang }: { lang: Lang }) {
  const c = telegramCopy[lang];
  const tChat = i18n[lang].chat;
  const values = [7, 6, 5];

  return (
    <div
      className="relative overflow-hidden p-3 sm:p-4"
      style={{
        background:
          "linear-gradient(150deg, #77b8f2 0%, #48a0e8 42%, #2580d8 100%)",
        border: "1px solid rgba(255,255,255,0.46)",
        borderRadius: "var(--atlas-radius-xl)",
        boxShadow:
          "0 28px 70px rgba(21, 118, 202, 0.28), inset 0 1px 0 0 rgba(255,255,255,0.35)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      >
        <LanguageGraph />
      </div>
      <div
        className="relative z-10 mx-auto overflow-hidden"
        style={{
          maxWidth: 500,
          background: "#f3f7fb",
          borderRadius: 22,
          boxShadow: "0 18px 45px rgba(24, 73, 118, 0.18)",
        }}
      >
        <div
          className="flex items-center justify-between gap-3 px-3.5 py-3 sm:px-4"
          style={{
            background: "linear-gradient(180deg, #5aa1dd 0%, #438ecc 100%)",
            color: "#fff",
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <ArrowLeft size={18} className="flex-shrink-0" />
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
              style={{
                background: "rgba(255,255,255,0.96)",
                color: "#247bc1",
              }}
            >
              <AtlasMark size={22} variant="light" />
            </div>
            <div className="min-w-0">
              <div
                className="truncate"
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  fontWeight: 600,
                  letterSpacing: "0.01em",
                }}
              >
                ATLAS
              </div>
              <div
                className="truncate"
                style={{
                  fontSize: "var(--atlas-text-xs)",
                  color: "rgba(255,255,255,0.78)",
                }}
              >
                {c.online} · {c.handle}
              </div>
            </div>
          </div>
          <MoreVertical size={18} className="flex-shrink-0" />
        </div>

        <div
          className="space-y-3 px-3.5 py-4 sm:px-4"
          style={{
            background:
              "radial-gradient(circle at 18% 12%, rgba(255,255,255,0.62), transparent 26%), linear-gradient(135deg, #e8f2fb 0%, #d7e9f6 100%)",
          }}
        >
          <div className="flex justify-center">
            <div
              className="px-3 py-1"
              style={{
                background: "rgba(91, 129, 160, 0.22)",
                color: "#fff",
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 600,
                textShadow: "0 1px 1px rgba(35, 83, 124, 0.2)",
              }}
            >
              {c.date}
            </div>
          </div>

          <div className="flex justify-end">
            <div
              className="max-w-[86%] rounded-2xl px-3.5 py-2"
              style={{
                background: "#d9fdd3",
                color: "#101820",
                borderBottomRightRadius: 5,
                boxShadow: "0 1px 1px rgba(43, 82, 50, 0.12)",
              }}
            >
              <div
                className="atlas-mono"
                style={{ fontSize: "var(--atlas-text-xs)", lineHeight: 1.45 }}
              >
                {tChat.user}
              </div>
              <div
                className="mt-1 flex items-center justify-end gap-1"
                style={{ color: "#4f9b62", fontSize: 10 }}
              >
                {c.timeUser}
                <CheckCheck size={13} />
              </div>
            </div>
          </div>

          <div className="flex justify-start">
            <div
              className="max-w-[92%] rounded-2xl px-3.5 py-3"
              style={{
                background: "#fff",
                color: "#101820",
                borderBottomLeftRadius: 5,
                boxShadow: "0 1px 2px rgba(34, 73, 110, 0.14)",
              }}
            >
              <div style={{ fontSize: "var(--atlas-text-sm)", lineHeight: 1.45 }}>
                {c.accepted}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {c.stateLabels.map((label, i) => (
                  <MetricPill
                    key={label}
                    label={label}
                    value={values[i]}
                    muted={i === 2}
                  />
                ))}
              </div>
              <div
                className="mt-3 rounded-xl px-3 py-2"
                style={{ background: "#f2f7fb" }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#3487c9",
                  }}
                >
                  {c.focus}
                </div>
                <div
                  className="mt-1"
                  style={{ fontSize: "var(--atlas-text-sm)", lineHeight: 1.45 }}
                >
                  {c.focusText}
                </div>
              </div>
              <div className="mt-3 space-y-1.5">
                {c.planItems.map((item, i) => (
                  <div
                    key={item}
                    className="flex items-start gap-2"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      lineHeight: 1.4,
                    }}
                  >
                    <span style={{ color: "#34a0e6", fontWeight: 700 }}>
                      {i + 1}.
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div
                className="mt-2 text-right"
                style={{ color: "#8fa4b4", fontSize: 10 }}
              >
                {c.timeBot}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <div
              className="flex min-w-0 flex-1 items-center gap-2 rounded-full px-3 py-2.5"
              style={{
                background: "#fff",
                color: "#8a9ba8",
                boxShadow: "0 1px 2px rgba(34, 73, 110, 0.1)",
              }}
            >
              <Paperclip size={16} className="flex-shrink-0" />
              <span className="min-w-0 flex-1 truncate" style={{ fontSize: 13 }}>
                {c.placeholder}
              </span>
              <Mic size={16} className="flex-shrink-0" />
            </div>
            <div
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full"
              style={{ background: "#40a7e3", color: "#fff" }}
            >
              <Send size={16} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricPill({
  label,
  value,
  muted,
}: {
  label: string;
  value: number;
  muted?: boolean;
}) {
  return (
    <div
      className="rounded-xl px-2.5 py-2"
      style={{
        background: muted ? "#f7f2f1" : "#eef7fd",
        border: `1px solid ${muted ? "#eeddd8" : "#d7ebfa"}`,
      }}
    >
      <div
        style={{
          fontSize: 10,
          color: muted ? "#b56c5c" : "#3188c8",
          fontWeight: 600,
        }}
      >
        {label}
      </div>
      <div className="mt-1 flex items-baseline gap-1">
        <span
          className="atlas-mono"
          style={{ fontSize: 16, color: "#111820", lineHeight: 1 }}
        >
          {value}
        </span>
        <span style={{ fontSize: 10, color: "#94a4b2" }}>/10</span>
      </div>
    </div>
  );
}
