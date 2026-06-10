import { Microscope, ShieldCheck, BrainCog, GitBranch, Eye, Gauge, Activity } from "lucide-react";

const items = [
  { title: "Trajectory-level Cognitive Auditing", icon: Activity,    color: "from-violet to-primary" },
  { title: "Real-time Prevention Layer",          icon: ShieldCheck, color: "from-primary to-cyan" },
  { title: "Memory Integrity Validation",         icon: BrainCog,    color: "from-cyan to-accent" },
  { title: "Reasoning Drift Detection",           icon: GitBranch,   color: "from-accent to-primary" },
  { title: "Reflection Consistency Analysis",     icon: Eye,         color: "from-primary to-violet" },
  { title: "Cognitive Risk Scoring",              icon: Gauge,       color: "from-violet to-cyan" },
];

export function ResearchContributions() {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center glow-primary">
          <Microscope className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display font-bold text-base">Research Contributions</h3>
          <p className="text-xs text-muted-foreground">Core capabilities introduced by the CIMP framework</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {items.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="relative glass rounded-xl p-3 overflow-hidden group">
              <div className={`absolute -top-8 -right-8 h-20 w-20 rounded-full bg-gradient-to-br ${c.color} opacity-15 blur-xl`} />
              <div className={`relative h-8 w-8 rounded-lg bg-gradient-to-br ${c.color} grid place-items-center`}>
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div className="relative mt-2.5 text-xs font-semibold leading-tight">{c.title}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
