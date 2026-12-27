"use client";

import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "./content";
import { usePrefersReducedMotion } from "./useEnvironment";

export function HowItWorks() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            {HOW_IT_WORKS.eyebrow}
          </p>
          <h2
            id="how-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink"
          >
            {HOW_IT_WORKS.title}
          </h2>
        </div>

        <ol className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: "easeOut",
              }}
              className="glass-card relative flex flex-col justify-between p-6"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-sm font-medium text-accent">
                    {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-primary/80 shadow-[0_0_10px_var(--primary)]"
                  />
                </div>
                <h3 className="text-xl font-medium tracking-[-0.015em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
              <p className="mt-6 border-t border-border-subtle pt-4 font-mono text-[11px] text-muted/90">
                {step.tag}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
