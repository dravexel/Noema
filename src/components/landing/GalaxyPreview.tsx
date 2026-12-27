"use client";

import dynamic from "next/dynamic";
import { GALAXY_PREVIEW } from "./content";

function GalaxyPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
      style={{
        background:
          "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(124,92,255,0.22), transparent 65%), radial-gradient(ellipse 40% 40% at 72% 38%, rgba(34,211,238,0.14), transparent 60%), #05060A",
      }}
    >
      <span className="font-mono text-xs text-muted">Loading galaxy map...</span>
    </div>
  );
}

const GalaxyCanvas = dynamic(() => import("./GalaxyCanvas"), {
  ssr: false,
  loading: () => <GalaxyPlaceholder />,
});

export function GalaxyPreview() {
  return (
    <section
      aria-labelledby="galaxy-heading"
      className="relative px-5 py-[72px] sm:px-8 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {GALAXY_PREVIEW.eyebrow}
          </p>
          <h2
            id="galaxy-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.08] tracking-[-0.02em] text-ink"
          >
            {GALAXY_PREVIEW.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {GALAXY_PREVIEW.subtitle}
          </p>
        </div>

        <div className="glass-card relative h-[360px] overflow-hidden p-0 sm:h-[440px] lg:h-[500px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 30% 35%, rgba(124,92,255,0.14), transparent 65%), radial-gradient(ellipse 50% 45% at 72% 60%, rgba(34,211,238,0.1), transparent 65%)",
            }}
          />

          <GalaxyCanvas />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-bg/85 via-bg/25 to-transparent px-4 py-4">
            <span className="rounded-full border border-border-subtle bg-surface/80 px-3.5 py-1 font-mono text-[11px] text-muted backdrop-blur-md">
              {GALAXY_PREVIEW.hint}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
