const nodes = [
  { x: 56, y: 74, size: 8, drift: "atlas-gate-drift-a" },
  { x: 156, y: 42, size: 6, drift: "atlas-gate-drift-b" },
  { x: 284, y: 96, size: 9, drift: "atlas-gate-drift-c" },
  { x: 424, y: 54, size: 7, drift: "atlas-gate-drift-a" },
  { x: 558, y: 126, size: 8, drift: "atlas-gate-drift-b" },
  { x: 718, y: 66, size: 6, drift: "atlas-gate-drift-c" },
  { x: 872, y: 116, size: 9, drift: "atlas-gate-drift-a" },
  { x: 988, y: 68, size: 7, drift: "atlas-gate-drift-b" },
  { x: 112, y: 242, size: 7, drift: "atlas-gate-drift-c" },
  { x: 248, y: 286, size: 9, drift: "atlas-gate-drift-a" },
  { x: 378, y: 226, size: 6, drift: "atlas-gate-drift-b" },
  { x: 626, y: 262, size: 6, drift: "atlas-gate-drift-c" },
  { x: 772, y: 304, size: 8, drift: "atlas-gate-drift-a" },
  { x: 930, y: 246, size: 7, drift: "atlas-gate-drift-b" },
  { x: 72, y: 454, size: 8, drift: "atlas-gate-drift-a" },
  { x: 224, y: 534, size: 6, drift: "atlas-gate-drift-c" },
  { x: 366, y: 486, size: 7, drift: "atlas-gate-drift-b" },
  { x: 514, y: 548, size: 9, drift: "atlas-gate-drift-a" },
  { x: 654, y: 468, size: 7, drift: "atlas-gate-drift-c" },
  { x: 806, y: 532, size: 6, drift: "atlas-gate-drift-b" },
  { x: 962, y: 442, size: 8, drift: "atlas-gate-drift-a" },
] as const;

const edges = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [5, 6],
  [6, 7],
  [0, 8],
  [8, 9],
  [9, 10],
  [4, 11],
  [11, 12],
  [12, 13],
  [14, 15],
  [15, 16],
  [16, 17],
  [17, 18],
  [18, 19],
  [19, 20],
  [2, 10],
  [6, 13],
  [9, 16],
  [12, 18],
] as const;

export function LanguageGraph() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, color-mix(in oklab, var(--atlas-electric) 13%, transparent) 0%, transparent 36%), radial-gradient(circle at 50% 86%, color-mix(in oklab, var(--atlas-cyan) 16%, transparent) 0%, transparent 44%)",
        }}
      />
      <svg
        viewBox="0 0 1040 620"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="atlas-gate-visible-mask" cx="50%" cy="50%" r="63%">
            <stop offset="0%" stopColor="white" stopOpacity="0.18" />
            <stop offset="58%" stopColor="white" stopOpacity="0.72" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id="atlas-gate-mask">
            <rect width="1040" height="620" fill="url(#atlas-gate-visible-mask)" />
          </mask>
        </defs>

        <g mask="url(#atlas-gate-mask)">
          {edges.map(([a, b], i) => {
            const from = nodes[a];
            const to = nodes[b];
            return (
              <g key={`${a}-${b}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="color-mix(in oklab, var(--atlas-text-muted) 54%, var(--atlas-electric) 46%)"
                  strokeWidth="0.75"
                  opacity="0.22"
                  className="atlas-gate-line"
                  style={{ animationDelay: `${(i % 8) * 0.55}s` }}
                />
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="color-mix(in oklab, var(--atlas-cyan) 70%, var(--atlas-electric) 30%)"
                  strokeWidth="1.15"
                  pathLength="100"
                  className="atlas-gate-link-signal"
                  style={{ animationDelay: `${i * 0.38}s` }}
                />
              </g>
            );
          })}

          {nodes.map((node, i) => (
            <g
              key={i}
              className={node.drift}
              transform={`translate(${node.x} ${node.y}) rotate(45)`}
              style={{ animationDelay: `${(i % 5) * -1.7}s` }}
            >
              <rect
                x={-node.size / 2}
                y={-node.size / 2}
                width={node.size}
                height={node.size}
                fill="color-mix(in oklab, var(--atlas-surface) 48%, var(--atlas-electric) 52%)"
                stroke="color-mix(in oklab, var(--atlas-cyan) 50%, var(--atlas-electric) 50%)"
                strokeWidth="0.7"
                opacity="0.7"
                className="atlas-gate-node"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
