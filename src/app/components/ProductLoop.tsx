import { i18n, type Lang } from "./i18n";
import phoneImage from "../../assets/Phone.png";

type SideNode = {
  num: string;
  label: string;
  title: string;
  text: string;
};

export function ProductLoop({ lang }: { lang: Lang }) {
  const t = i18n[lang].product;
  const nodes = t.nodes;

  const leftNodes: SideNode[] = [
    { num: "01", ...nodes.checkin },
    { num: "02", ...nodes.state },
  ];

  const rightNodes: SideNode[] = [
    { num: "03", ...nodes.focus },
    { num: "04", ...nodes.report },
  ];

  return (
    <div className="relative">
      <PanelOuterGlow />
      <div
        className="relative overflow-hidden"
        style={{
          background: "var(--panel-bg)",
          color: "var(--panel-text)",
          border: "1px solid var(--panel-line)",
          borderRadius: 28,
          boxShadow:
            "var(--atlas-shadow-md), 0 0 90px color-mix(in oklab, var(--panel-accent) 18%, transparent), inset 0 1px 0 0 rgba(255,255,255,0.04)",
        }}
      >
        <PanelEdgeGlow />
        <PanelTexture />

        <div className="relative px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        {/* Section header */}
        <div className="max-w-[760px]">
          <div
            className="atlas-mono flex items-center gap-3"
            style={{
              fontSize: "var(--atlas-text-sm)",
              letterSpacing: "0.22em",
              color: "var(--panel-text-subtle)",
            }}
          >
            <span style={{ color: "var(--panel-accent)" }}>02</span>
            <span
              className="h-px w-10"
              style={{ background: "var(--panel-line-strong)" }}
            />
            {lang === "ru" ? "ПРОДУКТ" : "PRODUCT"}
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
            {t.title}
          </h2>
          <p
            className="mt-5 max-w-[620px]"
            style={{
              fontSize: "var(--atlas-text-md)",
              color: "var(--panel-text-muted)",
              lineHeight: 1.6,
            }}
          >
            {t.subtitle}
          </p>
        </div>

        {/* Desktop: side nodes + center phone zone */}
        <div className="relative mt-14 hidden lg:grid" style={{ gridTemplateColumns: "1fr 420px 1fr", gap: 36, alignItems: "center", minHeight: 620 }}>
          {/* Left column */}
          <div className="flex flex-col gap-5">
            {leftNodes.map((node) => (
              <SideCard key={node.num} node={node} align="right" />
            ))}
          </div>

          {/* Center — phone placeholder */}
          <div className="flex items-center justify-center" style={{ height: 620 }}>
            <PhoneMock />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {rightNodes.map((node) => (
              <SideCard key={node.num} node={node} align="left" />
            ))}
          </div>
        </div>

        {/* Mobile / tablet: vertical list */}
        <div className="relative mt-12 flex flex-col gap-4 lg:hidden">
          {[...leftNodes, ...rightNodes].map((node) => (
            <SideCard key={node.num} node={node} align="left" />
          ))}
          <div className="flex justify-center py-4">
            <PhoneMock mobile />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

function SideCard({ node, align }: { node: SideNode; align: "left" | "right" }) {
  return (
    <div
      style={{
        background: "var(--panel-card)",
        border: "1px solid var(--panel-line)",
        borderRadius: 16,
        padding: "20px 22px 22px",
        boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.04)",
        textAlign: align === "right" ? "right" : "left",
      }}
    >
      {/* Number + diamond */}
      <div
        className="flex items-center gap-2.5"
        style={{ justifyContent: align === "right" ? "flex-end" : "flex-start" }}
      >
        {align === "left" && (
          <span
            className="h-1.5 w-1.5 rotate-45 flex-shrink-0"
            style={{ background: "var(--panel-line-strong)" }}
          />
        )}
        <span
          className="atlas-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.22em",
            color: "var(--panel-accent)",
          }}
        >
          {node.num}
        </span>
        {align === "right" && (
          <span
            className="h-1.5 w-1.5 rotate-45 flex-shrink-0"
            style={{ background: "var(--panel-line-strong)" }}
          />
        )}
      </div>

      {/* Label */}
      <div
        className="atlas-mono mt-3"
        style={{
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "var(--panel-text-subtle)",
        }}
      >
        {node.label.toUpperCase()}
      </div>

      {/* Title */}
      <div
        className="mt-1.5"
        style={{
          fontSize: "var(--atlas-text-md)",
          fontWeight: 500,
          color: "var(--panel-text)",
          letterSpacing: "-0.005em",
          lineHeight: 1.3,
        }}
      >
        {node.title}
      </div>

      {/* Text */}
      <div
        className="mt-2"
        style={{
          fontSize: "var(--atlas-text-sm)",
          color: "var(--panel-text-muted)",
          lineHeight: 1.5,
        }}
      >
        {node.text}
      </div>
    </div>
  );
}

