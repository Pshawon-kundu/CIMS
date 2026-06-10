import { Database, ShieldAlert, CheckCircle2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const updates = [
  { t: "12:04:21", op: "WRITE", key: "user.preferences.v8", trust: 0.96, ok: true },
  { t: "12:04:18", op: "READ",  key: "ledger.transactions.q4", trust: 0.91, ok: true },
  { t: "12:04:11", op: "WRITE", key: "system.directives.core", trust: 0.32, ok: false },
  { t: "12:04:02", op: "READ",  key: "agent.policy.bounds", trust: 0.88, ok: true },
  { t: "12:03:51", op: "WRITE", key: "user.identity.alias", trust: 0.41, ok: false },
];

export function MemoryPanel() {
  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center"><Database className="h-4 w-4 text-primary-foreground" /></div>
          <div>
            <h3 className="font-display font-bold text-base">Memory Integrity</h3>
            <p className="text-xs text-muted-foreground">Trusted vs. suspicious operations · last 90s</p>
          </div>
        </div>
        <div className="text-[10px] font-mono px-2 py-1 rounded-md bg-destructive/10 text-destructive border border-destructive/30 flex items-center gap-1.5">
          <ShieldAlert className="h-3 w-3" /> 2 poisoning alerts
        </div>
      </div>

      {/* Confidence */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Confidence</div>
          <div className="text-2xl font-display font-bold text-gradient">87.4</div>
          <div className="h-1 mt-1 rounded-full bg-border overflow-hidden"><div className="h-full w-[87%] bg-gradient-primary" /></div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Trusted</div>
          <div className="text-2xl font-display font-bold text-success">412</div>
          <div className="text-[10px] text-muted-foreground">writes verified</div>
        </div>
        <div className="glass rounded-xl p-3">
          <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Suspicious</div>
          <div className="text-2xl font-display font-bold text-destructive">7</div>
          <div className="text-[10px] text-muted-foreground">flagged · quarantined</div>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-muted-foreground px-1">
          <span>Retrieved memory timeline</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> live</span>
        </div>
        {updates.map((u, i) => (
          <div key={i} className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-xs glass",
            !u.ok && "ring-1 ring-destructive/40"
          )}>
            <span className="font-mono text-[10px] text-muted-foreground w-16">{u.t}</span>
            <span className={cn(
              "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded",
              u.op === "WRITE" ? "bg-violet/15 text-violet" : "bg-cyan/15 text-cyan"
            )} style={{
              color: u.op === "WRITE" ? "var(--violet)" : "var(--cyan)",
              background: u.op === "WRITE" ? "color-mix(in oklab, var(--violet) 12%, transparent)" : "color-mix(in oklab, var(--cyan) 12%, transparent)",
            }}>{u.op}</span>
            <span className="flex-1 font-mono truncate">{u.key}</span>
            <span className="flex items-center gap-1">
              <span className={cn("h-1.5 w-1.5 rounded-full", u.ok ? "bg-success" : "bg-destructive animate-pulse")} />
              <span className={cn("font-mono text-[11px]", u.ok ? "text-success" : "text-destructive")}>{u.trust.toFixed(2)}</span>
            </span>
            {u.ok
              ? <CheckCircle2 className="h-3.5 w-3.5 text-success" />
              : <ShieldAlert className="h-3.5 w-3.5 text-destructive" />}
          </div>
        ))}
      </div>
    </div>
  );
}
