import { useMemo } from "react";

type Props = { density?: number; className?: string; height?: string };

type Node = { x: number; y: number; r: number };

export function DiamondNetwork({
  density = 18,
  className = "",
  height = "100%",
}: Props) {
  const { nodes, links } = useMemo(() => {
    const rng = mulberry32(11);
    const ns: Node[] = Array.from({ length: density }, () => {
      // Push nodes toward edges — keep the center quiet for text.
      const cx = rng();
      const cy = rng();
      const edgeBias = (v: number) => (v < 0.5 ? v * 0.6 : 1 - (1 - v) * 0.6);
      return {
        x: edgeBias(cx) * 1000,
        y: edgeBias(cy) * 600,
        r: 3 + rng() * 4,
      };
    });
    const ls: [number, number][] = [];
    for (let i = 0; i < ns.length; i++) {
      for (let j = i + 1; j < ns.length; j++) {
        const dx = ns[i].x - ns[j].x;
        const dy = ns[i].y - ns[j].y;
        if (Math.hypot(dx, dy) < 220) ls.push([i, j]);
      }
    }
    return { nodes: ns, links: ls };
  }, [density]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full atlas-drift-slow"
        style={{ opacity: 0.55 }}
      >
        <defs>
          <radialGradient id="atlas-bg-mask" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="55%" stopColor="white" stopOpacity="0.2" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id="atlas-edge-mask">
            <rect width="1000" height="600" fill="url(#atlas-bg-mask)" />
          </mask>
        </defs>
        <g mask="url(#atlas-edge-mask)">
          {links.map(([a, b], i) => {
            const na = nodes[a];
            const nb = nodes[b];
            return (
              <line
                key={i}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke="var(--atlas-line-strong)"
                strokeWidth="0.4"
                opacity="0.45"
                className="atlas-pulse-line"
                style={{ animationDelay: `${(i % 7) * 0.8}s` }}
              />
            );
          })}
          {nodes.map((n, i) => (
            <g key={i} transform={`translate(${n.x} ${n.y}) rotate(45)`}>
              <rect
                x={-n.r}
                y={-n.r}
                width={n.r * 2}
                height={n.r * 2}
                fill="none"
                stroke="var(--atlas-line-strong)"
                strokeWidth="0.6"
                opacity={0.55}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
