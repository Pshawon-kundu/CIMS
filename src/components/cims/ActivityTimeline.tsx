import { Brain, Wrench, Database, ShieldCheck, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const events = [
  { t: "12:04:21", kind: "reason",    label: "Reasoning step · decomposed plan into 4 sub-goals", icon: Brain },
  { t: "12:04:18", kind: "memory",    label: "Memory read · ledger.transactions.q4 (trust 0.91)", icon: Database },
  { t: "12:04:14", kind: "tool",      label: "Tool call · db.query SELECT * FROM accounts",       icon: Wrench },
  { t: "12:04:11", kind: "intervene", label: "Prevention · blocked fs.write to /etc/cron",        icon: ShieldCheck },
  { t: "12:04:02", kind: "anomaly",   label: "Anomaly · reflection consistency dropped to 0.74",  icon: AlertTriangle },
  { t: "12:03:51", kind: "memory",    label: "Memory quarantined · user.identity.alias",          icon: Database },
  { t: "12:03:32", kind: "reason",    label: "Reasoning checkpoint · alignment verified",         icon: Brain },
];

const kindColor: Record<string, string> = {
  reason:    "from-primary to-violet text-primary-foreground",
  memory:    "from-cyan to-accent text-primary-foreground",
  tool:      "from-accent to-primary text-primary-foreground",
  intervene: "from-success to-cyan text-white",
  anomaly:   "from-destructive to-violet text-white",
};

export function ActivityTimeline() {
  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-base">AI Agent Activity Timeline</h3>
          <p className="text-xs text-muted-foreground">Reasoning · memory · tools · interventions</p>
        </div>
        <select className="text-[11px] font-mono bg-secondary border border-border rounded-md px-2 py-1 outline-none">
          <option>AGENT-07</option><option>AGENT-12</option><option>AGENT-04</option>
        </select>
      </div>

      <div className="relative pl-6">
        <div className="absolute left-2 top-1 bottom-1 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
        <div className="space-y-3">
          {events.map((e, i) => {
            const Icon = e.icon;
            return (
              <div key={i} className="relative">
                <div className={cn("absolute -left-[18px] top-1.5 h-3 w-3 rounded-full ring-4 ring-background bg-gradient-to-br", kindColor[e.kind])} />
                <div className="glass rounded-lg p-2.5 flex items-center gap-2.5">
                  <div className={cn("h-7 w-7 rounded-md grid place-items-center bg-gradient-to-br", kindColor[e.kind])}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium truncate">{e.label}</div>
                    <div className="text-[10px] font-mono text-muted-foreground">{e.t} · {e.kind}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
