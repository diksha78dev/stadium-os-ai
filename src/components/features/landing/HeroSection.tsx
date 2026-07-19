"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/design-system/motion";
import { StadiumHeroIllustration } from "./StadiumHeroIllustration";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-6 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.div
            variants={fadeInUp}
            className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
          >
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Built for FIFA World Cup 2026
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            The operating system for{" "}
            <span className="text-primary">world-class stadiums</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground lg:mx-0"
          >
            StadiumOS AI turns live venue conditions into structured, AI-generated
            operational intelligence — for fans finding their way, staff managing
            crowds, and organizers making the call.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button size="lg" asChild>
              <Link href="/dashboard">
                Open the Dashboard
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/about">See how it works</Link>
            </Button>
          </motion.div>

          <motion.p variants={fadeInUp} className="mt-4 text-xs text-muted-foreground">
            Demo environment — venue data is simulated for evaluation purposes.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto aspect-[4/3] w-full max-w-lg"
        >
          <StadiumHeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