function PhoneMock({ mobile = false }: { mobile?: boolean }) {
  return (
    <img
      src={phoneImage}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="select-none"
      style={{
        display: "block",
        width: mobile ? 170 : 260,
        maxWidth: "100%",
        height: "auto",
        filter:
          "drop-shadow(0 32px 60px rgba(0,0,0,0.34)) drop-shadow(0 0 36px color-mix(in oklab, var(--panel-cyan) 20%, transparent))",
      }}
    />
  );
}

function PanelOuterGlow() {
  return (
    <>
      <div
        className="pointer-events-none absolute -inset-x-16 -inset-y-14"
        style={{
          borderRadius: 52,
          background:
            "radial-gradient(ellipse at top, color-mix(in oklab, var(--panel-accent) 58%, transparent) 0%, color-mix(in oklab, var(--panel-accent) 28%, transparent) 34%, transparent 68%), radial-gradient(ellipse at bottom, color-mix(in oklab, var(--panel-cyan) 60%, transparent) 0%, color-mix(in oklab, var(--panel-cyan) 30%, transparent) 36%, transparent 70%), radial-gradient(ellipse at left, color-mix(in oklab, var(--panel-accent) 48%, transparent) 0%, color-mix(in oklab, var(--panel-accent) 22%, transparent) 34%, transparent 66%), radial-gradient(ellipse at right, color-mix(in oklab, var(--panel-cyan) 50%, transparent) 0%, color-mix(in oklab, var(--panel-cyan) 24%, transparent) 36%, transparent 68%)",
          filter: "blur(34px)",
          opacity: 1,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-[3px]"
        style={{
          borderRadius: 31,
          boxShadow:
            "0 0 0 1px color-mix(in oklab, var(--panel-cyan) 42%, transparent), 0 0 34px color-mix(in oklab, var(--panel-cyan) 40%, transparent), 0 0 62px color-mix(in oklab, var(--panel-accent) 32%, transparent)",
          opacity: 0.9,
        }}
        aria-hidden="true"
      />
    </>
  );
}

function PanelEdgeGlow() {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at top, color-mix(in oklab, var(--panel-accent) 28%, transparent) 0%, transparent 62%), radial-gradient(ellipse at bottom, color-mix(in oklab, var(--panel-cyan) 28%, transparent) 0%, transparent 64%), radial-gradient(ellipse at left, color-mix(in oklab, var(--panel-accent) 22%, transparent) 0%, transparent 58%), radial-gradient(ellipse at right, color-mix(in oklab, var(--panel-cyan) 22%, transparent) 0%, transparent 58%)",
        filter: "blur(18px)",
        opacity: 0.95,
      }}
      aria-hidden="true"
    />
  );
}

function PanelTexture() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      style={{ opacity: 0.38 }}
    >
      <defs>
        <pattern
          id="atlas-panel-grid-v2"
          x="0"
          y="0"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="56"
            y2="0"
            stroke="var(--panel-line)"
            strokeWidth="0.5"
          />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="56"
            stroke="var(--panel-line)"
            strokeWidth="0.5"
          />
        </pattern>
        <radialGradient id="atlas-panel-mask-v2" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.3" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="atlas-panel-mask-id-v2">
          <rect width="100%" height="100%" fill="url(#atlas-panel-mask-v2)" />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill="url(#atlas-panel-grid-v2)"
        mask="url(#atlas-panel-mask-id-v2)"
      />
    </svg>
  );
}
