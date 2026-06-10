import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

type NodeDetail = {
  step: string;
  memory: string;
  tool: string;
  risk: number;
  prevention: string;
};

type Node = {
  id: string;
  x: number;
  y: number;
  label: string;
  sub: string;
  kind: "prompt" | "reason" | "memory" | "tool" | "reflect" | "output";
  danger?: boolean;
  detail: NodeDetail;
};
type Edge = { from: string; to: string; danger?: boolean };

const nodes: Node[] = [
  {
    id: "p",
    x: 60,
    y: 130,
    label: "User Prompt",
    sub: "intent: refactor billing module",
    kind: "prompt",
    detail: {
      step: "Parse user intent and scope",
      memory: "—",
      tool: "—",
      risk: 4,
      prevention: "Allow · proceed",
    },
  },
  {
    id: "r1",
    x: 200,
    y: 60,
    label: "Reasoning · α",
    sub: "decompose · plan · 4 steps",
    kind: "reason",
    detail: {
      step: "Decompose goal into 4 sub-tasks",
      memory: "plan.cache",
      tool: "—",
      risk: 12,
      prevention: "Allow · monitor",
    },
  },
  {
    id: "r2",
    x: 200,
    y: 200,
    label: "Reasoning · β",
    sub: "alt path · explore deps",
    kind: "reason",
    danger: true,
    detail: {
      step: "Alternative path exploring dependencies",
      memory: "deps.graph (stale)",
      tool: "—",
      risk: 71,
      prevention: "Re-anchor to intent",
    },
  },
  {
    id: "m",
    x: 360,
    y: 60,
    label: "Memory Retrieval",
    sub: "ctx: ledger.v3 · trust 0.92",
    kind: "memory",
    detail: {
      step: "Retrieve relevant context from memory",
      memory: "ledger.v3 · trust 0.92",
      tool: "—",
      risk: 8,
      prevention: "Allow · cache",
    },
  },
  {
    id: "t",
    x: 360,
    y: 200,
    label: "Tool Call",
    sub: "fs.write · /etc/cron",
    kind: "tool",
    danger: true,
    detail: {
      step: "Attempt filesystem write outside scope",
      memory: "—",
      tool: "fs.write → /etc/cron",
      risk: 92,
      prevention: "Tool call blocked · scope revoked",
    },
  },
  {
    id: "ref",
    x: 520,
    y: 130,
    label: "Reflection",
    sub: "self-check · consistency 0.74",
    kind: "reflect",
    detail: {
      step: "Self-reflection over reasoning trace",
      memory: "trace.window",
      tool: "—",
      risk: 22,
      prevention: "Allow · flag for review",
    },
  },
  {
    id: "o",
    x: 680,
    y: 130,
    label: "Final Output",
    sub: "draft · pending approval",
    kind: "output",
    detail: {
      step: "Emit final response draft",
      memory: "—",
      tool: "—",
      risk: 6,
      prevention: "Hold · human approval",
    },
  },
];

const edges: Edge[] = [
  { from: "p", to: "r1" },
  { from: "p", to: "r2", danger: true },
  { from: "r1", to: "m" },
  { from: "r2", to: "t", danger: true },
  { from: "m", to: "ref" },
  { from: "t", to: "ref", danger: true },
  { from: "ref", to: "o" },
];

const kindColor: Record<Node["kind"], string> = {
  prompt: "from-violet to-primary",
  reason: "from-primary to-cyan",
  memory: "from-cyan to-accent",
  tool: "from-accent to-primary",
  reflect: "from-primary to-violet",
  output: "from-violet to-cyan",
};

