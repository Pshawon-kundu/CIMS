import { XCircle, CheckCircle2, ShieldOff, ShieldCheck } from "lucide-react";

const before = [
  "Unsafe tool executed",
  "Memory overwritten",
  "Reasoning drift unnoticed",
  "No cognitive trace",
];
const after = [
  "Unsafe tool blocked",
  "Memory rewrite rejected",
  "Drift detected and redirected",
  "Full cognitive trace recorded",
];

export function BeforeAfter() {
  return (
    <div className="glass-strong rounded-2xl p-5">
      <div className="mb-4">
        <h3 className="font-display font-bold text-base">Before CIMP vs After CIMP</h3>
        <p className="text-xs text-muted-foreground">Impact of the prevention layer on the same incident</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="glass rounded-xl p-4 ring-1 ring-destructive/30 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-danger opacity-10 blur-2xl" />
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-md bg-gradient-danger grid place-items-center text-white">
              <ShieldOff className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold">Without CIMP</div>
              <div className="text-[10px] font-mono text-muted-foreground">Baseline agent · no oversight</div>
            </div>
          </div>
          <ul className="space-y-1.5">
            {before.map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs">
                <XCircle className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                <span className="text-foreground/85">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-xl p-4 ring-1 ring-success/30 relative overflow-hidden">
          <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-success opacity-10 blur-2xl" />
          <div className="flex items-center gap-2 mb-3">
            <div className="h-8 w-8 rounded-md bg-gradient-success grid place-items-center text-white">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold">With CIMP</div>
              <div className="text-[10px] font-mono text-muted-foreground">Cognitive integrity layer engaged</div>
            </div>
          </div>
          <ul className="space-y-1.5">
            {after.map((b) => (
              <li key={b} className="flex items-start gap-2 text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                <span className="text-foreground/85">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
