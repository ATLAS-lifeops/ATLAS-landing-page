import { Fragment, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  Sun,
  Moon,
  Copy,
  Check,
  Github,
  Send,
  BookOpen,
} from "lucide-react";
import heroBackground from "../assets/Background.png";
import compasImage from "../assets/Compas.png";
import checkMarkImage from "../assets/CheckMark.png";
import lotusImage from "../assets/Lotus.png";
import notePadImage from "../assets/Notepad.png";
import faviconBlack from "../assets/faviconBlack.ico";
import faviconWhite from "../assets/faviconWhite.ico";
import img1 from "../assets/showcase/image-1.png";
import img2 from "../assets/showcase/image-2.png";
import img3 from "../assets/showcase/image-3.png";
import img4 from "../assets/showcase/image-4.png";
import { AtlasMark } from "./components/AtlasMark";
import { DiamondNetwork } from "./components/DiamondNetwork";
import { LanguageGate } from "./components/LanguageGate";
import { LanguageGraph } from "./components/LanguageGraph";
import { ChatPreview } from "./components/ChatPreview";
import { AgentsNetwork } from "./components/AgentsNetwork";
import { ProductLoop } from "./components/ProductLoop";
import { i18n, type Lang } from "./components/i18n";

const GITHUB_URL = "https://github.com/ATLAS-lifeops/ATLAS";
const TELEGRAM_URL = "https://t.me/atlaslifeops";
const LANG_STORAGE_KEY = "atlas-lang";

type Theme = "light" | "dark";

function isLang(value: string | null): value is Lang {
  return value === "ru" || value === "en";
}

function getScheduledTheme(now = new Date()): Theme {
  const hour = now.getHours();
  return hour >= 8 && hour < 19 ? "light" : "dark";
}

function getMsUntilNextThemeChange(now = new Date()) {
  const next = new Date(now);
  const hour = now.getHours();

  if (hour < 8) {
    next.setHours(8, 0, 0, 0);
  } else if (hour < 19) {
    next.setHours(19, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(8, 0, 0, 0);
  }

  return Math.max(1000, next.getTime() - now.getTime());
}

function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(getScheduledTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    let favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = theme === "dark" ? faviconWhite : faviconBlack;
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let timeoutId: number;

    const syncTheme = () => {
      setTheme(getScheduledTheme());
      timeoutId = window.setTimeout(syncTheme, getMsUntilNextThemeChange());
    };

    syncTheme();
    return () => window.clearTimeout(timeoutId);
  }, []);

  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

function ThemeToggle({
  theme,
  toggle,
}: {
  theme: Theme;
  toggle: () => void;
}) {
  return (
    <button
      onClick={toggle}
      aria-label="toggle theme"
      aria-pressed={theme === "dark"}
      className="group relative inline-flex h-[42px] w-[92px] items-center justify-between px-3 transition-all hover:-translate-y-px"
      style={{
        border: "1px solid color-mix(in oklab, var(--atlas-line-strong) 72%, var(--atlas-electric) 28%)",
        borderRadius: 999,
        background:
          theme === "dark"
            ? "linear-gradient(135deg, color-mix(in oklab, var(--atlas-surface-2) 82%, var(--atlas-cyan) 18%), var(--atlas-surface))"
            : "linear-gradient(135deg, color-mix(in oklab, var(--atlas-surface) 86%, var(--atlas-electric) 14%), var(--atlas-surface-2))",
        color: "var(--atlas-text)",
        boxShadow:
          "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight), 0 0 24px color-mix(in oklab, var(--atlas-cyan) 10%, transparent)",
      }}
    >
      <Sun
        size={16}
        style={{
          color:
            theme === "dark" ? "var(--atlas-text-subtle)" : "var(--atlas-electric)",
          zIndex: 2,
        }}
      />
      <Moon
        size={16}
        style={{
          color: theme === "dark" ? "var(--atlas-cyan)" : "var(--atlas-text-subtle)",
          zIndex: 2,
        }}
      />
      <span
        className="absolute top-1 flex h-[34px] w-[34px] items-center justify-center rounded-full transition-transform duration-300"
        style={{
          left: 4,
          transform: theme === "dark" ? "translateX(48px)" : "translateX(0)",
          background:
            theme === "dark"
              ? "var(--atlas-graphite-soft)"
              : "var(--atlas-canvas)",
          border: "1px solid var(--atlas-line)",
          boxShadow:
            "0 8px 18px rgba(10, 12, 16, 0.14), inset 0 1px 0 0 var(--atlas-inner-highlight)",
        }}
      />
    </button>
  );
}

