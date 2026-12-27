import { LandingShell } from "@/components/landing/LandingShell";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { SourcesStrip } from "@/components/landing/SourcesStrip";
import { Problem } from "@/components/landing/Problem";
import { FeatureBento } from "@/components/landing/FeatureBento";
import { GalaxyPreview } from "@/components/landing/GalaxyPreview";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Trust } from "@/components/landing/Trust";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <LandingShell>
      <div className="min-h-screen bg-bg text-ink">
        <Navbar />
        <main>
          <Hero />
          <SourcesStrip />
          <Problem />
          <FeatureBento />
          <GalaxyPreview />
          <HowItWorks />
          <Trust />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </LandingShell>
  );
}
