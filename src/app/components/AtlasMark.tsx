import logoLight from "../../assets/logo/atlas-mark-light.png";

type Props = { size?: number; glow?: boolean; className?: string };

export function AtlasMark({ size = 28, glow = false, className = "" }: Props) {
  const filter = glow
    ? "drop-shadow(0 0 18px var(--atlas-glow)) drop-shadow(0 0 6px var(--atlas-glow-soft))"
    : undefined;

  return (
    <span
      className={`atlas-mark inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={logoLight}
        alt="ATLAS"
        width={size}
        height={size}
        className="atlas-mark__light"
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          display: "block",
          filter,
        }}
      />
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        aria-hidden="true"
        className="atlas-mark__dark"
        style={{ filter, display: "none" }}
      >
        <defs>
          <linearGradient id="atlas-mark-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--atlas-graphite)" />
            <stop offset="100%" stopColor="var(--atlas-electric)" />
          </linearGradient>
        </defs>
        <polygon
          points="32,4 60,18 60,46 32,60 4,46 4,18"
          fill="none"
          stroke="url(#atlas-mark-grad)"
          strokeWidth="2"
        />
        <polygon
          points="32,16 48,24 48,40 32,48 16,40 16,24"
          fill="none"
          stroke="var(--atlas-cyan)"
          strokeWidth="1"
          opacity="0.7"
        />
        <circle cx="32" cy="32" r="4" fill="var(--atlas-electric)" />
      </svg>
    </span>
  );
}
