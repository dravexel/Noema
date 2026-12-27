import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OrbitalLogo } from "@/components/landing/OrbitalLogo";

export const metadata: Metadata = {
  title: "Demo — Noema",
  description: "Interactive demo for Noema is coming soon.",
};

export default function DemoPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-5 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 25%, rgba(34,211,238,0.16), transparent 60%), radial-gradient(ellipse 55% 45% at 30% 60%, rgba(124,92,255,0.14), transparent 65%), #05060A",
        }}
      />

      <div className="glass-card relative z-10 w-full max-w-md p-8 text-center sm:p-10">
        <div className="mb-6 flex justify-center">
          <Link
            href="/"
            aria-label="Noema home"
            className="inline-flex items-center gap-2.5 text-ink"
          >
            <OrbitalLogo size={28} />
            <span className="text-lg font-medium tracking-[-0.02em]">Noema</span>
          </Link>
        </div>

        <h1 className="font-serif text-4xl tracking-[-0.02em] text-ink">
          Demo coming soon
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The interactive workspace demo is being prepared. Check back soon to
          explore the wiki, 3D knowledge galaxy, and cited chat firsthand.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-accent/45 hover:bg-accent/15"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Noema
        </Link>
      </div>
    </main>
  );
}