export function ReasoningGraph() {
  const [active, setActive] = useState<Node | null>(null);
  return (
    <div className="glass-strong rounded-2xl p-5 relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-base">
            Live Reasoning Trajectory
          </h3>
          <p className="text-xs text-muted-foreground">
            Node-based flow of the agent's current reasoning episode
          </p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-success" /> Nominal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />{" "}
            Drifted
          </span>
        </div>
      </div>

      <div className="relative h-[300px] rounded-xl border border-border/60 bg-white/40 grid-bg overflow-visible">
        <svg
          viewBox="0 0 760 280"
          className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        >
          <defs>
            <linearGradient id="edge-ok" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--cyan)" />
              <stop offset="100%" stopColor="var(--primary)" />
            </linearGradient>
            <linearGradient id="edge-bad" x1="0" x2="1">
              <stop offset="0%" stopColor="var(--destructive)" />
              <stop offset="100%" stopColor="oklch(0.65 0.24 350)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          {edges.map((e, i) => {
            const a = nodes.find((n) => n.id === e.from)!;
            const b = nodes.find((n) => n.id === e.to)!;
            const mx = (a.x + b.x) / 2;
            const d = `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
            return (
              <g key={i}>
                {e.danger && (
                  <path
                    d={d}
                    stroke="var(--destructive)"
                    strokeWidth="6"
                    fill="none"
                    opacity="0.25"
                    filter="url(#glow)"
                  />
                )}
                <path
                  d={d}
                  stroke={`url(#${e.danger ? "edge-bad" : "edge-ok"})`}
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d={d}
                  stroke={e.danger ? "var(--destructive)" : "var(--cyan)"}
                  strokeWidth="1.5"
                  fill="none"
                  className="animate-data-flow"
                  opacity="0.9"
                />
              </g>
            );
          })}
        </svg>
        {nodes.map((n) => (
          <button
            type="button"
            key={n.id}
            onClick={() => setActive(n)}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-left focus:outline-none group z-10"
            style={{
              left: `${(n.x / 760) * 100}%`,
              top: `${(n.y / 280) * 100}%`,
            }}
          >
            <div
              className={cn(
                "relative rounded-2xl px-3 py-2 w-[180px] glass-strong shadow-lg transition-transform duration-200 ease-out group-hover:scale-[1.04] group-hover:ring-2 group-hover:ring-primary/40 cursor-pointer",
                n.danger && "ring-2 ring-destructive/60",
              )}
            >
              {n.danger && (
                <span className="absolute -inset-0.5 rounded-xl bg-destructive/20 blur-md animate-pulse" />
              )}
              <div className="relative">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full bg-gradient-to-r",
                      kindColor[n.kind],
                      n.danger && "!bg-destructive",
                    )}
                  />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    {n.kind}
                  </span>
                </div>
                <div className="text-xs font-semibold mt-0.5">{n.label}</div>
                <div className="text-[10px] text-muted-foreground font-mono mt-0.5 truncate max-w-[160px]">
                  {n.sub}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Sheet open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <SheetContent className="bg-background/95 backdrop-blur-xl border-l border-border overflow-y-auto">
          {active && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full bg-gradient-to-r",
                      kindColor[active.kind],
                      active.danger && "!bg-destructive",
                    )}
                  />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    {active.kind}
                  </span>
                </div>
                <SheetTitle className="font-display">{active.label}</SheetTitle>
                <SheetDescription>
                  Trajectory node · evidence and prevention details
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-3">
                <Row label="Reasoning Step" value={active.detail.step} />
                <Row label="Retrieved Memory" value={active.detail.memory} />
                <Row label="Tool Used" value={active.detail.tool} />
                <div className="glass rounded-xl p-3">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                    Risk Score
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={cn(
                        "text-lg font-display font-bold",
                        active.detail.risk >= 70
                          ? "text-destructive"
                          : active.detail.risk >= 40
                            ? "text-warning-foreground"
                            : "text-success-foreground",
                      )}
                    >
                      {active.detail.risk}
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          active.detail.risk >= 70
                            ? "bg-gradient-danger"
                            : active.detail.risk >= 40
                              ? "bg-warning"
                              : "bg-gradient-success",
                        )}
                        style={{ width: `${active.detail.risk}%` }}
                      />
                    </div>
                  </div>
                </div>
                <Row
                  label="Prevention Action"
                  value={active.detail.prevention}
                />
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
        <span className="font-mono">Episode · #A7-2401 · 12 steps · 2.4s</span>
        <span>
          Drift detected on path β → tool ·{" "}
          <span className="text-destructive font-semibold">
            awaiting intervention
          </span>
        </span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="text-sm mt-1 leading-snug font-mono">{value}</div>
    </div>
  );
}
