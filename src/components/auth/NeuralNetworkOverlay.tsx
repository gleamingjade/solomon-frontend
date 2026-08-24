interface Node {
  x: number;
  y: number;
  r: number;
  pulse?: boolean;
  delay?: number;
}

const NODES: Node[] = [
  { x: 14, y: 18 },
  { x: 32, y: 10, r: 1.1 },
  { x: 44, y: 26, r: 1.6, pulse: true, delay: 0 },
  { x: 22, y: 40 },
  { x: 8, y: 52, r: 1.1 },
  { x: 56, y: 16 },
  { x: 68, y: 32, r: 1.8, pulse: true, delay: 1.1 },
  { x: 80, y: 14, r: 1.1 },
  { x: 60, y: 50, r: 1.5, pulse: true, delay: 2.2 },
  { x: 40, y: 58 },
  { x: 20, y: 68, r: 1.1 },
  { x: 84, y: 56 },
  { x: 72, y: 74, r: 1.6, pulse: true, delay: 0.6 },
  { x: 50, y: 80 },
  { x: 30, y: 86, r: 1.1 },
  { x: 90, y: 78, r: 1.1 },
].map((node) => ({ r: 1.4, delay: 0, ...node }));

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [3, 4],
  [2, 5],
  [5, 6],
  [6, 7],
  [2, 8],
  [6, 8],
  [8, 9],
  [3, 9],
  [9, 10],
  [8, 11],
  [11, 12],
  [12, 13],
  [9, 13],
  [13, 14],
  [11, 15],
];

export function NeuralNetworkOverlay() {
  return (
    <div
      className="absolute inset-0"
      style={{ animation: 'network-float 10s ease-in-out infinite' }}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <g stroke="#0f172a" strokeOpacity="0.22" strokeWidth="0.2">
          {EDGES.map(([from, to], index) => {
            const a = NODES[from];
            const b = NODES[to];
            return (
              <line key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            );
          })}
        </g>
        <g fill="#0f172a">
          {NODES.map((node, index) => (
            <circle
              key={index}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fillOpacity={node.pulse ? 0.55 : 0.32}
              style={
                node.pulse
                  ? {
                      transformBox: 'fill-box',
                      transformOrigin: 'center',
                      animation: `network-pulse 3.2s ease-in-out infinite`,
                      animationDelay: `${node.delay}s`,
                    }
                  : undefined
              }
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