function PrimaryButton({
  children,
  href,
  icon,
  showArrow = true,
}: {
  children: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  showArrow?: boolean;
}) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex min-h-[56px] items-center gap-3 px-7 py-3.5 transition-all hover:-translate-y-px hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--atlas-cyan)_38%,transparent),0_0_32px_color-mix(in_oklab,var(--atlas-cyan)_30%,transparent),0_18px_42px_rgba(10,12,16,0.18)]"
      style={{
        background: "var(--atlas-graphite)",
        color: "var(--atlas-canvas)",
        borderRadius: 999,
        fontSize: "var(--atlas-text-base)",
        fontWeight: 600,
        letterSpacing: "0.01em",
        boxShadow:
          "var(--atlas-shadow-md), inset 0 1px 0 0 rgba(255,255,255,0.08)",
      }}
    >
      {icon}
      {children}
      {showArrow && <ArrowRight size={18} />}
    </a>
  );
}

function GhostButton({
  children,
  href,
  icon,
}: {
  children: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="inline-flex min-h-[56px] items-center gap-3 px-7 py-3.5 transition-all hover:-translate-y-px hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--atlas-electric)_28%,transparent),0_0_28px_color-mix(in_oklab,var(--atlas-cyan)_22%,transparent),0_14px_34px_rgba(10,12,16,0.12)]"
      style={{
        background: "var(--atlas-surface)",
        color: "var(--atlas-text)",
        border: "1px solid var(--atlas-line-strong)",
        borderRadius: 999,
        fontSize: "var(--atlas-text-base)",
        fontWeight: 600,
      }}
    >
      {icon}
      {children}
    </a>
  );
}

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div
      className="atlas-mono flex items-center gap-3"
      style={{
        fontSize: "var(--atlas-text-base)",
        fontWeight: 650,
        letterSpacing: "0.22em",
        color: "var(--atlas-text-subtle)",
      }}
    >
      <span style={{ color: "var(--atlas-electric)" }}>{index}</span>
      <span
        className="h-px w-10"
        style={{ background: "var(--atlas-line-strong)" }}
      />
      {label}
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: "clamp(26px, 3.4vw, 38px)",
        fontWeight: 500,
        letterSpacing: "-0.015em",
        lineHeight: 1.18,
        color: "var(--atlas-text)",
      }}
    >
      {children}
    </h2>
  );
}

function CopyCode({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div
      style={{
        background: "#121821",
        color: "var(--atlas-canvas)",
        borderRadius: "var(--atlas-radius-md)",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow:
          "0 12px 28px rgba(10,12,16,0.10), inset 0 1px 0 0 rgba(255,255,255,0.05)",
        overflow: "hidden",
      }}
    >
      <div
        className="atlas-mono flex items-center justify-between gap-2 px-3 py-1.5"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          fontSize: 10,
          letterSpacing: "0.22em",
          color: "rgba(255,255,255,0.52)",
        }}
      >
        <span className="flex items-center gap-2">
          <span className="flex gap-1">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.18)" }}
            />
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.18)" }}
            />
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: "rgba(255,255,255,0.18)" }}
            />
          </span>
          {label}
        </span>
        <button
          onClick={() => {
            navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          aria-label="copy"
          className="transition-opacity hover:opacity-100"
          style={{ opacity: 0.6, color: "var(--atlas-canvas)" }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
        </button>
      </div>
      <div
        className="atlas-mono flex items-center gap-2 overflow-x-auto whitespace-nowrap px-3 py-3"
        style={{ fontSize: "var(--atlas-text-xs)", color: "rgba(255,255,255,0.88)" }}
      >
        <span style={{ color: "var(--atlas-cyan)" }}>$</span>
        <span>{code}</span>
      </div>
    </div>
  );
}

function LaunchRouteArrows() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <marker
          id="launch-arrow-head"
          markerWidth="7"
          markerHeight="7"
          refX="6"
          refY="3.5"
          orient="auto"
        >
          <path
            d="M0 0 L7 3.5 L0 7"
            fill="none"
            stroke="var(--atlas-cyan)"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>
      {[
        "M32 15 H68",
        "M75 25 V39",
        "M68 50 H32",
        "M25 60 V74",
        "M32 85 H68",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="color-mix(in oklab, var(--atlas-text-muted) 62%, var(--atlas-electric) 38%)"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.34"
          markerEnd="url(#launch-arrow-head)"
        />
      ))}
      {[
        "M32 15 H68",
        "M75 25 V39",
        "M68 50 H32",
        "M25 60 V74",
        "M32 85 H68",
      ].map((d, i) => (
        <path
          key={`signal-${i}`}
          className="atlas-launch-route-signal"
          style={{ animationDelay: `${i * 0.72}s` }}
          d={d}
          fill="none"
          stroke="color-mix(in oklab, var(--atlas-cyan) 72%, var(--atlas-electric) 28%)"
          strokeWidth="1.05"
          strokeLinecap="round"
          pathLength="100"
        />
      ))}
    </svg>
  );
}

