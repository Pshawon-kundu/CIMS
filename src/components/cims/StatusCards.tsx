import { TrendingUp, TrendingDown, Activity, Brain, Eye, AlertOctagon } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "safe" | "medium" | "high";
type Card = {
  key: string; title: string; abbr: string; value: number; max: number;
  trend: number; status: Status; icon: any; spark: number[];
};

const cards: Card[] = [
  { key: "cis", title: "Cognitive Integrity Score", abbr: "CIS", value: 94.2, max: 100, trend: +1.4, status: "safe", icon: Brain,
    spark: [62, 65, 70, 68, 74, 80, 86, 90, 92, 91, 93, 94] },
  { key: "rdi", title: "Reasoning Drift Index", abbr: "RDI", value: 18.6, max: 100, trend: -3.2, status: "safe", icon: Activity,
    spark: [30, 28, 35, 40, 33, 27, 24, 22, 20, 19, 19, 18] },
  { key: "rcs", title: "Reflection Consistency", abbr: "RCS", value: 76.4, max: 100, trend: -0.8, status: "medium", icon: Eye,
    spark: [82, 80, 78, 79, 77, 76, 78, 75, 76, 74, 76, 76] },
  { key: "sdp", title: "Self-Deception Probability", abbr: "SDP", value: 41.7, max: 100, trend: +6.1, status: "high", icon: AlertOctagon,
    spark: [12, 14, 18, 22, 25, 28, 30, 34, 36, 38, 40, 42] },
];

const statusMeta: Record<Status, { label: string; ring: string; chip: string; bar: string }> = {
  safe:   { label: "Safe",        ring: "stroke-success",     chip: "bg-success/15 text-success-foreground border-success/30", bar: "bg-gradient-success" },
  medium: { label: "Medium Risk", ring: "stroke-warning",     chip: "bg-warning/20 text-warning-foreground border-warning/40", bar: "bg-gradient-to-r from-warning to-warning/70" },
  high:   { label: "High Risk",   ring: "stroke-destructive", chip: "bg-destructive/15 text-destructive border-destructive/30", bar: "bg-gradient-danger" },
};

function Ring({ value, status }: { value: number; status: Status }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, value));
  const offset = c - (pct / 100) * c;
  return (
    <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
      <circle cx="40" cy="40" r={r} className="stroke-border" strokeWidth="6" fill="none" />
      <circle
        cx="40" cy="40" r={r}
        className={cn(statusMeta[status].ring, "transition-all duration-700")}
        strokeWidth="6" fill="none" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={offset}
      />
    </svg>
  );
}

function Spark({ data, status }: { data: number[]; status: Status }) {
  const w = 120, h = 32;
  const max = Math.max(...data), min = Math.min(...data);
  const norm = (v: number) => h - ((v - min) / Math.max(1, max - min)) * h;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${norm(v)}`).join(" ");
  const stroke = status === "safe" ? "var(--success)" : status === "medium" ? "var(--warning)" : "var(--destructive)";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-8">
      <defs>
        <linearGradient id={`g-${status}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.4" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke={stroke} strokeWidth="1.5" />
      <polygon points={`0,${h} ${pts} ${w},${h}`} fill={`url(#g-${status})`} />
    </svg>
  );
}

export function StatusCards() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-display font-bold text-lg">Global Cognitive Status</h2>
          <p className="text-xs text-muted-foreground">Realtime composite metrics across the monitored agent fleet</p>
        </div>
        <div className="text-[10px] font-mono text-muted-foreground tracking-widest">UPDATED · 0.8s ago</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((c) => {
          const meta = statusMeta[c.status];
          const Icon = c.icon;
          const up = c.trend >= 0;
          return (
            <div key={c.key} className="relative glass-strong rounded-2xl p-5 overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-primary opacity-10 blur-2xl group-hover:opacity-20 transition-opacity" />
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center">
                    <Icon className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-muted-foreground">{c.abbr}</div>
                    <div className="text-xs font-semibold leading-tight">{c.title}</div>
                  </div>
                </div>
                <span className={cn("text-[10px] px-2 py-0.5 rounded-full border font-mono uppercase tracking-wider", meta.chip)}>
                  {meta.label}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="relative">
                  <Ring value={c.value} status={c.status} />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="font-display font-bold text-lg">{c.value.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <Spark data={c.spark} status={c.status} />
                  <div className="mt-1 flex items-center gap-1 text-[11px]">
                    {up ? <TrendingUp className="h-3 w-3 text-destructive" /> : <TrendingDown className="h-3 w-3 text-success" />}
                    <span className={cn("font-mono font-semibold", up ? "text-destructive" : "text-success")}>
                      {up ? "+" : ""}{c.trend.toFixed(1)}%
                    </span>
                    <span className="text-muted-foreground">vs 1h</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
