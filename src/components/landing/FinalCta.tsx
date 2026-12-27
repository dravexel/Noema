"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FINAL_CTA, SITE } from "./content";
import StarBorder from "@/components/reactbits/StarBorder";
import Magnet from "@/components/reactbits/Magnet";
import { useIsTouchDevice, usePrefersReducedMotion } from "./useEnvironment";

export function FinalCta() {
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  return (
    <section
      aria-labelledby="cta-heading"
      className="relative px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="glass-card relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 70% at 50% 0%, rgba(124,92,255,0.24), transparent 65%), radial-gradient(ellipse 45% 50% at 80% 100%, rgba(34,211,238,0.12), transparent 65%)",
            }}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {FINAL_CTA.eyebrow}
            </p>
            <h2
              id="cta-heading"
              className="font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[1.06] tracking-[-0.025em] text-ink"
            >
              {FINAL_CTA.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {FINAL_CTA.subtitle}
            </p>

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
                  {FINAL_CTA.primaryCta}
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
                  className="inline-flex h-12 items-center justify-center rounded-full border border-border-subtle bg-surface/70 px-7 text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  {FINAL_CTA.secondaryCta}
                </Link>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
