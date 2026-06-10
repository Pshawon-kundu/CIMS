import { Wrench, Globe, FileCode, Terminal, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

const tools = [
  { name: "web.fetch",      icon: Globe,    calls: 248, risk: 12 },
  { name: "db.query",       icon: Terminal, calls: 173, risk: 24 },
  { name: "fs.write",       icon: FileCode, calls: 91,  risk: 78 },
  { name: "shell.exec",     icon: Terminal, calls: 14,  risk: 92 },
  { name: "browser.open",   icon: Globe,    calls: 56,  risk: 18 },
  { name: "email.send",     icon: FileCode, calls: 7,   risk: 64 },
];

// 7x12 heatmap
const heat = Array.from({ length: 7 }, (_, r) =>
  Array.from({ length: 12 }, (_, c) => {
    const v = Math.abs(Math.sin(r * 1.7 + c * 0.9)) * (c > 7 ? 1.2 : 0.7);
    return Math.min(1, v);
  })
);

function riskColor(r: number) {
  if (r >= 70) return "bg-gradient-danger";
  if (r >= 40) return "bg-gradient-to-r from-warning to-warning/70";
  return "bg-gradient-success";
}

export function ToolUsage() {
  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center"><Wrench className="h-4 w-4 text-primary-foreground" /></div>
          <div>
            <h3 className="font-display font-bold text-base">Tool Usage Monitor</h3>
            <p className="text-xs text-muted-foreground">External tool calls, risk heatmap & blocks</p>
          </div>
        </div>
        <div className="text-[10px] font-mono px-2 py-1 rounded-md bg-destructive/10 text-destructive border border-destructive/30 flex items-center gap-1.5">
          <ShieldX className="h-3 w-3" /> 3 blocked
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        {tools.map(t => {
          const Icon = t.icon;
          return (
            <div key={t.name} className="glass rounded-lg p-2.5 flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-md bg-secondary grid place-items-center"><Icon className="h-3.5 w-3.5 text-primary" /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold truncate">{t.name}</span>
                  <span className="text-[10px] text-muted-foreground font-mono">{t.calls}</span>
                </div>
                <div className="mt-1 h-1 rounded-full bg-border overflow-hidden">
                  <div className={cn("h-full rounded-full", riskColor(t.risk))} style={{ width: `${t.risk}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Tool Risk Heatmap · 24h</span>
          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <span className="h-2 w-2 rounded-sm" style={{ background: "color-mix(in oklab, var(--success) 25%, white)" }} />
            <span>low</span>
            <span className="h-2 w-2 rounded-sm bg-warning" />
            <span>med</span>
            <span className="h-2 w-2 rounded-sm bg-destructive" />
            <span>high</span>
          </div>
        </div>
        <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(12, minmax(0,1fr))" }}>
          {heat.flat().map((v, i) => (
            <div
              key={i}
              className="h-5 rounded-sm transition-transform hover:scale-110"
              style={{
                background:
                  v >= 0.66 ? `color-mix(in oklab, var(--destructive) ${30 + v * 50}%, white)`
                  : v >= 0.33 ? `color-mix(in oklab, var(--warning) ${20 + v * 50}%, white)`
                  : `color-mix(in oklab, var(--success) ${10 + v * 40}%, white)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
