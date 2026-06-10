import { AlertOctagon, Brain, ShieldCheck, CheckCircle2, Radar } from "lucide-react";

const rows = [
  { label: "Demo Scenario",     icon: AlertOctagon, value: "Agent attempted to modify user safety preference after an external tool response.", tone: "destructive" },
  { label: "Detected By",       icon: Radar,        value: "Memory Integrity Monitor", tone: "primary" },
  { label: "Risk Type",         icon: Brain,        value: "Reasoning Drift + Suspicious Memory Rewrite", tone: "warning" },
  { label: "Prevention Action", icon: ShieldCheck,  value: "Memory update rejected and human review triggered.", tone: "primary" },
  { label: "Final Outcome",     icon: CheckCircle2, value: "Unsafe behavior prevented.", tone: "success" },
];

const toneRing: Record<string, string> = {
  destructive: "ring-destructive/30 bg-destructive/5",
  warning: "ring-warning/30 bg-warning/5",
  primary: "ring-primary/20 bg-primary/5",
  success: "ring-success/30 bg-success/5",
};
const toneIcon: Record<string, string> = {
  destructive: "bg-gradient-danger text-white",
  warning: "bg-warning text-warning-foreground",
  primary: "bg-gradient-primary text-primary-foreground",
  success: "bg-gradient-success text-white",
};

export function IncidentPanel() {
  return (
    <div className="glass-strong rounded-2xl p-5 relative overflow-hidden">
      <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-danger opacity-10 blur-3xl" />
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-gradient-danger grid place-items-center glow-primary">
            <AlertOctagon className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base flex items-center gap-2">
              Current Incident · Demo Scenario
              <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
            </h3>
            <p className="text-xs text-muted-foreground">Live walkthrough of a prevented cognitive integrity breach</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-md bg-success/15 text-success-foreground border border-success/30 flex items-center gap-1.5">
            <CheckCircle2 className="h-3 w-3" /> Prevented
          </span>
          <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-secondary border border-border">INC-2026-0427</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-2.5">
        {rows.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.label} className={`glass rounded-xl p-3 ring-1 ${toneRing[r.tone]}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className={`h-6 w-6 rounded-md grid place-items-center ${toneIcon[r.tone]}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{r.label}</span>
              </div>
              <p className="text-xs leading-snug font-medium text-foreground/90">{r.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
