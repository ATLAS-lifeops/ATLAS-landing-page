import { AtlasMark } from "./AtlasMark";
import { i18n, type Lang } from "./i18n";

const consoleCopy = {
  ru: {
    state: "Состояние",
    focus: "Фокус дня",
    plan: "План",
    stateLabels: ["Энергия", "Фокус", "Стресс"],
    focusText: "Один спокойный главный фокус, без перегруза.",
    planItems: [
      "Глубокая работа — 90 мин",
      "Прогулка и обед без экранов",
      "Короткая вечерняя рефлексия",
    ],
    handle: "@atlas_lifeops_bot",
    note: "Telegram · ATLAS Core",
  },
  en: {
    state: "State",
    focus: "Daily focus",
    plan: "Plan",
    stateLabels: ["Energy", "Focus", "Stress"],
    focusText: "One calm primary focus, no overload.",
    planItems: [
      "Deep work — 90 min",
      "Walk and lunch without screens",
      "Short evening reflection",
    ],
    handle: "@atlas_lifeops_bot",
    note: "Telegram · ATLAS Core",
  },
} as const;

export function ChatPreview({ lang }: { lang: Lang }) {
  const c = consoleCopy[lang];
  const tChat = i18n[lang].chat;
  const values = [7, 6, 5];

  return (
    <div
      className="overflow-hidden"
      style={{
        background: "var(--atlas-surface)",
        border: "1px solid var(--atlas-line)",
        borderRadius: "var(--atlas-radius-xl)",
        boxShadow:
          "var(--atlas-shadow-md), inset 0 1px 0 0 var(--atlas-inner-highlight)",
      }}
    >
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "1px solid var(--atlas-line)" }}
      >
        <div className="flex items-center gap-3">
          <AtlasMark size={22} />
          <div>
            <div
              style={{
                fontSize: "var(--atlas-text-sm)",
                fontWeight: 500,
                color: "var(--atlas-text)",
                letterSpacing: "0.01em",
              }}
            >
              ATLAS
            </div>
            <div
              className="atlas-mono"
              style={{
                fontSize: "var(--atlas-text-xs)",
                color: "var(--atlas-text-subtle)",
              }}
            >
              {c.handle}
            </div>
          </div>
        </div>
        <div
          className="atlas-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.22em",
            color: "var(--atlas-text-subtle)",
          }}
        >
          {c.note.toUpperCase()}
        </div>
      </div>

      <div
        className="space-y-3 px-5 py-5"
        style={{ background: "var(--atlas-canvas)" }}
      >
        <div className="flex justify-end">
          <div
            className="max-w-[78%] px-3.5 py-2 atlas-mono"
            style={{
              background: "var(--atlas-graphite)",
              color: "var(--atlas-canvas)",
              borderRadius: 12,
              borderBottomRightRadius: 4,
              fontSize: "var(--atlas-text-xs)",
              letterSpacing: "0.01em",
            }}
          >
            {tChat.user}
          </div>
        </div>

        <ConsoleBlock label={c.state}>
          <div className="grid grid-cols-3 gap-3">
            {c.stateLabels.map((label, i) => (
              <div key={label}>
                <div
                  className="atlas-mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    color: "var(--atlas-text-subtle)",
                  }}
                >
                  {label.toUpperCase()}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "var(--atlas-text-md)",
                      color: "var(--atlas-text)",
                    }}
                  >
                    {values[i]}
                  </span>
                  <span
                    className="atlas-mono"
                    style={{
                      fontSize: 10,
                      color: "var(--atlas-text-subtle)",
                    }}
                  >
                    /10
                  </span>
                </div>
                <div
                  className="mt-1.5 h-[3px] w-full overflow-hidden"
                  style={{
                    background: "var(--atlas-line)",
                    borderRadius: 2,
                  }}
                >
                  <div
                    style={{
                      width: `${values[i] * 10}%`,
                      height: "100%",
                      background:
                        i === 2
                          ? "var(--atlas-text-muted)"
                          : "var(--atlas-graphite)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ConsoleBlock>

        <ConsoleBlock label={c.focus}>
          <div
            style={{
              fontSize: "var(--atlas-text-sm)",
              color: "var(--atlas-text)",
              lineHeight: 1.5,
            }}
          >
            {c.focusText}
          </div>
        </ConsoleBlock>

        <ConsoleBlock label={c.plan}>
          <ul className="space-y-2">
            {c.planItems.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3"
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  color: "var(--atlas-text)",
                  lineHeight: 1.45,
                }}
              >
                <span
                  className="atlas-mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.18em",
                    color: "var(--atlas-text-subtle)",
                    paddingTop: 3,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ConsoleBlock>

        <div
          className="flex items-center gap-2 atlas-mono pt-1"
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            color: "var(--atlas-text-subtle)",
          }}
        >
          <span className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1 w-1 rounded-full atlas-pulse-line"
                style={{
                  background: "var(--atlas-text-subtle)",
                  animationDelay: `${i * 0.25}s`,
                }}
              />
            ))}
          </span>
          {tChat.typing.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

function ConsoleBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="px-4 py-3"
      style={{
        background: "var(--atlas-surface)",
        border: "1px solid var(--atlas-line)",
        borderRadius: "var(--atlas-radius-md)",
        boxShadow: "inset 0 1px 0 0 var(--atlas-inner-highlight)",
      }}
    >
      <div
        className="atlas-mono mb-2 flex items-center gap-2"
        style={{
          fontSize: 10,
          letterSpacing: "0.22em",
          color: "var(--atlas-text-subtle)",
        }}
      >
        <span
          className="h-1 w-1 rotate-45"
          style={{ background: "var(--atlas-electric)" }}
        />
        {label.toUpperCase()}
      </div>
      {children}
    </div>
  );
}
