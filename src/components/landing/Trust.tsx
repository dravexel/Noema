"use client";

import { Lock, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { TRUST, type TrustPoint } from "./content";
import CountUp from "@/components/reactbits/CountUp";
import { usePrefersReducedMotion } from "./useEnvironment";

function TrustIcon({ id }: { id: TrustPoint["id"] }) {
  switch (id) {
    case "private":
      return <Lock className="h-5 w-5 text-primary" aria-hidden="true" />;
    case "rls":
      return <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />;
    case "control":
      return <SlidersHorizontal className="h-5 w-5 text-warm" aria-hidden="true" />;
  }
}

export function Trust() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="trust-heading"
      className="relative border-y border-border-subtle bg-surface/35 px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">
            {TRUST.eyebrow}
          </p>
          <h2
            id="trust-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1.08] tracking-[-0.02em] text-ink"
          >
            {TRUST.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRUST.points.map((point) => (
            <div key={point.id} className="glass-card p-6">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated">
                <TrustIcon id={point.id} />
              </div>
              <h3 className="text-lg font-medium tracking-[-0.015em] text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TRUST.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center rounded-2xl border border-border-subtle bg-bg/60 px-6 py-8 text-center"
            >
              <div className="font-serif text-5xl tracking-[-0.03em] text-ink sm:text-6xl">
                {reducedMotion ? (
                  <span>
                    {stat.value}
                    {stat.suffix ?? ""}
                  </span>
                ) : (
                  <CountUp
                    to={stat.value}
                    from={0}
                    duration={1.6}
                    suffix={stat.suffix ?? ""}
                    className="font-serif"
                  />
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-ink">{stat.label}</p>
              <p className="mt-1 text-xs text-muted">{stat.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
