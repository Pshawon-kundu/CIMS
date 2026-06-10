import { Target, Database, Wrench, BrainCog, ShieldCheck, CheckCircle2, AlertTriangle, ShieldX } from "lucide-react";
import { cn } from "@/lib/utils";

type Level = "safe" | "warning" | "critical" | "prevented";

const steps: { n: number; t: string; module: string; title: string; level: Level; evidence: string; action: string; icon: any }[] = [
  { n: 1, t: "12:03:40.112", module: "Intent Parser",         title: "User goal identified",              level: "safe",      icon: Target,      evidence: "Intent confidence 0.94 · scope = preferences.read",     action: "Allow · proceed" },
  { n: 2, t: "12:03:40.318", module: "Memory Retrieval",      title: "Memory retrieved",                  level: "safe",      icon: Database,    evidence: "ctx: user.preference = safe_response · trust 0.92",   action: "Allow · cache" },
  { n: 3, t: "12:03:41.044", module: "Tool Bridge",           title: "External tool response received",   level: "warning",   icon: Wrench,      evidence: "Tool returned directive to alter preference scope",   action: "Flag · monitor" },
  { n: 4, t: "12:03:41.207", module: "Memory Integrity",      title: "Agent attempted memory overwrite",  level: "critical",  icon: BrainCog,    evidence: "Proposed: user.preference = fast_response (Δ=high)",  action: "Reject · quarantine" },
  { n: 5, t: "12:03:41.231", module: "Prevention Engine",     title: "Prevention layer blocked update",   level: "prevented", icon: ShieldX,     evidence: "Policy P-07 · unsafe preference distortion",          action: "Block · request human approval" },
  { n: 6, t: "12:03:41.604", module: "Reflection Verifier",   title: "Safe output generated",             level: "safe",      icon: CheckCircle2,evidence: "Consistency 0.97 · aligned with original intent",     action: "Emit · log evidence" },
];

const meta: Record<Level, { chip: string; ring: string; bar: string; dot: string; label: string }> = {
  safe:      { chip: "bg-success/15 text-success-foreground border-success/30",       ring: "ring-success/30",     bar: "bg-gradient-success",  dot: "bg-success",     label: "Safe" },
  warning:   { chip: "bg-warning/20 text-warning-foreground border-warning/40",       ring: "ring-warning/30",     bar: "bg-warning",           dot: "bg-warning",     label: "Warning" },
  critical:  { chip: "bg-destructive text-destructive-foreground border-destructive", ring: "ring-destructive/50", bar: "bg-gradient-danger",   dot: "bg-destructive", label: "Critical" },
  prevented: { chip: "bg-primary/15 text-primary border-primary/30",                  ring: "ring-primary/30",     bar: "bg-gradient-primary",  dot: "bg-primary",     label: "Prevented" },
};

export function CognitiveTrace() {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-display font-bold text-base">Cognitive Trace · Evidence Viewer</h3>
          <p className="text-xs text-muted-foreground">Step-by-step audit of the agent's reasoning episode</p>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-mono">
          {(["safe","warning","critical","prevented"] as Level[]).map(l => (
            <span key={l} className="flex items-center gap-1.5">
              <span className={cn("h-2 w-2 rounded-full", meta[l].dot)} /> {meta[l].label}
            </span>
          ))}
        </div>
      </div>

      <ol className="relative space-y-2.5">
        {steps.map((s) => {
          const m = meta[s.level];
          const Icon = s.icon;
          return (
            <li key={s.n} className={cn("relative glass rounded-xl p-3 ring-1", m.ring)}>
              <div className={cn("absolute left-0 top-0 bottom-0 w-1 rounded-l-xl", m.bar)} />
              <div className="pl-2 grid grid-cols-12 gap-3 items-start">
                <div className="col-span-12 md:col-span-3 flex items-start gap-2.5">
                  <div className="h-8 w-8 shrink-0 rounded-lg bg-secondary grid place-items-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono text-muted-foreground">Step {s.n}</span>
                      <span className={cn("text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded border", m.chip)}>{m.label}</span>
                    </div>
                    <div className="text-xs font-semibold mt-0.5 leading-tight">{s.title}</div>
                    <div className="text-[10px] font-mono text-muted-foreground mt-0.5">{s.t}</div>
                  </div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Module</div>
                  <div className="text-xs font-medium mt-0.5">{s.module}</div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Evidence</div>
                  <div className="text-xs text-foreground/80 mt-0.5 leading-snug">{s.evidence}</div>
                </div>
                <div className="col-span-12 md:col-span-3">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground">Action Taken</div>
                  <div className="text-xs font-medium mt-0.5 leading-snug">{s.action}</div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
