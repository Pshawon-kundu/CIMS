import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import TestingLab from "@/components/cims/TestingLab";
import { Sidebar } from "@/components/cims/Sidebar";
import { TopBar } from "@/components/cims/TopBar";

function TestingLabRoute() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const navigate = (id: string) => {
    if (id === "testing-lab") return;
    const anchor = id ? `/#${id}` : "/";
    window.location.href = anchor;
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none fixed -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gradient-primary opacity-10 blur-3xl" />
      <div className="pointer-events-none fixed -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-aurora opacity-40 blur-3xl" />

      <div className="relative flex min-h-screen">
        <Sidebar active="testing-lab" onChange={navigate} />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar time={time} />
          <main className="flex-1 px-6 lg:px-8 py-6">
            <TestingLab />
          </main>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/testing-lab")({
  head: () => ({
    meta: [
      { title: "CIMS Testing Lab" },
      {
        name: "description",
        content:
          "Interact with the CIMS Testing Lab to validate reasoning drift, memory manipulation, unsafe tool usage, and deceptive reflection risks.",
      },
    ],
  }),
  component: TestingLabRoute,
});
