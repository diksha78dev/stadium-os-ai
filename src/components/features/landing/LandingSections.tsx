"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Users,
  MapPinned,
  Bus,
  Leaf,
  Accessibility,
  Siren,
  LayoutDashboard,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { fadeInUp, staggerContainer } from "@/lib/design-system/motion";

const features = [
  {
    icon: LayoutDashboard,
    title: "Mission Control Dashboard",
    description:
      "A single command center view of crowd, transport, sustainability, and alerts — synthesized into an AI-generated operational brief.",
  },
  {
    icon: Sparkles,
    title: "Seven AI Modules",
    description:
      "Route optimization, incident analysis, volunteer planning, sustainability advice — each returns structured, reasoned recommendations, not chat replies.",
  },
  {
    icon: Users,
    title: "Crowd Intelligence",
    description:
      "Live density and flow tracking per zone, with AI-generated congestion predictions and mitigation guidance.",
  },
  {
    icon: MapPinned,
    title: "Smart Navigation",
    description:
      "Interactive venue map with gates, medical points, food, and accessible routes — AI explains and optimizes the path.",
  },
  {
    icon: Bus,
    title: "Transportation Advisor",
    description:
      "Metro, bus, rideshare, walking, and parking status, with AI recommending the fastest mode given live conditions.",
  },
  {
    icon: Leaf,
    title: "Sustainability Center",
    description:
      "Energy, water, carbon, and waste metrics with AI-generated reduction recommendations for operators.",
  },
  {
    icon: Accessibility,
    title: "Accessibility, systemically",
    description:
      "High contrast, text scaling, and reduced motion apply app-wide — not bolted onto one settings page.",
  },
  {
    icon: Siren,
    title: "Emergency Center",
    description:
      "AI-assisted evacuation guidance, medical routing, and volunteer deployment — always framed as decision support.",
  },
];

export function FeatureShowcaseSection() {
  return (
    <section className="border-t border-border bg-secondary/30 py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Every persona, one intelligence layer
          </h2>
          <p className="mt-3 text-muted-foreground">
            Eight capabilities built on the same typed data model — fans, staff,
            volunteers, and organizers each get the view that matters to them.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={fadeInUp}>
              <Card className="h-full p-5 transition-shadow hover:shadow-md">
                <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="size-4.5" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const workflowSteps = [
  {
    step: "01",
    title: "Live signals ingested",
    description:
      "Crowd density, transport status, weather, and facility data flow into the shared domain model every few seconds.",
  },
  {
    step: "02",
    title: "AI reasons over structured context",
    description:
      "Each module (Incident Analyzer, Route Optimizer, etc.) prompts Gemini with sanitized, schema-bound context — never raw free text.",
  },
  {
    step: "03",
    title: "Structured output, validated",
    description:
      "Responses are parsed against a Zod schema: confidence, reasoning, risk level, and actions. Malformed output is rejected, not shown.",
  },
  {
    step: "04",
    title: "Rendered as decision support",
    description:
      "Every insight surfaces through AIInsightCard with a visible confidence level and timestamp — never presented as unquestionable truth.",
  },
];

export function AIWorkflowSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            How the AI actually works
          </h2>
          <p className="mt-3 text-muted-foreground">
            Not a chatbot wrapper. A structured reasoning pipeline behind every
            recommendation on the platform.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-4"
        >
          {workflowSteps.map((item, i) => (
            <motion.div key={item.step} variants={fadeInUp} className="relative">
              <Card className="h-full p-5">
                <span className="font-mono text-xs font-semibold text-primary">
                  {item.step}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </Card>
              {i < workflowSteps.length - 1 && (
                <ArrowRight
                  className="absolute -right-4 top-1/2 hidden size-4 -translate-y-1/2 text-muted-foreground lg:block"
                  aria-hidden="true"
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const stats = [
  { value: "8", label: "Persona-scoped modules" },
  { value: "7", label: "Structured AI capabilities" },
  { value: "WCAG AA", label: "Accessibility target" },
  { value: "100%", label: "Server-side AI keys" },
];

export function StatsSection() {
  return (
    <section className="border-y border-border bg-secondary/30 py-14">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 lg:grid-cols-4 lg:px-6">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const commitments = [
  "Keyboard navigable end-to-end, with a persistent skip-to-content link",
  "High contrast mode and adjustable text scale, applied app-wide",
  "Reduced motion respected both via OS preference and an in-app toggle",
  "Semantic landmarks and ARIA labeling on every interactive region",
];

export function AccessibilitySustainabilitySection() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 lg:grid-cols-2 lg:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Accessibility className="size-5" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-semibold tracking-tight">
            Accessibility as infrastructure
          </h3>
          <p className="mt-2 text-muted-foreground">
            Built to WCAG AA from the layout up, not as a checklist added at the end.
          </p>
          <ul className="mt-5 space-y-2.5">
            {commitments.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success-600 dark:text-success-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Leaf className="size-5" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-semibold tracking-tight">
            Sustainability, measured
          </h3>
          <p className="mt-2 text-muted-foreground">
            Energy, water, carbon, and waste tracked per venue, with AI translating
            raw metrics into specific reduction actions for operations staff.
          </p>
          <Card className="mt-5 p-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Waste diversion</p>
                <p className="mt-1 text-xl font-semibold">68%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Carbon offset</p>
                <p className="mt-1 text-xl font-semibold">42%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Solar generation</p>
                <p className="mt-1 text-xl font-semibold">1.2 MWh</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Water reclaimed</p>
                <p className="mt-1 text-xl font-semibold">31%</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Illustrative demo figures — see the live Sustainability Center for
              current simulated data.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