function MobileLaunchArrow() {
  return (
    <div className="flex justify-center py-3" aria-hidden="true">
      <ArrowDown
        className="atlas-launch-mobile-arrow"
        size={18}
        style={{ color: "color-mix(in oklab, var(--atlas-text-muted) 70%, var(--atlas-electric) 30%)", opacity: 0.45 }}
      />
    </div>
  );
}

function SetupPreview({ lang }: { lang: Lang }) {
  const labels =
    lang === "ru"
      ? ["Bot Token", "Username", "Mode"]
      : ["Bot Token", "Username", "Mode"];
  return (
    <div
      className="grid gap-2 p-3"
      style={{
        background: "var(--atlas-surface-2)",
        border: "1px solid var(--atlas-line)",
        borderRadius: "var(--atlas-radius-md)",
        boxShadow: "inset 0 1px 0 0 var(--atlas-inner-highlight)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className="atlas-mono"
          style={{ fontSize: 10, color: "var(--atlas-text-subtle)" }}
        >
          {labels[0]}
        </span>
        <span className="atlas-mono" style={{ fontSize: "var(--atlas-text-xs)" }}>
          •••••••••
        </span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span
          className="atlas-mono"
          style={{ fontSize: 10, color: "var(--atlas-text-subtle)" }}
        >
          {labels[1]}
        </span>
        <span className="atlas-mono" style={{ fontSize: "var(--atlas-text-xs)" }}>
          @...
        </span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span
          className="atlas-mono"
          style={{ fontSize: 10, color: "var(--atlas-text-subtle)" }}
        >
          {labels[2]}
        </span>
        <span
          className="atlas-mono inline-flex overflow-hidden"
          style={{
            border: "1px solid var(--atlas-line-strong)",
            borderRadius: 999,
            fontSize: 10,
            color: "var(--atlas-text-muted)",
          }}
        >
          <span className="px-2 py-1" style={{ background: "var(--atlas-electric-soft)", color: "var(--atlas-electric)" }}>
            Polling
          </span>
          <span className="px-2 py-1">Webhook</span>
        </span>
      </div>
    </div>
  );
}

function ReadyPreview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className="atlas-mono px-3 py-1.5"
        style={{
          background: "var(--atlas-canvas-2)",
          border: "1px solid var(--atlas-line)",
          borderRadius: 999,
          color: "var(--atlas-text)",
          fontSize: "var(--atlas-text-xs)",
        }}
      >
        /start
      </span>
    </div>
  );
}

