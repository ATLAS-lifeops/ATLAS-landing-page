import { useState } from "react";
import { AtlasMark } from "./AtlasMark";
import { i18n, type Lang } from "./i18n";

type AgentNode = [string, string];

const orbitPoints = [
  { x: 500, y: 86 },
  { x: 742, y: 174 },
  { x: 790, y: 390 },
  { x: 610, y: 522 },
  { x: 390, y: 522 },
  { x: 210, y: 390 },
  { x: 258, y: 174 },
] as const;

const backgroundNodes = [
  { x: 84, y: 76, c: "atlas-agent-drift-a" },
  { x: 214, y: 42, c: "atlas-agent-drift-b" },
  { x: 382, y: 72, c: "atlas-agent-drift-c" },
  { x: 684, y: 60, c: "atlas-agent-drift-a" },
  { x: 866, y: 96, c: "atlas-agent-drift-b" },
  { x: 122, y: 238, c: "atlas-agent-drift-c" },
  { x: 294, y: 210, c: "atlas-agent-drift-a" },
  { x: 500, y: 252, c: "atlas-agent-drift-b" },
  { x: 726, y: 232, c: "atlas-agent-drift-c" },
  { x: 914, y: 278, c: "atlas-agent-drift-a" },
  { x: 72, y: 464, c: "atlas-agent-drift-b" },
  { x: 236, y: 540, c: "atlas-agent-drift-c" },
  { x: 456, y: 486, c: "atlas-agent-drift-a" },
  { x: 650, y: 552, c: "atlas-agent-drift-b" },
  { x: 862, y: 498, c: "atlas-agent-drift-c" },
] as const;

const backgroundEdges = [
  [0, 1],
  [1, 2],
  [2, 7],
  [3, 4],
  [3, 8],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 14],
  [6, 11],
  [8, 13],
] as const;

export function AgentsNetwork({ lang }: { lang: Lang }) {
  const list = i18n[lang].agents.list;
  const orbit = list.slice(1);
  const core = list[0];
  const [active, setActive] = useState<string | null>(null);
  const [coreActive, setCoreActive] = useState(false);

  return (
    <div className="relative">
      <AgentsPanelOuterGlow />
      <div
        className="relative overflow-hidden"
        style={{
          background: "var(--panel-bg)",
          color: "var(--panel-text)",
          border: "1px solid var(--panel-line)",
          borderRadius: 28,
          boxShadow:
            "var(--atlas-shadow-md), 0 0 80px color-mix(in oklab, var(--panel-accent) 14%, transparent), inset 0 1px 0 0 rgba(255,255,255,0.04)",
        }}
      >
        <AgentsBackground />

        <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="max-w-[760px]">
            <div
            className="atlas-mono flex items-center gap-3"
            style={{
                fontSize: "var(--atlas-text-sm)",
                letterSpacing: "0.22em",
                color: "var(--panel-text-subtle)",
              }}
            >
              <span style={{ color: "var(--panel-accent)" }}>04</span>
              <span
                className="h-px w-10"
                style={{ background: "var(--panel-line-strong)" }}
              />
              {lang === "ru" ? "АГЕНТЫ" : "AGENTS"}
            </div>
            <h2
              className="mt-6"
              style={{
                fontSize: "clamp(26px, 3.4vw, 38px)",
                fontWeight: 500,
                letterSpacing: "-0.015em",
                lineHeight: 1.18,
                color: "var(--panel-text)",
              }}
            >
              {i18n[lang].agents.title}
            </h2>
          </div>

          <div className="relative mt-14 hidden h-[620px] lg:block">
            <ForegroundGraph
              core={core}
              orbit={orbit}
              active={active}
              setActive={setActive}
              coreActive={coreActive}
              setCoreActive={setCoreActive}
            />
          </div>

          <div className="relative mt-12 lg:hidden">
            <MobileGraph
              core={core}
              orbit={orbit}
              active={active}
              setActive={setActive}
              coreActive={coreActive}
              setCoreActive={setCoreActive}
            />
          </div>

          <div
            className="atlas-mono mt-10 text-center"
            style={{
              fontSize: 10,
              letterSpacing: "0.22em",
              color: "var(--panel-text-subtle)",
            }}
          >
            {lang === "ru"
              ? "НАЖМИ НА УЗЕЛ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ"
              : "TAP A NODE TO LEARN MORE"}
          </div>
        </div>
      </div>
    </div>
  );
}

