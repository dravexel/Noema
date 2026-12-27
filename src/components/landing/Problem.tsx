"use client";

import { PROBLEM } from "./content";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { usePrefersReducedMotion } from "./useEnvironment";

export function Problem() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="problem-heading"
      className="relative px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[920px] text-center">
        <h2
          id="problem-heading"
          className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted"
        >
          {PROBLEM.eyebrow}
        </h2>

        {reducedMotion ? (
          <p className="font-serif text-[clamp(1.85rem,4.2vw,3.3rem)] leading-[1.2] tracking-[-0.02em] text-ink">
            {PROBLEM.statement}
          </p>
        ) : (
          <ScrollReveal
            baseOpacity={0.22}
            enableBlur
            blurStrength={5}
            baseRotation={0}
            baseOffset={18}
            splitBy="words"
            effect="rise"
            mode="scrub"
            textClassName="font-serif text-[clamp(1.85rem,4.2vw,3.3rem)] leading-[1.2] tracking-[-0.02em] text-ink font-normal"
          >
            {PROBLEM.statement}
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