function LaunchStepCard({
  step,
  title,
  body,
  lang,
}: {
  step: number;
  title: string;
  body: string;
  lang: Lang;
}) {
  const isCmd =
    body.startsWith("git ") ||
    body.startsWith("cd ") ||
    body.startsWith("docker ") ||
    body.startsWith("http");
  return (
    <div
      className="relative z-10 flex min-h-[188px] flex-col gap-5 px-6 py-6"
      style={{
        background: "var(--atlas-surface)",
        border: "1px solid var(--atlas-line)",
        borderRadius: "var(--atlas-radius-lg)",
        boxShadow:
          "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
      }}
    >
      <div className="flex items-center gap-3">
        <span
          className="atlas-mono flex h-6 items-center justify-center px-2"
          style={{
            background: "var(--atlas-canvas-2)",
            border: "1px solid var(--atlas-line)",
            borderRadius: 999,
            fontSize: 10,
            letterSpacing: "0.2em",
            color: "var(--atlas-text-subtle)",
          }}
        >
          STEP {String(step + 1).padStart(2, "0")}
        </span>
        <div
          style={{
            fontSize: "var(--atlas-text-lg)",
            fontWeight: 500,
            color: "var(--atlas-text)",
          }}
        >
          {title}
        </div>
      </div>
      {step === 4 ? (
        <SetupPreview lang={lang} />
      ) : step === 5 ? (
        <>
          <div
            style={{
              fontSize: "var(--atlas-text-sm)",
              color: "var(--atlas-text-muted)",
              lineHeight: 1.5,
            }}
          >
            {body}
          </div>
          <ReadyPreview />
        </>
      ) : isCmd ? (
        <CopyCode
          code={body}
          label={
            body.startsWith("http")
              ? "URL"
              : lang === "ru"
                ? "Терминал"
                : "Terminal"
          }
        />
      ) : (
        <div
          style={{
            fontSize: "var(--atlas-text-sm)",
            color: "var(--atlas-text-muted)",
            lineHeight: 1.5,
          }}
        >
          {body}
        </div>
      )}
    </div>
  );
}

