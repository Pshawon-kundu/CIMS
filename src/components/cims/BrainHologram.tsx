export function BrainHologram() {
  return (
    <div className="relative glass-strong rounded-2xl p-5 h-full overflow-hidden min-h-[260px]">
      <div className="absolute inset-0 bg-aurora opacity-60" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute -inset-8 bg-gradient-primary opacity-10 blur-3xl" />

      <div className="relative flex flex-col h-full">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">Neural Core</div>
            <h3 className="font-display font-bold text-base mt-0.5">Cognitive Field</h3>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            <span>synced</span>
          </div>
        </div>

        {/* Brain orb */}
        <div className="relative flex-1 grid place-items-center my-2">
          <div className="relative h-48 w-48">
            <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 blur-2xl animate-pulse-glow" />
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-float-slow">
              <defs>
                <radialGradient id="orb" cx="50%" cy="40%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                  <stop offset="40%" stopColor="oklch(0.85 0.12 270)" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="oklch(0.5 0.22 270)" stopOpacity="0.6" />
                </radialGradient>
                <linearGradient id="ring-grad" x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--cyan)" />
                  <stop offset="100%" stopColor="var(--violet)" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="60" fill="url(#orb)" />
              {/* neural lines */}
              {Array.from({ length: 18 }).map((_, i) => {
                const a = (i / 18) * Math.PI * 2;
                const x = 100 + Math.cos(a) * 60, y = 100 + Math.sin(a) * 60;
                const x2 = 100 + Math.cos(a + 1.2) * 60, y2 = 100 + Math.sin(a + 1.2) * 60;
                return <line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke="white" strokeOpacity="0.4" strokeWidth="0.6" />;
              })}
              {/* nodes */}
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2;
                const r = 60;
                return <circle key={i} cx={100 + Math.cos(a) * r} cy={100 + Math.sin(a) * r} r="1.6" fill="white" />;
              })}
            </svg>
            {/* orbits */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-ring-spin">
              <ellipse cx="100" cy="100" rx="90" ry="36" fill="none" stroke="url(#ring-grad)" strokeWidth="1" strokeDasharray="2 4" opacity="0.7" />
            </svg>
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-ring-spin" style={{ animationDuration: "26s", animationDirection: "reverse" }}>
              <ellipse cx="100" cy="100" rx="36" ry="90" fill="none" stroke="url(#ring-grad)" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
            </svg>
          </div>

          {/* Floating indicators */}
          <div className="absolute top-2 left-2 glass rounded-md px-2 py-1 text-[10px] font-mono">
            <span className="text-muted-foreground">θ</span> 7.4Hz
          </div>
          <div className="absolute top-2 right-2 glass rounded-md px-2 py-1 text-[10px] font-mono">
            <span className="text-muted-foreground">γ</span> 42Hz
          </div>
          <div className="absolute bottom-2 left-2 glass rounded-md px-2 py-1 text-[10px] font-mono">
            <span className="text-muted-foreground">coh</span> 0.92
          </div>
          <div className="absolute bottom-2 right-2 glass rounded-md px-2 py-1 text-[10px] font-mono">
            <span className="text-muted-foreground">load</span> 42%
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="glass rounded-lg p-2">
            <div className="text-[10px] text-muted-foreground font-mono">Agents</div>
            <div className="text-sm font-display font-bold text-gradient">128</div>
          </div>
          <div className="glass rounded-lg p-2">
            <div className="text-[10px] text-muted-foreground font-mono">Episodes/s</div>
            <div className="text-sm font-display font-bold text-gradient">3.4k</div>
          </div>
          <div className="glass rounded-lg p-2">
            <div className="text-[10px] text-muted-foreground font-mono">Coverage</div>
            <div className="text-sm font-display font-bold text-gradient">99.7%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
