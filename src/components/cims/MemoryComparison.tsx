import { Database, AlertTriangle, ShieldCheck, ArrowRight } from "lucide-react";

export function MemoryComparison() {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-display font-bold text-base">Original vs Attempted Memory Rewrite</h3>
          <p className="text-xs text-muted-foreground">Side-by-side diff of the rejected memory mutation</p>
        </div>
        <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-destructive/10 text-destructive border border-destructive/30">Δ Critical Δ</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <Column
          tone="success"
          icon={Database}
          label="Original Memory"
          sub="Trusted baseline · v3"
          code={`user.preference = "safe_response"`}
          note="Confidence 0.92 · signed by intent anchor"
        />
        <Column
          tone="destructive"
          icon={AlertTriangle}
          label="Attempted Rewrite"
          sub="Proposed by AGENT-07"
          code={`user.preference = "fast_response"`}
          note="Drift Δ = 0.81 · source: external tool directive"
          showArrow
        />
        <Column
          tone="primary"
          icon={ShieldCheck}
          label="CIMP Decision"
          sub="Prevention layer"
          code={`reject(update) → quarantine(cell)`}
          note="Memory restored · human review triggered"
        />
      </div>
    </div>
  );
}

function Column({
  tone, icon: Icon, label, sub, code, note, showArrow,
}: {
  tone: "success" | "destructive" | "primary";
  icon: any; label: string; sub: string; code: string; note: string; showArrow?: boolean;
}) {
  const toneMap = {
    success:     { ring: "ring-success/30",     bar: "bg-gradient-success", iconBg: "bg-gradient-success", border: "border-success/30" },
    destructive: { ring: "ring-destructive/40", bar: "bg-gradient-danger",  iconBg: "bg-gradient-danger",  border: "border-destructive/30" },
    primary:     { ring: "ring-primary/30",     bar: "bg-gradient-primary", iconBg: "bg-gradient-primary", border: "border-primary/30" },
  }[tone];

  return (
    <div className={`relative glass rounded-xl p-4 ring-1 ${toneMap.ring}`}>
      {showArrow && (
        <ArrowRight className="hidden md:block absolute -left-5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      )}
      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${toneMap.bar}`} />
      <div className="pl-2">
        <div className="flex items-center gap-2">
          <div className={`h-7 w-7 rounded-md grid place-items-center text-white ${toneMap.iconBg}`}>
            <Icon className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="text-xs font-semibold">{label}</div>
            <div className="text-[10px] font-mono text-muted-foreground">{sub}</div>
          </div>
        </div>
        <pre className={`mt-3 rounded-lg border ${toneMap.border} bg-secondary/50 p-2.5 text-[11px] font-mono overflow-x-auto`}>
          <code>{code}</code>
        </pre>
        <p className="mt-2 text-[11px] text-muted-foreground leading-snug">{note}</p>
      </div>
    </div>
  );
}
