"use client";

const NODES = [
  { id: "core", x: 210, y: 190, r: 15, label: "NF" },
  { id: "edu", x: 70, y: 70, r: 10, label: "Education" },
  { id: "market", x: 350, y: 60, r: 10, label: "Marketplaces" },
  { id: "hiring", x: 380, y: 250, r: 10, label: "Hiring" },
  { id: "mentor", x: 90, y: 300, r: 10, label: "Mentorship" },
  { id: "ml", x: 235, y: 340, r: 8, label: "ML" },
  { id: "devops", x: 45, y: 190, r: 8, label: "DevOps" },
];

const EDGES: [string, string][] = [
  ["core", "edu"],
  ["core", "market"],
  ["core", "hiring"],
  ["core", "mentor"],
  ["core", "ml"],
  ["core", "devops"],
  ["edu", "devops"],
  ["market", "hiring"],
  ["mentor", "devops"],
];

function findNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

export default function NetworkGraphic() {
  return (
    <svg
      viewBox="0 0 420 400"
      className="h-auto w-full max-w-[420px]"
      role="img"
      aria-label="Diagram of Ngwa Frank's connected areas of work: education, marketplaces, hiring, mentorship, machine learning and DevOps"
    >
      <g stroke="currentColor" className="text-border" strokeWidth="1">
        {EDGES.map(([a, b], i) => {
          const from = findNode(a);
          const to = findNode(b);
          return (
            <line
              key={`${a}-${b}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              className="network-edge"
              style={{ animationDelay: `${i * 90}ms` }}
            />
          );
        })}
      </g>

      {NODES.map((n, i) => (
        <g key={n.id} className="network-node" style={{ animationDelay: `${i * 80}ms` }}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.id === "core" ? "var(--accent)" : "var(--paper-raised)"}
            stroke={n.id === "core" ? "var(--accent)" : "currentColor"}
            className={n.id === "core" ? "" : "text-border"}
            strokeWidth={n.id === "core" ? 0 : 1.25}
          />
          {n.id === "core" ? (
            <text
              x={n.x}
              y={n.y + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight={600}
              fill="var(--accent-ink)"
            >
              NF
            </text>
          ) : (
            <text
              x={n.x}
              y={n.y - n.r - 8}
              textAnchor="middle"
              fontSize="11"
              className="fill-ink-soft"
            >
              {n.label}
            </text>
          )}
        </g>
      ))}

      <style>{`
        .network-edge {
          stroke-dasharray: 260;
          stroke-dashoffset: 260;
          animation: draw-edge 900ms ease-out forwards;
        }
        .network-node {
          opacity: 0;
          transform-origin: center;
          animation: pop-node 500ms ease-out forwards;
        }
        @keyframes draw-edge {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pop-node {
          from { opacity: 0; transform: scale(0.6); }
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .network-edge, .network-node {
            animation: none;
            opacity: 1;
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </svg>
  );
}
