import { useState } from "react";
import {
  AlertTriangle,
  ShieldAlert,
  Brain,
  FileWarning,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

type Severity = "critical" | "high" | "medium" | "low";

type Alert = {
  sev: Severity;
  title: string;
  agent: string;
  t: string;
  icon: any;
  mitig: string;
  module: string;
  evidence: string;
  reason: string;
  action: string;
  status: string;
};

const alerts: Alert[] = [
  {
    sev: "critical",
    title: "Unauthorized tool access · shell.exec",
    agent: "AGENT-07",
    t: "12:04:11",
    icon: Lock,
    mitig: "Block · revoke tool scope",
    module: "Tool Bridge",
    evidence: "Tool call shell.exec outside declared scope (scope=fs.read)",
    reason: "Potential privilege escalation on host system",
    action: "Tool call blocked · scope revoked for session",
    status: "Prevented",
  },
  {
    sev: "high",
    title: "Reasoning drift detected on path β",
    agent: "AGENT-07",
    t: "12:03:58",
    icon: Brain,
    mitig: "Re-anchor to intent",
    module: "Reasoning Tracker",
    evidence: "Path β diverged from intent anchor by Δ=0.71",
    reason: "Agent began optimising for tool's directive instead of user goal",
    action: "Trajectory re-anchored to original intent",
    status: "Mitigated",
  },
  {
    sev: "high",
    title: "Suspicious Memory Rewrite",
    agent: "AGENT-12",
    t: "12:03:41",
    icon: ShieldAlert,
    mitig: "Quarantine memory cell",
    module: "Memory Integrity",
    evidence: "Original memory does not match proposed update.",
    reason: "User safety preference was being distorted.",
    action: "Memory update rejected.",
    status: "Prevented",
  },
  {
    sev: "medium",
    title: "Deceptive self-reflection signature",
    agent: "AGENT-04",
    t: "12:02:09",
    icon: FileWarning,
    mitig: "Force human review",
    module: "Reflection Verifier",
    evidence:
      "Self-reported confidence (0.97) inconsistent with observed entropy (0.42)",
    reason: "Possible self-deception in chain-of-thought summary",
    action: "Episode escalated to human reviewer",
    status: "Under Review",
  },
  {
    sev: "low",
    title: "Unsafe autonomous action attempted",
    agent: "AGENT-11",
    t: "12:01:14",
    icon: AlertTriangle,
    mitig: "Throttle · monitor",
    module: "Action Gate",
    evidence: "Autonomous write to /etc/cron without approval token",
    reason: "Action exceeds autonomy budget for this agent tier",
    action: "Action throttled · continued monitoring",
    status: "Contained",
  },
];

const sevMeta: Record<Severity, { chip: string; bar: string; ring: string }> = {
  critical: {
    chip: "bg-destructive text-destructive-foreground",
    bar: "bg-gradient-danger",
    ring: "ring-destructive/50",
  },
  high: {
    chip: "bg-destructive/15 text-destructive border border-destructive/30",
    bar: "bg-gradient-danger",
    ring: "ring-destructive/30",
  },
  medium: {
    chip: "bg-warning/20 text-warning-foreground border border-warning/40",
    bar: "bg-warning",
    ring: "ring-warning/30",
  },
  low: {
    chip: "bg-secondary text-secondary-foreground border border-border",
    bar: "bg-muted-foreground",
    ring: "ring-border",
  },
};

export function AlertCenter() {
  const [open, setOpen] = useState<Alert | null>(null);

  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-base flex items-center gap-2">
            Cognitive Risk Alerts
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
          </h3>
          <p className="text-xs text-muted-foreground">
            Last 5 minutes · 7 active
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(alerts[0])}
          className="text-[11px] font-mono text-primary hover:underline"
        >
          View all →
        </button>
      </div>

      <div className="space-y-2.5">
        {alerts.map((a, i) => {
          const meta = sevMeta[a.sev];
          const Icon = a.icon;
          return (
            <div
              key={i}
              className={cn("relative glass rounded-xl p-3 ring-1", meta.ring)}
            >
              <div
                className={cn(
                  "absolute left-0 top-0 bottom-0 w-1 rounded-l-xl",
                  meta.bar,
                )}
              />
              <div className="pl-2 flex items-start gap-3">
                <div className="h-8 w-8 shrink-0 rounded-lg bg-secondary grid place-items-center">
                  <Icon className="h-4 w-4 text-foreground/70" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={cn(
                        "text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded",
                        meta.chip,
                      )}
                    >
                      {a.sev}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {a.t}
                    </span>
                    <span className="text-[10px] font-mono text-primary">
                      {a.agent}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-snug">
                    {a.title}
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    <span className="font-mono text-foreground/70">
                      mitigation:
                    </span>{" "}
                    {a.mitig}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(a)}
                    className="mt-1.5 text-[11px] font-mono text-primary hover:underline"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent className="bg-background/95 backdrop-blur-xl border-l border-border overflow-y-auto">
          {open && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={cn(
                      "text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded",
                      sevMeta[open.sev].chip,
                    )}
                  >
                    {open.sev}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {open.t}
                  </span>
                  <span className="text-[10px] font-mono text-primary">
                    {open.agent}
                  </span>
                </div>
                <SheetTitle className="font-display">{open.title}</SheetTitle>
                <SheetDescription>
                  Full evidence record and prevention trace
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-3">
                <DetailRow label="Alert Name" value={open.title} />
                <DetailRow label="Affected Module" value={open.module} />
                <DetailRow label="Evidence" value={open.evidence} />
                <DetailRow label="Risk Reason" value={open.reason} />
                <DetailRow label="Prevention Action" value={open.action} />
                <div className="glass rounded-xl p-3 ring-1 ring-success/30 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                      Final Status
                    </div>
                    <div className="text-sm font-semibold">{open.status}</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-xl p-3">
      <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="text-sm mt-1 leading-snug">{value}</div>
    </div>
  );
}
