"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FolderLock,
  GitBranch,
  MessageSquareQuote,
  Sparkles,
} from "lucide-react";
import { FEATURES, type FeatureItem } from "./content";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import { usePrefersReducedMotion } from "./useEnvironment";

function FeatureVisual({
  id,
  reducedMotion,
}: {
  id: FeatureItem["id"];
  reducedMotion: boolean;
}) {
  switch (id) {
    case "cited-answers":
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 flex-col justify-center gap-2.5 overflow-hidden rounded-xl border border-border-subtle bg-bg/65 p-4"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-28 rounded-full bg-white/15" />
            <motion.span
              animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.6, repeat: Infinity }}
              className="rounded border border-primary/40 bg-primary/20 px-1.5 py-0.5 font-mono text-[10px] text-[#CFC4FF]"
            >
              [1]
            </motion.span>
            <span className="h-2 w-16 rounded-full bg-white/10" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-40 rounded-full bg-white/12" />
            <motion.span
              animate={reducedMotion ? undefined : { opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.6, delay: 0.5, repeat: Infinity }}
              className="rounded border border-accent/40 bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent"
            >
              [2]
            </motion.span>
          </div>
          <div className="mt-1 flex flex-wrap gap-2">
            <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
              Q3-roadmap.pdf
            </span>
            <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted">
              design-notes (Notion)
            </span>
          </div>
        </div>
      );

    case "auto-wiki":
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-bg/65 p-4"
        >
          <div className="w-full space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface/90 px-3 py-1.5">
              <span className="text-[11px] font-medium text-ink">Pricing</span>
              <span className="font-mono text-[10px] text-accent">12 refs</span>
            </div>
            <motion.div
              animate={reducedMotion ? undefined : { x: [0, 3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="ml-3 flex items-center justify-between rounded-lg border border-primary/25 bg-primary/10 px-3 py-1.5"
            >
              <span className="text-[11px] text-ink/90">Enterprise Tiers</span>
              <GitBranch className="h-3 w-3 text-primary" />
            </motion.div>
            <div className="ml-6 flex items-center justify-between rounded-lg border border-border-subtle bg-surface/70 px-3 py-1.5">
              <span className="text-[11px] text-muted">Annual Billing</span>
              <span className="h-1.5 w-1.5 rounded-full bg-warm" />
            </div>
          </div>
        </div>
      );

    case "galaxy-3d": {
      const dots = [
        { cx: 36, cy: 52, r: 4, fill: "#7C5CFF" },
        { cx: 88, cy: 30, r: 5, fill: "#22D3EE" },
        { cx: 146, cy: 56, r: 4.5, fill: "#EDEEF3" },
        { cx: 112, cy: 86, r: 3.5, fill: "#7C5CFF" },
        { cx: 196, cy: 34, r: 4, fill: "#FFB86B" },
        { cx: 212, cy: 82, r: 3.5, fill: "#22D3EE" },
      ];
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-bg/65"
        >
          <svg
            viewBox="0 0 248 112"
            className="h-full w-full"
            fill="none"
          >
            <line x1="36" y1="52" x2="88" y2="30" stroke="rgba(124,92,255,0.45)" strokeWidth="1" />
            <line x1="88" y1="30" x2="146" y2="56" stroke="rgba(34,211,238,0.45)" strokeWidth="1" />
            <line x1="36" y1="52" x2="112" y2="86" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <line x1="112" y1="86" x2="146" y2="56" stroke="rgba(124,92,255,0.35)" strokeWidth="1" />
            <line x1="146" y1="56" x2="196" y2="34" stroke="rgba(255,184,107,0.35)" strokeWidth="1" />
            <line x1="146" y1="56" x2="212" y2="82" stroke="rgba(34,211,238,0.3)" strokeWidth="1" />
            {dots.map((d, idx) => (
              <motion.circle
                key={idx}
                cx={d.cx}
                cy={d.cy}
                r={d.r}
                fill={d.fill}
                animate={
                  reducedMotion
                    ? undefined
                    : { opacity: [0.55, 1, 0.55], scale: [1, 1.2, 1] }
                }
                transition={{
                  duration: 3 + idx * 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </svg>
        </div>
      );
    }

    case "grounded-chat":
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 flex-col justify-center gap-3 overflow-hidden rounded-xl border border-border-subtle bg-bg/65 p-4"
        >
          <div className="ml-auto flex max-w-[75%] items-center gap-2 rounded-xl rounded-tr-sm border border-primary/30 bg-primary/15 px-3 py-1.5 text-[11px] text-ink/90">
            <MessageSquareQuote className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">Summarize the launch notes</span>
          </div>
          <div className="flex items-start gap-2 rounded-xl rounded-tl-sm border border-border-subtle bg-surface/90 px-3 py-2 text-[11px] text-muted">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
            <div className="flex flex-1 flex-col gap-1.5">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-3/4 rounded-full bg-ink/35" />
                <span
                  className={`inline-block h-3 w-[2px] bg-accent ${
                    reducedMotion ? "" : "animate-cursor-blink"
                  }`}
                />
              </div>
              <span className="h-1.5 w-1/2 rounded-full bg-white/15" />
            </div>
          </div>
        </div>
      );

    case "predictive-reading":
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 flex-col justify-center gap-2 overflow-hidden rounded-xl border border-border-subtle bg-bg/65 p-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
            Suggested next
          </span>
          <motion.div
            whileHover={reducedMotion ? undefined : { x: 4 }}
            className="flex items-center justify-between rounded-xl border border-accent/30 bg-accent/10 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <Compass className="h-4 w-4 text-accent" />
              <span className="text-xs font-medium text-ink">
                Q3 Launch Checklist
              </span>
            </div>
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </motion.div>
        </div>
      );

    case "local-ingest":
      return (
        <div
          aria-hidden="true"
          className="relative mb-6 flex h-32 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-border-subtle bg-bg/65 p-4"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/15">
            <FolderLock className="h-5 w-5 text-primary" />
          </div>
          <div className="h-1.5 w-36 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={reducedMotion ? { width: "72%" } : { width: ["22%", "92%", "22%"] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <span className="font-mono text-[10px] text-muted">
            Parsed locally in browser
          </span>
        </div>
      );
  }
}

export function FeatureBento() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {FEATURES.eyebrow}
          </p>
          <h2
            id="features-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink"
          >
            {FEATURES.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {FEATURES.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.items.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: reducedMotion ? 0 : index * 0.05,
                ease: "easeOut",
              }}
              className={
                feature.span === "wide" ? "lg:col-span-2" : "lg:col-span-1"
              }
            >
              <SpotlightCard
                spotlightColor="#7C5CFF"
                intensity={0.22}
                spotlightSize={280}
                borderGlow={0.55}
                className="h-full rounded-[16px] border border-border-subtle bg-surface/85 p-6 backdrop-blur-md"
              >
                <FeatureVisual id={feature.id} reducedMotion={reducedMotion} />
                <h3 className="text-lg font-medium tracking-[-0.015em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
