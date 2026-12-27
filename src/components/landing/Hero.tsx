"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, FileText, Mail, NotebookText, Sparkles } from "lucide-react";
import { HERO, SITE } from "./content";
import SplitText from "@/components/reactbits/SplitText";
import ShinyText from "@/components/reactbits/ShinyText";
import StarBorder from "@/components/reactbits/StarBorder";
import Magnet from "@/components/reactbits/Magnet";
import { useIsTouchDevice, usePrefersReducedMotion } from "./useEnvironment";

const Galaxy = dynamic(() => import("@/components/reactbits/Galaxy"), {
  ssr: false,
  loading: () => null,
});

function CitationIcon({ index }: { index: number }) {
  if (index === 1) return <FileText className="h-3 w-3 text-accent" aria-hidden="true" />;
  if (index === 2) return <NotebookText className="h-3 w-3 text-primary" aria-hidden="true" />;
  return <Mail className="h-3 w-3 text-warm" aria-hidden="true" />;
}

export function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-5 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24"
    >
      {/* Static CSS cosmic gradient fallback */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 18%, rgba(124,92,255,0.22), transparent 62%), radial-gradient(ellipse 60% 45% at 78% 40%, rgba(34,211,238,0.11), transparent 60%), radial-gradient(ellipse 50% 40% at 22% 55%, rgba(124,92,255,0.1), transparent 60%), #05060A",
        }}
      />

      {/* Single WebGL Galaxy background (paused/omitted for reduced motion) */}
      {!reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-75"
        >
          <Galaxy
            mouseRepulsion={!isTouch}
            mouseInteraction={!isTouch}
            density={0.9}
            glowIntensity={0.28}
            saturation={0.35}
            hueShift={230}
            starColors={["#EDEEF3", "#7C5CFF", "#22D3EE"]}
            starSpeed={0.3}
            rotationSpeed={0.04}
            twinkleIntensity={0.35}
            transparent
            clickWarp={false}
          />
        </div>
      ) : null}

      {/* Bottom fade into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-bg via-bg/70 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center text-center">
        {/* Top pill */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/75 px-4 py-1.5 text-xs font-medium text-ink/90 backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
          />
          <span>{HERO.pill}</span>
        </div>

        {/* Single semantic H1 */}
        <h1
          id="hero-heading"
          className="max-w-4xl font-serif text-[clamp(2.75rem,7vw,5.4rem)] leading-[1.03] tracking-[-0.025em] text-ink"
        >
          {reducedMotion ? (
            <>
              {HERO.headlineBefore}
              <span className="italic text-primary">{HERO.headlineAccent}</span>
              {HERO.headlineAfter}
            </>
          ) : (
            <>
              <SplitText
                text="Your own"
                tag="span"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={45}
                duration={0.65}
                className="inline"
              />{" "}
              <span className="italic">
                <ShinyText
                  text={HERO.headlineAccent}
                  color="#B7A7FF"
                  shineColor="#22D3EE"
                  speed={4.5}
                  glow={0.35}
                  className="font-serif italic"
                />
              </span>
              <SplitText
                text={HERO.headlineAfter}
                tag="span"
                splitType="words"
                effect="rise"
                trigger="load"
                delay={45}
                duration={0.65}
                className="inline"
              />
            </>
          )}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {HERO.subtext}
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <StarBorder
            as={Link}
            href={SITE.demoHref}
            color="#7C5CFF"
            trailColor="#22D3EE"
            radius={999}
            duration={4.5}
            thickness={1.5}
            backgroundColor="#7C5CFF"
            textColor="#EDEEF3"
            className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-medium shadow-[0_0_32px_-8px_var(--primary-glow)] transition-transform hover:scale-[1.02]"
          >
            <span className="inline-flex items-center gap-2">
              {HERO.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </StarBorder>

          <Magnet
            disabled={reducedMotion || isTouch}
            padding={44}
            magnetStrength={3.5}
            maxOffset={10}
          >
            <Link
              href={SITE.signInHref}
              className="inline-flex h-12 items-center justify-center rounded-full border border-border-subtle bg-surface/65 px-7 text-sm font-medium text-ink backdrop-blur-md transition-colors hover:border-border-strong hover:bg-surface-elevated"
            >
              {HERO.secondaryCta}
            </Link>
          </Magnet>
        </div>

        {/* Floating real-JSX Ask screen mock */}
        <div
          className={`relative mt-14 w-full max-w-[820px] sm:mt-16 ${
            reducedMotion ? "" : "animate-hero-float"
          }`}
        >
          {/* Ambient glow behind mock */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] opacity-55 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at 30% 20%, rgba(124,92,255,0.32), transparent 55%), radial-gradient(ellipse at 75% 80%, rgba(34,211,238,0.18), transparent 55%)",
            }}
          />

          <div
            role="img"
            aria-label="Preview of the Noema Ask interface showing a question, a streamed answer with citations [1], [2], and [3], and linked source files."
            className="glass-card overflow-hidden p-0 text-left shadow-[0_32px_90px_-28px_rgba(0,0,0,0.85)]"
          >
            {/* Mock top chrome */}
            <div className="flex items-center justify-between border-b border-border-subtle bg-white/[0.02] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-2 text-xs font-medium text-ink/85">
                  {HERO.mock.windowTitle}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface/80 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {HERO.mock.status}
              </span>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              {/* User question bubble */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-primary/30 bg-primary/15 px-4 py-2.5 text-sm text-ink">
                  {HERO.mock.question}
                </div>
              </div>

              {/* Assistant grounded answer */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated">
                    <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-7 text-ink/90 sm:text-[15px]">
                    {HERO.mock.answerSegments.map((seg, i) => (
                      <span key={i}>
                        {seg.text}{" "}
                        {seg.citations.map((num) => (
                          <span
                            key={num}
                            className="mx-0.5 inline-flex h-[20px] items-center rounded border border-primary/35 bg-primary/15 px-1.5 align-middle font-mono text-[11px] font-medium text-[#C5B8FF]"
                          >
                            [{num}]
                          </span>
                        ))}
                      </span>
                    ))}
                    <span className="text-muted">
                      {HERO.mock.streamingTail}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-accent ${
                        reducedMotion ? "" : "animate-cursor-blink"
                      }`}
                    />
                  </p>
                </div>

                {/* Citation chips */}
                <div className="grid grid-cols-1 gap-2.5 pl-0 sm:grid-cols-3 sm:pl-10">
                  {HERO.mock.citations.map((c) => (
                    <div
                      key={c.index}
                      className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface/85 px-3 py-2.5 transition-colors hover:border-primary/40"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-medium text-accent">
                        [{c.index}]
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <CitationIcon index={c.index} />
                          <span className="truncate font-mono text-[11px] text-ink">
                            {c.label}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-muted">
                          {c.source}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Predictive next page suggestion */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-white/[0.02] px-4 py-2.5 sm:ml-10">
                  <span className="text-xs text-muted">
                    {HERO.mock.nextPageSuggestion.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                    {HERO.mock.nextPageSuggestion.title}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
