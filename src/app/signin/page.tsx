import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OrbitalLogo } from "@/components/landing/OrbitalLogo";

export const metadata: Metadata = {
  title: "Sign in — Noema",
  description: "Sign in to Noema is coming soon.",
};

export default function SignInPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-5 py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 25%, rgba(124,92,255,0.18), transparent 65%), #05060A",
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
          Sign in coming soon
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Account access is being prepared. You can return to the landing page
          to learn how Noema connects your files and builds your private wiki.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-border-subtle bg-surface-elevated px-6 text-sm font-medium text-ink transition-colors hover:border-primary/45 hover:bg-primary/15"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Noema
        </Link>
      </div>
    </main>
  );
}
