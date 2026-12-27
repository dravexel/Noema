import Link from "next/link";
import { FOOTER, SITE } from "./content";
import { OrbitalLogo } from "./OrbitalLogo";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-ink"
            aria-label="Noema home"
          >
            <OrbitalLogo size={22} />
            <span className="text-base font-medium tracking-[-0.02em]">
              {SITE.name}
            </span>
          </Link>
          <p className="text-sm text-muted">{SITE.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          {FOOTER.links.map((link) =>
            "external" in link && link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            )
          )}
          <span className="text-muted/75">{FOOTER.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
