"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE, HERO } from "./content";
import { OrbitalLogo } from "./OrbitalLogo";
import { usePrefersReducedMotion } from "./useEnvironment";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border-subtle bg-[var(--glass-strong)] backdrop-blur-xl"
            : "border-b border-transparent bg-[var(--glass)] backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-90"
            aria-label="Noema home"
          >
            <OrbitalLogo size={24} className="shrink-0" />
            <span className="text-[17px] font-medium tracking-[-0.02em]">
              {SITE.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href={SITE.signInHref}
              className="rounded-full border border-transparent px-4 py-2 text-sm text-muted transition-colors hover:border-border-subtle hover:text-ink"
            >
              {HERO.secondaryCta}
            </Link>
            <Link
              href={SITE.demoHref}
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-ink shadow-[0_0_24px_-6px_var(--primary-glow)] transition-all hover:bg-primary-hover"
            >
              {HERO.primaryCta}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/70 text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed inset-x-4 top-[76px] z-50 rounded-2xl border border-border-subtle bg-[var(--surface-elevated)] p-5 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3.5 py-2.5 text-base text-ink/90 transition-colors hover:bg-white/5 hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-col gap-2.5 border-t border-border-subtle pt-4">
                <Link
                  href={SITE.demoHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-ink transition-colors hover:bg-primary-hover"
                >
                  {HERO.primaryCta}
                </Link>
                <Link
                  href={SITE.signInHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border-subtle bg-white/[0.03] px-5 text-sm text-ink transition-colors hover:bg-white/[0.07]"
                >
                  {HERO.secondaryCta}
                </Link>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
