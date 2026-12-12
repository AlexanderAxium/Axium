import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSection } from "~/components/axium/about-section";
import { BlogSection } from "~/components/axium/blog-section";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { CtaProceso } from "~/components/axium/cta-proceso";
import { FaqInicio } from "~/components/axium/faq-inicio";
import { HeroLensStrip } from "~/components/axium/hero-lens-strip";
import { PortafolioCarrusel } from "~/components/axium/portafolio-carrusel";
import {
  casosCarrusel,
  totalProyectos,
} from "~/components/axium/portafolio-carrusel-datos";
import { ProcesoFases } from "~/components/axium/proceso-fases";
import { ServiciosCarrusel } from "~/components/axium/servicios-carrusel";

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
      <ProcesoFases />
      <PortafolioCarrusel casos={casosCarrusel()} total={totalProyectos()} />
      <CtaProceso />
      <BlogSection />
      <FaqInicio />
      <CaseContactCTA />
    </div>
  );
}
