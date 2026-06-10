import { Bell, Search, ShieldCheck, ChevronDown } from "lucide-react";

export function TopBar({ time }: { time: Date }) {
  const t = time.toLocaleTimeString("en-US", { hour12: false });
  const d = time.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return (
    <header className="sticky top-0 z-30 glass-strong border-b border-border/60">
      <div className="flex items-center gap-4 px-6 lg:px-8 py-3">
        <div className="hidden md:flex flex-col">
          <h1 className="font-display font-bold text-base leading-tight tracking-tight">
            Cognitive Integrity Monitoring & Prevention
          </h1>
          <p className="text-[11px] text-muted-foreground font-mono tracking-wider">
            AGENT-NEXUS-07 · OBSERVATORY v2.4.1
          </p>
        </div>

        <div className="flex-1" />

        {/* Agent status */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-success/30">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
          </span>
          <ShieldCheck className="h-3.5 w-3.5 text-success" />
          <span className="text-xs font-semibold">Agent Status:</span>
          <span className="text-xs font-mono text-success-foreground">
            SAFE
          </span>
        </div>

        {/* Search */}
        <div className="hidden xl:flex items-center gap-2 glass rounded-lg px-3 py-1.5 w-64">
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <input
            placeholder="Search agents, alerts, logs…"
            className="bg-transparent text-xs outline-none flex-1 placeholder:text-muted-foreground"
          />
          <kbd className="text-[10px] font-mono text-muted-foreground border border-border rounded px-1">
            ⌘K
          </kbd>
        </div>

        {/* Clock */}
        <div className="hidden md:flex flex-col items-end leading-tight">
          <span className="text-sm font-mono font-semibold text-gradient">
            {t}
          </span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
            {d} UTC
          </span>
        </div>

        {/* Notifications */}
        <button
          type="button"
          className="relative h-9 w-9 grid place-items-center rounded-lg glass hover:bg-secondary transition-colors"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-gradient-danger text-[9px] font-bold text-white grid place-items-center">
            7
          </span>
        </button>

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full glass hover:bg-secondary transition-colors"
        >
          <div className="h-7 w-7 rounded-full bg-gradient-primary grid place-items-center text-[11px] font-bold text-primary-foreground">
            DR
          </div>
          <div className="hidden md:flex flex-col items-start leading-tight">
            <span className="text-xs font-semibold">Dr. Reyes</span>
            <span className="text-[10px] text-muted-foreground">
              Safety Admin
            </span>
          </div>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}
