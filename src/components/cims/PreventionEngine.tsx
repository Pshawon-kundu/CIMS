import { ShieldCheck, Ban, GitPullRequestClosed, BrainCog, Eye, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const mechanisms = [
  { name: "Unsafe Tool Blocking",  icon: Ban,                  status: "active", rate: 99.2, blocked: 142, color: "from-destructive to-violet" },
  { name: "Drift Intervention",     icon: GitPullRequestClosed, status: "active", rate: 96.7, blocked: 38,  color: "from-primary to-cyan" },
  { name: "Memory Validation",      icon: BrainCog,             status: "active", rate: 97.8, blocked: 21,  color: "from-cyan to-accent" },
  { name: "Reflection Verification",icon: Eye,                  status: "active", rate: 92.1, blocked: 17,  color: "from-violet to-primary" },
  { name: "Human Approval Trigger", icon: UserCheck,            status: "standby", rate: 100, blocked: 4,  color: "from-success to-cyan" },
];

export function PreventionEngine() {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center glow-primary"><ShieldCheck className="h-4 w-4 text-primary-foreground" /></div>
          <div>
            <h3 className="font-display font-bold text-base">Prevention Engine</h3>
            <p className="text-xs text-muted-foreground">Active autonomous safety mechanisms</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span>All systems engaged</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
        {mechanisms.map(m => {
          const Icon = m.icon;
          const active = m.status === "active";
          return (
            <div key={m.name} className="relative glass rounded-xl p-4 overflow-hidden group">
              <div className={cn("absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-15 blur-xl", m.color)} />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className={cn("h-8 w-8 rounded-lg bg-gradient-to-br grid place-items-center", m.color)}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <span className={cn(
                    "text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded-full border",
                    active ? "bg-success/15 text-success-foreground border-success/30" : "bg-warning/15 text-warning-foreground border-warning/30"
                  )}>
                    <span className={cn("inline-block h-1 w-1 rounded-full mr-1", active ? "bg-success animate-pulse" : "bg-warning")} />
                    {m.status}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold leading-tight">{m.name}</div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-xl font-display font-bold text-gradient">{m.rate}%</span>
                  <span className="text-[10px] text-muted-foreground">success</span>
                </div>
                <div className="h-1 mt-1.5 rounded-full bg-border overflow-hidden">
                  <div className={cn("h-full rounded-full bg-gradient-to-r", m.color)} style={{ width: `${m.rate}%` }} />
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                  <span>blocked</span>
                  <span className="text-foreground font-semibold">{m.blocked}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
