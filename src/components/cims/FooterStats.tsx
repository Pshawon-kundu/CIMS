import { Activity, Users, Radar, FileCheck2, ShieldCheck } from "lucide-react";

const stats = [
  { label: "System Uptime",         value: "99.98%",  sub: "184d 04h",       icon: Activity },
  { label: "Active AI Agents",      value: "12",      sub: "research fleet", icon: Users },
  { label: "Monitoring Coverage",   value: "96.8%",   sub: "of all calls",   icon: Radar },
  { label: "Audit Logs Processed",  value: "142K",    sub: "last 24h",       icon: FileCheck2 },
  { label: "Prevention Success",    value: "94.6%",   sub: "rolling 30d",    icon: ShieldCheck },
];


export function FooterStats() {
  return (
    <footer className="glass-strong rounded-2xl p-4">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {stats.map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="flex items-center gap-3 px-3 py-2 rounded-xl glass">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center shrink-0">
                <Icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground truncate">{s.label}</div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-bold text-sm text-gradient">{s.value}</span>
                  <span className="text-[10px] text-muted-foreground">{s.sub}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
        <span>CIMP · Cognitive Integrity Monitoring & Prevention · v2.4.1</span>
        <span>© 2026 · Research Preview · IEEE/ACM Demo Build</span>
      </div>
    </footer>
  );
}
