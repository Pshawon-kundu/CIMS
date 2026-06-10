import {
  LayoutDashboard,
  Brain,
  Database,
  GitBranch,
  Wrench,
  Eye,
  ShieldCheck,
  AlertTriangle,
  FileBarChart,
  FlaskConical,
  Settings,
} from "lucide-react";

function CIMPLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="cimp-logo-g"
          x1="0"
          y1="0"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      {/* Shield outline */}
      <path
        d="M20 4 L33 9 V20 C33 27.5 27.5 33.5 20 36 C12.5 33.5 7 27.5 7 20 V9 Z"
        stroke="url(#cimp-logo-g)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Brain hemispheres */}
      <path
        d="M20 13 C17 13 15 15 15 17.5 C13.5 18 13 19 13 20.5 C13 22 14 23 15.5 23 C15.5 24.5 17 25.5 18.5 25.5 L20 25.5"
        stroke="url(#cimp-logo-g)"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M20 13 C23 13 25 15 25 17.5 C26.5 18 27 19 27 20.5 C27 22 26 23 24.5 23 C24.5 24.5 23 25.5 21.5 25.5 L20 25.5"
        stroke="url(#cimp-logo-g)"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <line
        x1="20"
        y1="13"
        x2="20"
        y2="25.5"
        stroke="url(#cimp-logo-g)"
        strokeWidth="1.2"
        strokeDasharray="1.5 1.5"
      />
      {/* Neural nodes */}
      <circle cx="15" cy="17.5" r="1.1" fill="#ffffff" />
      <circle cx="25" cy="17.5" r="1.1" fill="#ffffff" />
      <circle cx="20" cy="20" r="1.4" fill="#ffffff" />
      {/* Scanning line */}
      <line
        x1="10"
        y1="29"
        x2="30"
        y2="29"
        stroke="url(#cimp-logo-g)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
import { cn } from "@/lib/utils";

const items = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
  {
    id: "cognitive",
    label: "Cognitive Monitoring",
    icon: Brain,
    badge: "LIVE",
  },
  { id: "memory", label: "Memory Integrity", icon: Database, badge: null },
  {
    id: "reasoning",
    label: "Reasoning Analysis",
    icon: GitBranch,
    badge: null,
  },
  { id: "tools", label: "Tool Usage", icon: Wrench, badge: "3" },
  { id: "reflection", label: "Reflection Analysis", icon: Eye, badge: null },
  {
    id: "prevention",
    label: "Prevention Engine",
    icon: ShieldCheck,
    badge: null,
  },
  { id: "alerts", label: "Risk Alerts", icon: AlertTriangle, badge: "7" },
  { id: "reports", label: "Reports", icon: FileBarChart, badge: null },
  {
    id: "testing-lab",
    label: "CIMS Testing Lab",
    icon: FlaskConical,
    badge: null,
  },
  { id: "settings", label: "Settings", icon: Settings, badge: null },
];

export function Sidebar({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col glass-strong border-r border-border/60 sticky top-0 h-screen">
      <div className="px-5 py-5 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-xl bg-gradient-primary grid place-items-center glow-primary">
            <CIMPLogo className="h-6 w-6" />
            <span className="absolute -inset-0.5 rounded-xl ring-2 ring-primary/30 animate-pulse-glow" />
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-tight">
              CIMP
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
              Cognitive Integrity
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {items.map((it) => {
          const isActive = active === it.id;
          const Icon = it.icon;
          return (
            <button
              type="button"
              key={it.id}
              onClick={() => onChange(it.id)}
              className={cn(
                "w-full group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                isActive
                  ? "bg-gradient-primary text-primary-foreground shadow-md glow-primary"
                  : "text-foreground/70 hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive
                    ? "text-primary-foreground"
                    : "text-foreground/60 group-hover:text-primary",
                )}
              />
              <span className="flex-1 text-left font-medium">{it.label}</span>
              {it.badge && (
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-md font-mono font-semibold",
                    isActive
                      ? "bg-white/20 text-white"
                      : it.badge === "LIVE"
                        ? "bg-success/15 text-success-foreground border border-success/30"
                        : "bg-destructive/15 text-destructive border border-destructive/30",
                  )}
                >
                  {it.badge === "LIVE" && (
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-success mr-1 animate-pulse" />
                  )}
                  {it.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/60">
        <div className="glass rounded-xl p-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-aurora opacity-50" />
          <div className="relative">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono">
              System Load
            </div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-xl font-display font-bold text-gradient">
                42%
              </span>
              <span className="text-[10px] text-muted-foreground">
                / nominal
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-border overflow-hidden">
              <div className="h-full w-[42%] bg-gradient-primary rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
