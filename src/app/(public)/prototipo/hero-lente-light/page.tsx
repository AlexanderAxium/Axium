import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection } from "~/components/axium/about-section";
import { BlogSection } from "~/components/axium/blog-section";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { FaqInicio } from "~/components/axium/faq-inicio";
import { HeroLensStrip } from "~/components/axium/hero-lens-strip";
import { ProcessSection } from "~/components/axium/process-section";
import { ServiciosCarrusel } from "~/components/axium/servicios-carrusel";
import { TrabajoDestacado } from "~/components/axium/trabajo-destacado";

// Prototype of a Parallel-style home hero (2026-12-11). Development only, never indexed.
export const metadata: Metadata = {
  title: "Prototipo de portada (light) · Axium",
  robots: { index: false, follow: false },
};

export default function HeroLensLightPrototype() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="min-h-screen bg-white">
      <HeroLensStrip tone="light" />
      <AboutSection />
      <ServiciosCarrusel tone="light" />
      <ProcessSection />
      <TrabajoDestacado />
      <BlogSection />
      <FaqInicio />
      <CaseContactCTA />
    </div>
  );
}
