import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, ShieldCheck, Accessibility, Database } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "How StadiumOS AI is built: structured AI modules, a shared domain model, and what's simulated versus real in this demo.",
};

const principles = [
  {
    icon: Sparkles,
    title: "AI as structured reasoning, not chat",
    description:
      "Every one of the 7 AI modules returns a validated JSON object — confidence, reasoning, and recommended actions — rendered through a single shared component. There is no free-form chat endpoint anywhere in this application.",
  },
  {
    icon: Database,
    title: "One domain model, everywhere",
    description:
      "Crowd, transport, facilities, incidents, volunteers, energy, and weather all extend the same RecordMeta shape in types/domain.ts. Every page and every AI prompt reads from the same typed service layer.",
  },
  {
    icon: ShieldCheck,
    title: "Security by default",
    description:
      "API keys are server-only and never reach the client bundle. Every AI route validates input, sanitizes free text against prompt injection, and is rate-limited.",
  },
  {
    icon: Accessibility,
    title: "Accessibility as infrastructure",
    description:
      "High contrast, reduced motion, and text scale are global preferences applied at the document root — not a checkbox on one settings page.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 lg:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          About StadiumOS AI
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          An operations intelligence platform built for FIFA World Cup 2026 stadiums —
          designed to serve fans, organizers, volunteers, and staff through structured,
          reasoned AI.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {principles.map((principle) => (
          <Card key={principle.title} className="p-5">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <principle.icon className="size-4.5" aria-hidden="true" />
            </div>
            <h2 className="text-sm font-semibold text-foreground">{principle.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {principle.description}
            </p>
          </Card>
        ))}
      </div>

      <Card className="mt-8 p-6">
        <h2 className="text-lg font-semibold text-foreground">A note on the data</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          All venue telemetry in this build — crowd density, transportation status,
          incidents, energy and waste metrics, and so on — is simulated. Every record is
          explicitly marked <code className="rounded bg-muted px-1 py-0.5 text-xs">source: &quot;simulated&quot;</code>.
          The service layer implements the same interface a production IoT or
          ticketing-backed system would, so connecting real data sources is a matter of
          replacing the implementations in one file, not restructuring the application.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          If a Gemini API key isn&apos;t configured in this environment, every AI module
          gracefully falls back to a deterministic sample recommendation rather than
          failing — the platform stays fully explorable either way.
        </p>
      </Card>

      <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Button asChild size="lg">
          <Link href="/dashboard">Open the Dashboard</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/ai-assistant">Explore the AI Assistant</Link>
        </Button>
      </div>
    </div>
  );
}