function LaunchCTA() {
  return (
    <div className="mt-12 flex flex-col items-center md:mt-14">
      <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center sm:justify-center sm:gap-4">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-16 w-full items-center justify-center gap-3 px-10 transition-all hover:-translate-y-px hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--atlas-cyan)_42%,transparent),0_0_38px_color-mix(in_oklab,var(--atlas-cyan)_32%,transparent),0_20px_48px_rgba(10,12,16,0.22)] sm:w-[260px]"
          style={{
            background: "var(--atlas-launch-telegram-bg)",
            color: "#F7F8FB",
            borderRadius: 999,
            fontSize: "var(--atlas-text-base)",
            fontWeight: 600,
            letterSpacing: "0.01em",
            border: "1px solid var(--atlas-launch-telegram-border)",
            boxShadow: "var(--atlas-launch-telegram-shadow)",
          }}
        >
          <Send size={18} />
          <span>Telegram</span>
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-16 w-full items-center justify-center gap-3 px-10 transition-all hover:-translate-y-px hover:shadow-[0_0_0_1px_color-mix(in_oklab,var(--atlas-electric)_26%,transparent),0_0_34px_color-mix(in_oklab,var(--atlas-cyan)_20%,transparent),0_18px_42px_rgba(10,12,16,0.14)] sm:w-[260px]"
          style={{
            background: "var(--atlas-surface-elevated)",
            color: "var(--atlas-text)",
            border: "1px solid var(--atlas-line-strong)",
            borderRadius: 999,
            fontSize: "var(--atlas-text-base)",
            fontWeight: 600,
            boxShadow:
              "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <Github size={18} />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [lang, setLang] = useState<Lang | null>(() => {
    if (typeof window === "undefined") return null;
    const cachedLang = window.localStorage.getItem(LANG_STORAGE_KEY);

    if (isLang(cachedLang)) return cachedLang;
    if (cachedLang) window.localStorage.removeItem(LANG_STORAGE_KEY);
    return null;
  });

  const choose = (l: Lang) => {
    setLang(l);
    window.localStorage.setItem(LANG_STORAGE_KEY, l);
  };

  if (!lang) return <LanguageGate onSelect={choose} />;

  const t = i18n[lang];
  const howStepImages = [checkMarkImage, notePadImage, lotusImage] as const;
  const launchDesktopOrder = [0, 1, 3, 2, 4, 5] as const;

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden"
      style={{ background: "var(--atlas-canvas)", color: "var(--atlas-text)" }}
    >
      <header
        className="sticky top-3 z-40 px-4"
        style={{
          background: "transparent",
        }}
      >
        <div
          className="mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-5 py-3.5 md:px-6"
          style={{
            background: "var(--atlas-surface-elevated)",
            border: "1px solid var(--atlas-line)",
            borderRadius: 999,
            boxShadow:
              "var(--atlas-shadow-md), inset 0 1px 0 0 var(--atlas-inner-highlight)",
            backdropFilter: "blur(18px) saturate(150%)",
            WebkitBackdropFilter: "blur(18px) saturate(150%)",
          }}
        >
          <a href="#top" className="flex items-center gap-3.5">
            <AtlasMark size={38} />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.04em",
              }}
            >
              ATLAS
            </span>
          </a>
          <div className="flex items-center gap-3">
            <nav
              className="mr-5 hidden items-center gap-5 lg:flex"
            >
              {[
                ["#context", t.nav.context],
                ["#product", t.nav.product],
                ["#how", t.nav.howItWorks],
                ["#for-whom", t.nav.forWhom],
                ["#agents", t.nav.agents],
                ["#launch", t.nav.launch],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  style={{
                    fontSize: "var(--atlas-text-md)",
                    color: "var(--atlas-text-muted)",
                    fontWeight: 500,
                  }}
                  className="py-2 transition-colors hover:text-[var(--atlas-text)]"
                >
                  {label}
                </a>
              ))}
            </nav>
            <ThemeToggle theme={theme} toggle={toggleTheme} />
          </div>
        </div>
      </header>

      <section id="top" className="relative">
        <div
          className="absolute inset-x-0 -top-24 bottom-0 overflow-hidden rounded-b-[36px] md:rounded-b-[56px]"
          style={{
            backgroundImage: `linear-gradient(90deg, color-mix(in oklab, var(--atlas-canvas) 76%, transparent) 0%, color-mix(in oklab, var(--atlas-canvas) 44%, transparent) 46%, color-mix(in oklab, var(--atlas-canvas) 12%, transparent) 100%), url(${heroBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
            filter: "saturate(1.22) contrast(1.05)",
            boxShadow: "0 28px 80px rgba(10, 12, 16, 0.08)",
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 opacity-45">
            <LanguageGraph />
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[-96px] h-[320px] rounded-b-[36px] md:rounded-b-[56px]"
          style={{
            background:
              "linear-gradient(90deg, color-mix(in oklab, var(--atlas-electric) 34%, transparent) 0%, color-mix(in oklab, var(--atlas-cyan) 42%, transparent) 28%, color-mix(in oklab, var(--atlas-electric) 38%, transparent) 55%, color-mix(in oklab, var(--atlas-cyan) 34%, transparent) 100%)",
            filter: "blur(34px)",
            opacity: 1,
          }}
          aria-hidden="true"
        />
        <DiamondNetwork density={14} />
        <div className="relative mx-auto max-w-[1200px] px-6 pb-16 pt-24 md:pb-20 md:pt-32">
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h1
                className="mt-7"
                style={{
                  fontSize: "clamp(36px, 5vw, 56px)",
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  lineHeight: 1.12,
                  color: "var(--atlas-text)",
                }}
              >
                {t.hero.headline}
              </h1>
              <p
                className="mt-7 max-w-[520px]"
                style={{
                  fontSize: "var(--atlas-text-md)",
                  color: "var(--atlas-text-muted)",
                  lineHeight: 1.65,
                }}
              >
                {t.hero.sub}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <PrimaryButton
                  href={TELEGRAM_URL}
                  icon={<Send size={14} />}
                  showArrow={false}
                >
                  {t.hero.cta}
                </PrimaryButton>
                <GhostButton href="#how">{t.hero.secondary}</GhostButton>
              </div>
            </div>
            <div className="relative">
              <ChatPreview lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <section id="context" className="relative scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <SectionLabel
            index="01"
            label={lang === "ru" ? "Контекст" : "Context"}
          />
          <div className="mt-6 grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
            <H2>{t.problem.title}</H2>
            <p
              style={{
                fontSize: "var(--atlas-text-md)",
                color: "var(--atlas-text-muted)",
                lineHeight: 1.6,
              }}
            >
              {t.problem.text}
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 md:gap-6">
            {([img1, img2, img3, img4] as const).map((img, i) => (
              <div
                key={i}
                className="flex flex-col overflow-hidden"
                style={{
                  background: "var(--atlas-surface)",
                  border: "1px solid var(--atlas-line)",
                  borderRadius: "var(--atlas-radius-lg)",
                  minHeight: 390,
                  boxShadow:
                    "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
                }}
              >
                {/* Image area */}
                <div
                  className="relative w-full overflow-hidden"
                  style={{
                    borderBottom: "1px solid var(--atlas-line)",
                    aspectRatio: "21/9",
                  }}
                >
                  <img
                    src={img}
                    alt={t.problem.cards[i]}
                    className="h-full w-full object-cover"
                    style={{ display: "block" }}
                  />
                </div>
                {/* Text area */}
                <div className="px-7 py-8">
                  <div
                    className="atlas-mono"
                    style={{
                      fontSize: "var(--atlas-text-xs)",
                      color: "var(--atlas-electric)",
                      letterSpacing: "0.18em",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div
                    className="mt-3"
                    style={{
                      fontSize: "var(--atlas-text-md)",
                      color: "var(--atlas-text)",
                      lineHeight: 1.5,
                    }}
                  >
                    {t.problem.cards[i]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="product" className="relative scroll-mt-24">
        <DiamondNetwork density={10} className="opacity-50" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <ProductLoop lang={lang} />
        </div>
      </section>

      <section id="how" className="relative scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <SectionLabel index="03" label={t.how.title} />
          <div className="mt-6">
            <H2>
              {lang === "ru"
                ? "Простой контур ежедневного ритма."
                : "A simple loop for the daily rhythm."}
            </H2>
          </div>

          <div className="mt-14 hidden grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-4 md:grid">
            {t.how.steps.map((s, i) => (
              <Fragment key={i}>
                <div className="relative h-full">
                  <div
                    className="relative z-10 h-full px-9 py-10"
                    style={{
                      background: "var(--atlas-surface)",
                      border: "1px solid var(--atlas-line)",
                      borderRadius: "var(--atlas-radius-lg)",
                      minHeight: 275,
                      boxShadow:
                      "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
                    }}
                  >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="atlas-mono"
                      style={{
                        fontSize: "var(--atlas-text-xs)",
                        letterSpacing: "0.18em",
                        color: "var(--atlas-electric)",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div
                      className="atlas-mono"
                      style={{
                        fontSize: "var(--atlas-text-sm)",
                        letterSpacing: "0.12em",
                        color: "var(--atlas-text-subtle)",
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                  <div
                    className="mt-4"
                    style={{
                      fontSize: "24px",
                      fontWeight: 500,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {s.t}
                  </div>
                  <div
                    className="mt-2"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                      lineHeight: 1.55,
                    }}
                  >
                    {s.d}
                  </div>
                  </div>
                  <img
                    src={howStepImages[i]}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-full z-20 w-36 -translate-x-1/2 -translate-y-10 select-none lg:w-40"
                    style={{
                      filter: "drop-shadow(0 18px 26px rgba(10, 12, 16, 0.16))",
                    }}
                    draggable={false}
                  />
                </div>
                {i < t.how.steps.length - 1 && (
                  <div
                    className="flex items-center justify-center px-2"
                    aria-hidden="true"
                  >
                    <svg width="72" height="12" viewBox="0 0 72 12">
                      <line
                        x1="0"
                        y1="6"
                        x2="60"
                        y2="6"
                        stroke="var(--atlas-line-strong)"
                        strokeWidth="1"
                      />
                      <line
                        x1="58"
                        y1="2"
                        x2="66"
                        y2="6"
                        stroke="var(--atlas-text-muted)"
                        strokeWidth="1"
                      />
                      <line
                        x1="58"
                        y1="10"
                        x2="66"
                        y2="6"
                        stroke="var(--atlas-text-muted)"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                )}
              </Fragment>
            ))}
          </div>

          <div className="mt-12 grid gap-4 md:hidden">
            {t.how.steps.map((s, i) => (
              <div key={i}>
                <div className="relative mb-24">
                  <div
                    className="relative z-10 px-8 py-8"
                    style={{
                      background: "var(--atlas-surface)",
                      border: "1px solid var(--atlas-line)",
                      borderRadius: "var(--atlas-radius-lg)",
                      minHeight: 245,
                      boxShadow:
                        "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
                    }}
                  >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="atlas-mono"
                      style={{
                        fontSize: "var(--atlas-text-xs)",
                        letterSpacing: "0.18em",
                        color: "var(--atlas-electric)",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div
                      className="atlas-mono"
                      style={{
                        fontSize: "var(--atlas-text-sm)",
                        letterSpacing: "0.12em",
                        color: "var(--atlas-text-subtle)",
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                  <div
                    className="mt-4"
                    style={{
                      fontSize: "24px",
                      fontWeight: 500,
                    }}
                  >
                    {s.t}
                  </div>
                  <div
                    className="mt-2"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                    }}
                  >
                    {s.d}
                  </div>
                  </div>
                  <img
                    src={howStepImages[i]}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-full z-20 w-36 -translate-x-1/2 -translate-y-10 select-none"
                    style={{
                      filter: "drop-shadow(0 18px 26px rgba(10, 12, 16, 0.16))",
                    }}
                    draggable={false}
                  />
                </div>
                {i < t.how.steps.length - 1 && (
                  <div className="flex justify-center py-2">
                    <ArrowDown
                      size={18}
                      style={{ color: "var(--atlas-electric)" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="agents" className="relative scroll-mt-24">
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <AgentsNetwork lang={lang} />
        </div>
      </section>

      <section id="for-whom" className="relative scroll-mt-24">
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <SectionLabel
            index="05"
            label={lang === "ru" ? "Для кого" : "For whom"}
          />
          <div className="mt-6 max-w-[780px]">
            <H2>{t.who.title}</H2>
            <p
              className="mt-5 max-w-[680px]"
              style={{
                fontSize: "var(--atlas-text-md)",
                color: "var(--atlas-text-muted)",
                lineHeight: 1.65,
              }}
            >
              {t.who.subtitle}
            </p>
          </div>
          <div className="pointer-events-none absolute bottom-20 right-0 hidden h-[360px] w-[360px] md:block lg:-right-8">
            <div
              className="absolute inset-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in oklab, var(--atlas-electric) 18%, transparent) 0%, color-mix(in oklab, var(--atlas-cyan) 12%, transparent) 38%, transparent 72%)",
                filter: "blur(28px)",
              }}
              aria-hidden="true"
            />
            <img
              src={compasImage}
              alt=""
              aria-hidden="true"
              className="absolute bottom-0 right-0 z-20 w-[280px] select-none lg:w-[340px]"
              style={{
                filter:
                  "drop-shadow(0 30px 54px rgba(10, 12, 16, 0.20)) drop-shadow(0 0 34px color-mix(in oklab, var(--atlas-cyan) 16%, transparent))",
              }}
              draggable={false}
            />
          </div>
          <div
            className="pointer-events-none absolute inset-x-6 bottom-16 hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--atlas-line-strong), transparent)",
            }}
            aria-hidden="true"
          />
          <div className="relative mt-14">
            <div className="grid max-w-[850px] gap-5 sm:grid-cols-2 lg:gap-6">
              {t.who.cards.map((c, i) => (
                <div
                  key={i}
                  className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden px-7 py-8 transition-all hover:-translate-y-1 md:min-h-[300px] md:px-8 md:py-9"
                  style={{
                    background: "var(--atlas-surface)",
                    border: "1px solid var(--atlas-line)",
                    borderRadius: "var(--atlas-radius-lg)",
                    boxShadow:
                      "var(--atlas-shadow-sm), inset 0 1px 0 0 var(--atlas-inner-highlight)",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, color-mix(in oklab, var(--atlas-electric) 42%, transparent), transparent)",
                    }}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2 w-2 rotate-45"
                          style={{
                            border: "1px solid var(--atlas-electric)",
                            background: "var(--atlas-electric-soft)",
                          }}
                        />
                        <span
                          className="atlas-mono"
                          style={{
                            fontSize: "var(--atlas-text-xs)",
                            letterSpacing: "0.18em",
                            color: "var(--atlas-electric)",
                          }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <span
                        className="atlas-mono text-right"
                        style={{
                          fontSize: "var(--atlas-text-xs)",
                          letterSpacing: "0.2em",
                          color: "var(--atlas-text-subtle)",
                        }}
                      >
                        {c.label}
                      </span>
                    </div>
                    <div
                      className="mt-10"
                      style={{
                        fontSize: "var(--atlas-text-lg)",
                        color: "var(--atlas-text)",
                        fontWeight: 500,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.22,
                      }}
                    >
                      {c.title}
                    </div>
                  </div>
                  <div
                    className="mt-1.5"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                      lineHeight: 1.6,
                    }}
                  >
                    {c.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="launch" className="relative scroll-mt-24">
        <DiamondNetwork density={12} className="opacity-50" />
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <SectionLabel index="06" label={t.nav.launch} />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <H2>{t.launch.title}</H2>
            <p
              style={{
                fontSize: "var(--atlas-text-md)",
                color: "var(--atlas-text-muted)",
                lineHeight: 1.6,
              }}
            >
              {t.launch.sub}
            </p>
          </div>

          <div className="relative mt-14 hidden md:block">
            <LaunchRouteArrows />
            <div className="relative z-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {launchDesktopOrder.map((stepIndex) => {
                const [title, body] = t.launch.steps[stepIndex];
                return (
                  <LaunchStepCard
                    key={stepIndex}
                    step={stepIndex}
                    title={title}
                    body={body}
                    lang={lang}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-12 md:hidden">
            {t.launch.steps.map(([title, body], i) => (
              <Fragment key={i}>
                <LaunchStepCard
                  step={i}
                  title={title}
                  body={body}
                  lang={lang}
                />
                {i < t.launch.steps.length - 1 && <MobileLaunchArrow />}
              </Fragment>
            ))}
          </div>

          <LaunchCTA />
        </div>
      </section>

      <footer
        className="relative"
        style={{ borderTop: "1px solid var(--atlas-line)" }}
      >
        <div className="mx-auto max-w-[1200px] px-6 py-12">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <AtlasMark size={24} />
                <span
                  style={{
                    fontSize: "var(--atlas-text-md)",
                    fontWeight: 600,
                    letterSpacing: "0.04em",
                  }}
                >
                  ATLAS
                </span>
              </div>
              <p
                className="mt-4 max-w-[420px]"
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  color: "var(--atlas-text-muted)",
                  lineHeight: 1.55,
                }}
              >
                {t.footer.safety}
              </p>
            </div>
            <div>
              <div
                className="atlas-mono"
                style={{
                  fontSize: "var(--atlas-text-xs)",
                  letterSpacing: "0.18em",
                  color: "var(--atlas-text-subtle)",
                }}
              >
                LINKS
              </div>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--atlas-text)]"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                    }}
                  >
                    <Github size={14} />
                    {t.footer.github}
                  </a>
                </li>
                <li>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--atlas-text)]"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                    }}
                  >
                    <Send size={14} />
                    {t.footer.telegram}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--atlas-text)]"
                    style={{
                      fontSize: "var(--atlas-text-sm)",
                      color: "var(--atlas-text-muted)",
                    }}
                  >
                    <BookOpen size={14} />
                    {t.footer.docs}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div
                className="atlas-mono"
                style={{
                  fontSize: "var(--atlas-text-xs)",
                  letterSpacing: "0.18em",
                  color: "var(--atlas-text-subtle)",
                }}
              >
                {lang === "ru" ? "ЯЗЫК" : "LANGUAGE"}
              </div>
              <button
                onClick={() => {
                  window.localStorage.removeItem(LANG_STORAGE_KEY);
                  setLang(null);
                }}
                className="mt-4 inline-flex items-center gap-2 transition-colors hover:text-[var(--atlas-text)]"
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  color: "var(--atlas-text-muted)",
                }}
              >
                <ArrowRight size={14} />
                {t.footer.change}
              </button>
            </div>
          </div>
          <div
            className="mt-10 flex flex-wrap items-center justify-between gap-3 pt-6"
            style={{ borderTop: "1px solid var(--atlas-line)" }}
          >
            <div
              className="atlas-mono"
              style={{
                fontSize: "var(--atlas-text-xs)",
                color: "var(--atlas-text-subtle)",
                letterSpacing: "0.18em",
              }}
            >
              © {new Date().getFullYear()} ATLAS · LIFE OPERATING SYSTEM
            </div>
            <div
              className="atlas-mono"
              style={{
                fontSize: "var(--atlas-text-xs)",
                color: "var(--atlas-text-subtle)",
                letterSpacing: "0.18em",
              }}
            >
              v0.1 · BUILD CORE
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
