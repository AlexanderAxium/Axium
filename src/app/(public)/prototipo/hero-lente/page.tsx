import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection } from "~/components/axium/about-section";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { HeroLensStrip } from "~/components/axium/hero-lens-strip";
import { ServiciosSeis } from "~/components/axium/servicios-seis";
import { TrabajoDestacado } from "~/components/axium/trabajo-destacado";

// Prototype of a Parallel-style home hero (2026-12-11). Development only, never indexed.
export const metadata: Metadata = {
  title: "Prototipo de portada · Axium",
  robots: { index: false, follow: false },
};

export default function HeroLensPrototype() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="min-h-screen bg-white">
      <HeroLensStrip />
      <AboutSection />
      <ServiciosSeis />
      <TrabajoDestacado />
      <CaseContactCTA />
    </div>
  );
}
