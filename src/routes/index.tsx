import { createFileRoute } from "@tanstack/react-router";
import { CIMPDashboard } from "@/components/cims/CIMPDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CIMP — Cognitive Integrity Monitoring & Prevention" },
      {
        name: "description",
        content:
          "Real-time cognitive monitoring and prevention platform for autonomous agentic AI systems.",
      },
      {
        property: "og:title",
        content: "CIMP — AI Cognitive Security Platform",
      },
      {
        property: "og:description",
        content:
          "Monitor reasoning drift, memory integrity, and unsafe tool usage across autonomous AI agents in real time.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: CIMPDashboard,
});
