"use client";

import { useMemo } from "react";
import { FolderOpen, HardDrive, Mail } from "lucide-react";
import { SOURCES, type SourceId } from "./content";
import LogoLoop, { type LogoItem } from "@/components/reactbits/LogoLoop";
import { usePrefersReducedMotion } from "./useEnvironment";

function SourceIcon({ id }: { id: SourceId }) {
  switch (id) {
    case "notion":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink/85"
        >
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M8.5 16V8.5L15.5 16V8.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "drive":
      return <HardDrive className="h-[18px] w-[18px] text-accent" aria-hidden="true" />;
    case "gmail":
      return <Mail className="h-[18px] w-[18px] text-warm" aria-hidden="true" />;
    case "github":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="text-ink/85"
        >
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "desktop":
      return <FolderOpen className="h-[18px] w-[18px] text-primary" aria-hidden="true" />;
  }
}

export function SourcesStrip() {
  const reducedMotion = usePrefersReducedMotion();

  const logoItems: LogoItem[] = useMemo(
    () =>
      SOURCES.items.map((source) => ({
        title: source.name,
        ariaLabel: `${source.name} — ${source.detail}`,
        node: (
          <div className="flex items-center gap-3 rounded-full border border-border-subtle bg-surface/75 px-5 py-2.5 backdrop-blur-sm transition-colors hover:border-primary/40">
            <SourceIcon id={source.id} />
            <span className="whitespace-nowrap text-sm font-medium text-ink">
              {source.name}
            </span>
            <span className="hidden whitespace-nowrap text-xs text-muted sm:inline">
              {source.detail}
            </span>
          </div>
        ),
      })),
    []
  );

  return (
    <section
      id="sources"
      aria-label="Supported sources"
      className="relative border-y border-border-subtle bg-surface/35 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted">
          {SOURCES.label}
        </p>
      </div>

      {reducedMotion ? (
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-3 px-5 sm:px-8">
          {SOURCES.items.map((source) => (
            <div
              key={source.id}
              className="flex items-center gap-3 rounded-full border border-border-subtle bg-surface/75 px-5 py-2.5"
            >
              <SourceIcon id={source.id} />
              <span className="text-sm font-medium text-ink">{source.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full overflow-hidden">
          <LogoLoop
            logos={logoItems}
            speed={38}
            direction="left"
            gap={20}
            logoHeight={44}
            pauseOnHover
            fadeOut
            fadeOutColor="#05060A"
            fadeOutWidth={96}
            ariaLabel="Connected knowledge sources"
          />
        </div>
      )}
    </section>
  );
}
