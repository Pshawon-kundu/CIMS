import { useEffect, useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { StatusCards } from "./StatusCards";
import { ReasoningGraph } from "./ReasoningGraph";
import { MemoryPanel } from "./MemoryPanel";
import { ToolUsage } from "./ToolUsage";
import { PreventionEngine } from "./PreventionEngine";
import { AlertCenter } from "./AlertCenter";
import { ActivityTimeline } from "./ActivityTimeline";
import { Analytics } from "./Analytics";
import { BrainHologram } from "./BrainHologram";
import { FooterStats } from "./FooterStats";
import { IncidentPanel } from "./IncidentPanel";
import { CognitiveTrace } from "./CognitiveTrace";
import { MemoryComparison } from "./MemoryComparison";
import { BeforeAfter } from "./BeforeAfter";
import { CISExplanation } from "./CISExplanation";
import { HumanInTheLoop } from "./HumanInTheLoop";
import { ResearchContributions } from "./ResearchContributions";
import TestingLab from "./TestingLab";

export function CIMPDashboard() {
  const [time, setTime] = useState(new Date());
  const [activeSection, setActiveSection] = useState("dashboard");

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const scrollToSection = (id: string) => {
    if (id === "testing-lab") {
      window.location.href = "/testing-lab";
      return;
    }

    setActiveSection(id);
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none fixed -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gradient-primary opacity-10 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-aurora opacity-40 blur-3xl" />

      <div className="relative flex min-h-screen">
        <Sidebar active={activeSection} onChange={scrollToSection} />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar time={time} />
          <main className="flex-1 px-6 lg:px-8 py-6">
            <div className="w-full max-w-[1280px] mx-auto space-y-6">
              {/* Incident scenario */}
              <section id="dashboard">
                <IncidentPanel />
              </section>

              {/* Hero row */}
              <section className="grid grid-cols-12 gap-6">
                <div className="col-span-12 xl:col-span-8">
                  <StatusCards />
                </div>
                <div className="col-span-12 xl:col-span-4">
                  <BrainHologram />
                </div>
              </section>

              {/* Reasoning + Alerts */}
              <section className="grid grid-cols-12 gap-6">
                <div className="col-span-12 xl:col-span-8" id="reasoning">
                  <ReasoningGraph />
                </div>
                <div className="col-span-12 xl:col-span-4" id="alerts">
                  <AlertCenter />
                </div>
              </section>

              {/* Cognitive Trace */}
              <section id="cognitive">
                <CognitiveTrace />
              </section>

              {/* Memory rewrite comparison */}
              <section id="memory">
                <MemoryComparison />
              </section>

              {/* Memory + Tools */}
              <section className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-6">
                  <MemoryPanel />
                </div>
                <div className="col-span-12 lg:col-span-6" id="tools">
                  <ToolUsage />
                </div>
              </section>

              {/* Prevention */}
              <section id="prevention">
                <PreventionEngine />
              </section>

              {/* Human-in-the-loop */}
              <section>
                <HumanInTheLoop />
              </section>

              {/* Before/After + CIS explanation */}
              <section className="grid grid-cols-12 gap-6">
                <div className="col-span-12 xl:col-span-7">
                  <BeforeAfter />
                </div>
                <div className="col-span-12 xl:col-span-5">
                  <CISExplanation />
                </div>
              </section>

              {/* Analytics + timeline */}
              <section className="grid grid-cols-12 gap-6">
                <div className="col-span-12 lg:col-span-7" id="reports">
                  <Analytics />
                </div>
                <div className="col-span-12 lg:col-span-5" id="reflection">
                  <ActivityTimeline />
                </div>
              </section>

              {/* Research */}
              <section>
                <ResearchContributions />
              </section>

              {/* CIMS Testing Lab */}
              <section id="testing-lab">
                <TestingLab />
              </section>

              <section id="settings" className="glass rounded-2xl p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display font-bold text-base">
                      System Settings
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Manage dashboard preferences and agent telemetry controls.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert("Settings coming soon.")}
                    className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Open Settings
                  </button>
                </div>
              </section>

              <FooterStats />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