function ForegroundGraph({
  core,
  orbit,
  active,
  setActive,
  coreActive,
  setCoreActive,
}: {
  core: AgentNode;
  orbit: AgentNode[];
  active: string | null;
  setActive: (name: string | null) => void;
  coreActive: boolean;
  setCoreActive: (value: boolean | ((value: boolean) => boolean)) => void;
}) {
  return (
    <div className="absolute left-1/2 top-0 h-full w-[1000px] -translate-x-1/2">
      <svg
        viewBox="0 0 1000 620"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="atlas-agent-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--panel-accent)" stopOpacity="0.18" />
            <stop offset="62%" stopColor="var(--panel-cyan)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="500" cy="318" rx="270" ry="230" fill="url(#atlas-agent-core-glow)" />
        <g className="atlas-agent-core-wave">
          <path
            d="M500 310 L500 86 M500 310 L742 174 M500 310 L790 390 M500 310 L610 522 M500 310 L390 522 M500 310 L210 390 M500 310 L258 174"
            fill="none"
            stroke="var(--panel-line-strong)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
        {orbitPoints.map((point, i) => {
          const isActive = active === orbit[i]?.[0];
          return (
            <line
              key={i}
              x1="500"
              y1="310"
              x2={point.x}
              y2={point.y}
              stroke={isActive ? "var(--panel-accent)" : "var(--panel-line-strong)"}
              strokeWidth={isActive ? 1.4 : 0.9}
              opacity={isActive ? 0.9 : 0.58}
            />
          );
        })}
      </svg>

      <button
        type="button"
        onClick={() => {
          setCoreActive((value) => !value);
          setActive(null);
        }}
        className="atlas-core-pulse absolute left-1/2 top-[310px] z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center"
        style={{
          width: coreActive ? 292 : 188,
          minHeight: coreActive ? 216 : 188,
          background:
            "color-mix(in oklab, var(--panel-bg-2) 86%, var(--panel-accent) 10%)",
          border:
            "1px solid color-mix(in oklab, var(--panel-line-strong) 70%, var(--panel-accent) 30%)",
          borderRadius: "var(--atlas-radius-xl)",
          boxShadow:
            "0 20px 54px rgba(0,0,0,0.24), 0 0 46px color-mix(in oklab, var(--panel-accent) 18%, transparent), inset 0 1px 0 0 rgba(255,255,255,0.12)",
          padding: coreActive ? 24 : 0,
          color: "var(--panel-text)",
          transition:
            "width 280ms ease, min-height 280ms ease, padding 280ms ease",
          cursor: "pointer",
        }}
      >
        <AtlasMark size={58} glow />
        <div
          className="mt-4 atlas-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.28em",
            color: "var(--panel-text-subtle)",
          }}
        >
          ATLAS
        </div>
        <div
          className="atlas-mono"
          style={{
            fontSize: 12,
            letterSpacing: "0.08em",
            color: "var(--panel-text)",
            marginTop: 3,
          }}
        >
          {core[0].replace("ATLAS ", "")}
        </div>
        {coreActive && (
          <div
            className="mt-4"
            style={{
              fontSize: "var(--atlas-text-sm)",
              color: "var(--panel-text-muted)",
              lineHeight: 1.5,
              textAlign: "center",
            }}
          >
            {core[1]}
          </div>
        )}
      </button>

      {orbit.map(([name, desc], i) => {
        const point = orbitPoints[i];
        const isActive = active === name;
        return (
          <button
            type="button"
            key={name}
            onClick={() => {
              setActive(isActive ? null : name);
              setCoreActive(false);
            }}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-left transition-all"
            style={{
              left: point.x,
              top: point.y,
              width: isActive ? 250 : 158,
              background: isActive
                ? "color-mix(in oklab, var(--panel-bg-2) 88%, var(--panel-accent) 10%)"
                : "color-mix(in oklab, var(--panel-bg-2) 84%, var(--panel-text) 6%)",
              border: isActive
                ? "1px solid color-mix(in oklab, var(--panel-accent) 68%, var(--panel-line))"
                : "1px solid var(--panel-line-strong)",
              borderRadius: "var(--atlas-radius-md)",
              boxShadow: isActive
                ? "0 20px 48px rgba(0,0,0,0.18), 0 0 32px color-mix(in oklab, var(--panel-accent) 18%, transparent), inset 0 1px 0 0 rgba(255,255,255,0.08)"
                : "0 14px 34px rgba(0,0,0,0.16), inset 0 1px 0 0 rgba(255,255,255,0.08)",
              padding: isActive ? 16 : 12,
              color: "var(--panel-text)",
              cursor: "pointer",
            }}
          >
            <div className="flex items-center justify-center gap-2">
              <span
                className="h-2 w-2 rotate-45"
                style={{
                  background: isActive
                    ? "var(--panel-accent)"
                    : "color-mix(in oklab, var(--panel-cyan) 78%, var(--panel-text-subtle))",
                }}
              />
              <span
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  color: "var(--panel-text)",
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                {name}
              </span>
            </div>
            {isActive && (
              <div
                className="mt-3"
                style={{
                  fontSize: "var(--atlas-text-xs)",
                  color: "var(--panel-text-muted)",
                  lineHeight: 1.5,
                  textAlign: "center",
                }}
              >
                {desc}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

function MobileGraph({
  core,
  orbit,
  active,
  setActive,
  coreActive,
  setCoreActive,
}: {
  core: AgentNode;
  orbit: AgentNode[];
  active: string | null;
  setActive: (name: string | null) => void;
  coreActive: boolean;
  setCoreActive: (value: boolean | ((value: boolean) => boolean)) => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={() => {
          setCoreActive((value) => !value);
          setActive(null);
        }}
        className="atlas-core-pulse mx-auto flex w-full max-w-[320px] flex-col items-center justify-center"
        style={{
          minHeight: coreActive ? 190 : 132,
          background:
            "color-mix(in oklab, var(--panel-bg-2) 86%, var(--panel-accent) 10%)",
          border:
            "1px solid color-mix(in oklab, var(--panel-line-strong) 70%, var(--panel-accent) 30%)",
          borderRadius: "var(--atlas-radius-xl)",
          boxShadow:
            "0 20px 54px rgba(0,0,0,0.22), 0 0 42px color-mix(in oklab, var(--panel-accent) 16%, transparent), inset 0 1px 0 0 rgba(255,255,255,0.12)",
          padding: coreActive ? 22 : 16,
          color: "var(--panel-text)",
          transition: "min-height 240ms ease, padding 240ms ease",
        }}
      >
        <AtlasMark size={42} glow />
        <div
          className="mt-3 atlas-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.24em",
            color: "var(--panel-text-subtle)",
          }}
        >
          ATLAS · CORE
        </div>
        {coreActive && (
          <div
            className="mt-3"
            style={{
              fontSize: "var(--atlas-text-sm)",
              color: "var(--panel-text-muted)",
              lineHeight: 1.5,
              textAlign: "center",
            }}
          >
            {core[1]}
          </div>
        )}
      </button>
      <div
        className="mx-auto my-6 h-10 w-px"
        style={{ background: "var(--panel-line-strong)" }}
      />
      <div className="grid grid-cols-2 gap-3">
        {orbit.map(([name, desc]) => {
          const isActive = active === name;
          return (
            <button
              type="button"
              key={name}
              onClick={() => {
                setActive(isActive ? null : name);
                setCoreActive(false);
              }}
              className="text-left transition-all"
              style={{
                background: isActive
                  ? "color-mix(in oklab, var(--panel-bg-2) 88%, var(--panel-accent) 10%)"
                  : "color-mix(in oklab, var(--panel-bg-2) 84%, var(--panel-text) 6%)",
                border: isActive
                  ? "1px solid color-mix(in oklab, var(--panel-accent) 68%, var(--panel-line))"
                  : "1px solid var(--panel-line-strong)",
                borderRadius: "var(--atlas-radius-md)",
                padding: 14,
                color: "var(--panel-text)",
                boxShadow:
                  "0 12px 30px rgba(0,0,0,0.12), inset 0 1px 0 0 rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="flex items-center gap-2"
                style={{
                  fontSize: "var(--atlas-text-sm)",
                  color: "var(--panel-text)",
                  fontWeight: 500,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rotate-45"
                  style={{
                    background: isActive ? "var(--panel-accent)" : "var(--panel-cyan)",
                  }}
                />
                {name}
              </div>
              {isActive && (
                <div
                  className="mt-2"
                  style={{
                    fontSize: "var(--atlas-text-xs)",
                    color: "var(--panel-text-muted)",
                    lineHeight: 1.5,
                  }}
                >
                  {desc}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AgentsBackground() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1000 760"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="atlas-agent-bg-mask" cx="50%" cy="52%" r="62%">
          <stop offset="0%" stopColor="white" stopOpacity="0.92" />
          <stop offset="64%" stopColor="white" stopOpacity="0.46" />
          <stop offset="100%" stopColor="white" stopOpacity="0.06" />
        </radialGradient>
        <mask id="atlas-agent-bg-mask-id">
          <rect width="1000" height="760" fill="url(#atlas-agent-bg-mask)" />
        </mask>
      </defs>
      <g mask="url(#atlas-agent-bg-mask-id)" opacity="0.94">
        {backgroundEdges.map(([from, to], i) => {
          const a = backgroundNodes[from];
          const b = backgroundNodes[to];
          return (
            <line
              key={i}
              className="atlas-agent-bg-line"
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="var(--panel-line-strong)"
              strokeWidth="1.15"
              strokeLinecap="round"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          );
        })}
        {backgroundEdges.slice(3, 10).map(([from, to], i) => {
          const a = backgroundNodes[from];
          const b = backgroundNodes[to];
          return (
            <line
              key={i}
              className="atlas-agent-bg-impulse"
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="var(--panel-cyan)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="18 180"
              style={{ animationDelay: `${i * 1.1}s` }}
            />
          );
        })}
        {backgroundNodes.map((node, i) => (
          <rect
            key={i}
            className={node.c}
            x={node.x - 6}
            y={node.y - 6}
            width="12"
            height="12"
            rx="1"
            fill="color-mix(in oklab, var(--panel-cyan) 70%, var(--panel-text-subtle))"
            opacity="0.9"
            transform={`rotate(45 ${node.x} ${node.y})`}
          />
        ))}
      </g>
    </svg>
  );
}

function AgentsPanelOuterGlow() {
  return (
    <div
      className="pointer-events-none absolute -inset-x-16 -inset-y-14"
      style={{
        borderRadius: 52,
        background:
          "radial-gradient(ellipse at top, color-mix(in oklab, var(--panel-accent) 42%, transparent) 0%, transparent 62%), radial-gradient(ellipse at bottom, color-mix(in oklab, var(--panel-cyan) 42%, transparent) 0%, transparent 64%), radial-gradient(ellipse at left, color-mix(in oklab, var(--panel-accent) 34%, transparent) 0%, transparent 58%), radial-gradient(ellipse at right, color-mix(in oklab, var(--panel-cyan) 34%, transparent) 0%, transparent 58%), radial-gradient(ellipse at 50% 50%, color-mix(in oklab, var(--panel-accent) 20%, transparent) 0%, transparent 74%)",
        filter: "blur(34px)",
        opacity: 0.98,
      }}
      aria-hidden="true"
    />
  );
}
