import logoLight from "../../assets/logo/atlas-mark-light.png";
import logoDark from "../../assets/logo/WhiteLogo.png";

type Props = {
  size?: number;
  glow?: boolean;
  className?: string;
  variant?: "auto" | "light" | "dark" | "inverse";
};

export function AtlasMark({
  size = 28,
  glow = false,
  className = "",
  variant = "auto",
}: Props) {
  const filter = glow
    ? "drop-shadow(0 0 18px var(--atlas-glow)) drop-shadow(0 0 6px var(--atlas-glow-soft))"
    : undefined;
  const showLight = variant === "auto" || variant === "light" || variant === "inverse";
  const showDark = variant === "auto" || variant === "dark" || variant === "inverse";
  const lightClass =
    variant === "auto"
      ? "atlas-mark__light"
      : variant === "inverse"
        ? "atlas-mark__inverse-light"
        : undefined;
  const darkClass =
    variant === "auto"
      ? "atlas-mark__dark"
      : variant === "inverse"
        ? "atlas-mark__inverse-dark"
        : undefined;

  return (
    <span
      className={`atlas-mark inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {showLight && (
        <img
          src={logoLight}
          alt="ATLAS"
          width={size}
          height={size}
          className={lightClass}
          style={{
            width: size,
            height: size,
            objectFit: "contain",
            display: variant === "inverse" ? "none" : "block",
            filter,
          }}
        />
      )}
      {showDark && (
        <img
          src={logoDark}
          alt="ATLAS"
          width={size}
          height={size}
          className={darkClass}
          style={{
            width: size,
            height: size,
            objectFit: "contain",
            display: variant === "auto" || variant === "inverse" ? "none" : "block",
            filter,
          }}
        />
      )}
    </span>
  );
}
