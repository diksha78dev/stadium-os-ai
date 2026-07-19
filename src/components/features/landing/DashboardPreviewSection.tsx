"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users, Bus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fadeInUp } from "@/lib/design-system/motion";

/** Static, styled mock of the real dashboard — communicates the product without live data. */
export function DashboardPreviewSection() {
  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            A command center, not a spreadsheet
          </h2>
          <p className="mt-3 text-muted-foreground">
            Every widget answers a specific operational question at a glance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <Card className="overflow-hidden p-2 shadow-xl">
            <div className="rounded-md bg-secondary/50 p-4 sm:p-6">
              <div className="mb-4 flex items-center gap-1.5">
                <div className="size-2.5 rounded-full bg-danger-500/60" />
                <div className="size-2.5 rounded-full bg-warning-500/60" />
                <div className="size-2.5 rounded-full bg-success-500/60" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <Card className="p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase text-muted-foreground">Crowd Density</p>
                    <Users className="size-3.5 text-muted-foreground" />
                  </div>
                  <p className="mt-1.5 text-lg font-semibold">64%</p>
                  <p className="text-[10px] text-success-600 dark:text-success-500">
                    <TrendingUp className="mr-0.5 inline size-2.5" /> Stable
                  </p>
                </Card>
                <Card className="p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase text-muted-foreground">Transit ETA</p>
                    <Bus className="size-3.5 text-muted-foreground" />
                  </div>
                  <p className="mt-1.5 text-lg font-semibold">4 min</p>
                  <p className="text-[10px] text-muted-foreground">Metro Gate</p>
                </Card>
                <Card className="p-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase text-muted-foreground">Active Alerts</p>
                  </div>
                  <p className="mt-1.5 text-lg font-semibold">2</p>
                  <p className="text-[10px] text-muted-foreground">1 moderate, 1 low</p>
                </Card>
              </div>
              <Card className="mt-3 border-l-2 border-l-primary p-3.5">
                <p className="text-[10px] font-medium uppercase text-muted-foreground">
                  AI Operational Brief · 92% confidence
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground">
                  North Concourse density trending toward moderate risk over the next
                  15 minutes — recommend opening auxiliary gate 3.
                </p>
              </Card>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="border-t border-border py-20">
      <div className="mx-auto max-w-3xl px-4 text-center lg:px-6">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            See it running end to end
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Explore the full Mission Control dashboard with live-simulated data
            across every module.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Open the Dashboard
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">Read the architecture</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
