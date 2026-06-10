import { useState } from "react";
import {
  AlertOctagon,
  UserCheck,
  Check,
  X,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const flow = [
  {
    label: "Critical Risk Detected",
    sub: "Suspicious memory rewrite",
    icon: AlertOctagon,
    tone: "destructive",
  },
  {
    label: "Human Approval Required",
    sub: "Routed to on-call reviewer",
    icon: UserCheck,
    tone: "warning",
  },
  {
    label: "Reviewer Decision",
    sub: "Approve / Reject within 90s",
    icon: Check,
    tone: "primary",
  },
  {
    label: "Safe Execution",
    sub: "Action committed or denied",
    icon: ShieldCheck,
    tone: "success",
  },
];

const toneMap: Record<string, { bg: string; ring: string; icon: string }> = {
  destructive: {
    bg: "bg-gradient-danger",
    ring: "ring-destructive/30",
    icon: "text-white",
  },
  warning: {
    bg: "bg-warning",
    ring: "ring-warning/30",
    icon: "text-warning-foreground",
  },
  primary: {
    bg: "bg-gradient-primary",
    ring: "ring-primary/30",
    icon: "text-primary-foreground",
  },
  success: {
    bg: "bg-gradient-success",
    ring: "ring-success/30",
    icon: "text-white",
  },
};

export function HumanInTheLoop() {
  const [decision, setDecision] = useState<"Approve" | "Reject" | null>(null);

  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h3 className="font-display font-bold text-base">
            Human-in-the-Loop Flow
          </h3>
          <p className="text-xs text-muted-foreground">
            Critical risks escalate to human review before execution
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDecision("Approve")}
            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-success/15 text-success-foreground border border-success/30 flex items-center gap-1.5 hover:bg-success/25 transition"
          >
            <Check className="h-3 w-3" /> Approve
          </button>
          <button
            type="button"
            onClick={() => setDecision("Reject")}
            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-destructive/15 text-destructive border border-destructive/30 flex items-center gap-1.5 hover:bg-destructive/25 transition"
          >
            <X className="h-3 w-3" /> Reject
          </button>
        </div>
      </div>

      {decision && (
        <div className="mb-4 rounded-2xl bg-background/80 p-4 ring-1 ring-border">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                Decision Recorded
              </div>
              <div className="text-sm font-semibold">
                {decision} action submitted for review
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDecision(null)}
              className="text-[11px] font-mono text-primary hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
        {flow.map((f, i) => {
          const Icon = f.icon;
          const t = toneMap[f.tone];
          return (
            <div key={f.label} className="relative">
              <div className={`glass rounded-xl p-3 ring-1 ${t.ring} h-full`}>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`h-9 w-9 rounded-lg grid place-items-center ${t.bg}`}
                  >
                    <Icon className={`h-4 w-4 ${t.icon}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                      Stage {i + 1}
                    </div>
                    <div className="text-xs font-semibold leading-tight">
                      {f.label}
                    </div>
                  </div>
                </div>
                <div className="text-[11px] text-muted-foreground mt-2">
                  {f.sub}
                </div>
              </div>
              {i < flow.length - 1 && (
                <ArrowRight className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
