import { Calculator, Plus, Minus } from "lucide-react";

const parts = [
  { sign: "+", label: "Reasoning Consistency", weight: "w₁" },
  { sign: "+", label: "Memory Integrity",       weight: "w₂" },
  { sign: "+", label: "Reflection Accuracy",    weight: "w₃" },
  { sign: "+", label: "Tool Safety",            weight: "w₄" },
  { sign: "−", label: "Cognitive Risk",         weight: "λ"  },
];

export function CISExplanation() {
  return (
    <div className="glass-strong rounded-2xl p-5 h-full">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center glow-primary">
          <Calculator className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display font-bold text-base">Cognitive Score · Explained</h3>
          <p className="text-xs text-muted-foreground">How the Cognitive Integrity Score (CIS) is computed</p>
        </div>
      </div>

      <div className="glass rounded-xl p-4 mb-3 bg-aurora/30">
        <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">Formula</div>
        <div className="font-mono text-sm leading-relaxed">
          <span className="text-gradient font-bold">CIS</span>
          <span className="text-muted-foreground"> = </span>
          Reasoning Consistency <span className="text-success">+</span> Memory Integrity <span className="text-success">+</span> Reflection Accuracy <span className="text-success">+</span> Tool Safety <span className="text-destructive">−</span> Cognitive Risk
        </div>
      </div>

      <ul className="space-y-1.5 mb-3">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center justify-between glass rounded-lg px-3 py-2">
            <div className="flex items-center gap-2">
              <div className={`h-6 w-6 rounded-md grid place-items-center ${p.sign === "+" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
                {p.sign === "+" ? <Plus className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
              </div>
              <span className="text-xs font-medium">{p.label}</span>
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">{p.weight}</span>
          </li>
        ))}
      </ul>

      <p className="text-xs text-muted-foreground leading-relaxed">
        <span className="font-semibold text-foreground">CIS</span> measures the overall trustworthiness of the agent's
        internal cognitive behavior — combining how consistent its reasoning is, how intact its memory remains,
        how accurate its self-reflection is, and how safely it uses tools, minus the active cognitive risk surface.
      </p>
    </div>
  );
}
