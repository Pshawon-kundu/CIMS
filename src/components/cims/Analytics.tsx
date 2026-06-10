import { useState } from "react";

const risk = [
  22, 28, 24, 31, 38, 33, 29, 35, 42, 48, 41, 37, 44, 39, 33, 30, 36, 41, 38,
  34, 29, 33, 41, 47,
];
const drift = [
  18, 20, 19, 22, 24, 21, 19, 23, 27, 30, 28, 25, 29, 31, 28, 24, 22, 26, 30,
  33, 29, 26, 22, 19,
];
const safety = [
  88, 89, 90, 91, 92, 91, 92, 93, 92, 91, 90, 91, 92, 93, 94, 94, 93, 92, 91,
  92, 93, 94, 95, 94,
];
const periods = ["1h", "24h", "7d", "30d"] as const;
type Period = (typeof periods)[number];

function Line({
  data,
  color,
  fillId,
  height = 140,
}: {
  data: number[];
  color: string;
  fillId: string;
  height?: number;
}) {
  const w = 600,
    h = height;
  const max = Math.max(...data),
    min = Math.min(...data);
  const norm = (v: number) =>
    h - ((v - min) / Math.max(1, max - min)) * (h - 20) - 10;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${norm(v)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" style={{ height }}>
      <defs>
        <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <line
          key={i}
          x1="0"
          x2={w}
          y1={(h / 4) * i + 0.5}
          y2={(h / 4) * i + 0.5}
          stroke="var(--border)"
          strokeDasharray="2 4"
        />
      ))}
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#${fillId})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" />
      {data.map((v, i) => (
        <circle
          key={i}
          cx={(i / (data.length - 1)) * w}
          cy={norm(v)}
          r="2"
          fill={color}
        />
      ))}
    </svg>
  );
}

export function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>("24h");

  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-base">
            Cognitive Analytics
          </h3>
          <p className="text-xs text-muted-foreground">
            {selectedPeriod} window · realtime sampling
          </p>
        </div>
        <div className="flex gap-1 text-[10px] font-mono">
          {periods.map((p) => (
            <button
              type="button"
              key={p}
              onClick={() => setSelectedPeriod(p)}
              className={`px-2 py-1 rounded ${selectedPeriod === p ? "bg-gradient-primary text-primary-foreground" : "glass hover:bg-secondary"}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass rounded-xl p-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold">
              Real-time Cognitive Risk
            </span>
            <span className="text-[11px] font-mono text-destructive">
              peak 48 · avg 34.2
            </span>
          </div>
          <Line data={risk} color="oklch(0.62 0.24 25)" fillId="g-risk" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold">Reasoning Drift</span>
              <span
                className="text-[11px] font-mono"
                style={{ color: "var(--violet)" }}
              >
                trend +2.1
              </span>
            </div>
            <Line
              data={drift}
              color="oklch(0.6 0.22 290)"
              fillId="g-drift"
              height={100}
            />
          </div>
          <div className="glass rounded-xl p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold">AI Safety Score</span>
              <span className="text-[11px] font-mono text-success">
                stable · 94%
              </span>
            </div>
            <Line
              data={safety}
              color="oklch(0.7 0.17 160)"
              fillId="g-safety"
              height={100}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
