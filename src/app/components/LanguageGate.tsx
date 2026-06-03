import { ArrowRight } from "lucide-react";
import { AtlasMark } from "./AtlasMark";
import { LanguageGraph } from "./LanguageGraph";
import { i18n, type Lang } from "./i18n";

type Props = { onSelect: (lang: Lang) => void };

export function LanguageGate({ onSelect }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: "var(--atlas-canvas)",
      }}
    >
      <LanguageGraph />
      <div
        className="relative atlas-glass mx-6 w-full max-w-[560px] px-10 py-12 text-center"
        style={{ boxShadow: "var(--atlas-shadow-glow)" }}
      >
        <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
          <div
            className="absolute inset-0 rounded-full atlas-core-pulse"
            style={{
              background:
                "radial-gradient(circle, var(--atlas-glow-soft) 0%, transparent 70%)",
            }}
          />
          <div
            className="relative flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              border: "1px solid var(--atlas-line-strong)",
              background: "var(--atlas-surface)",
            }}
          >
            <AtlasMark size={72} glow />
          </div>
        </div>

        <div
          className="mt-4"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--atlas-text-xs)",
            letterSpacing: "0.22em",
            color: "var(--atlas-text-subtle)",
          }}
        >
          ATLAS · CORE
        </div>

        <h2
          className="mt-6"
          style={{
            fontSize: "var(--atlas-text-xl)",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "var(--atlas-text)",
          }}
        >
          {i18n.en.gate.title} · {i18n.ru.gate.title}
        </h2>
        <p
          className="mt-3"
          style={{
            fontSize: "var(--atlas-text-base)",
            color: "var(--atlas-text-muted)",
            maxWidth: 380,
            margin: "12px auto 0",
          }}
        >
          {i18n.en.gate.subtitle}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {(["ru", "en"] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => onSelect(l)}
              className="group relative flex items-center justify-between px-5 py-4 transition-all hover:-translate-y-px"
              style={{
                background: "var(--atlas-surface)",
                border: "1px solid var(--atlas-line-strong)",
                borderRadius: "var(--atlas-radius-md)",
                color: "var(--atlas-text)",
                fontSize: "var(--atlas-text-md)",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "var(--atlas-shadow-glow)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "var(--atlas-electric)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "var(--atlas-shadow-sm)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "var(--atlas-line-strong)";
              }}
            >
              <span className="flex items-center gap-3">
                <span
                  className="atlas-mono"
                  style={{
                    fontSize: "var(--atlas-text-xs)",
                    color: "var(--atlas-text-subtle)",
                  }}
                >
                  {l === "ru" ? "01" : "02"}
                </span>
                {l === "ru" ? i18n.ru.gate.ru : i18n.en.gate.en}
              </span>
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
                style={{ color: "var(--atlas-electric)" }}
              />
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
