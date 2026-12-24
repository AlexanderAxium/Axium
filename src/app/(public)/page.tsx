import { JsonLd } from "@/components/StructuredData";
import { homePageMetadata } from "@/lib/seo";
import { esquemaNegocio } from "@/lib/structured-data";
import type { Metadata } from "next";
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

export const metadata: Metadata = homePageMetadata;

// Home since 2026-12-13: the Parallel-style strip prototype (/prototipo/hero-lente), promoted as is.
// Order set by Alexander on 2026-12-23: AboutSection hidden (the component stays in the repo), services on
// light, then the process, and the workshop CTA between the process and the portfolio.
// The previous home lives in the branch respaldo/inicio-anterior-2026-12-13.
export default function HomePage() {
  return (
    <>
      <JsonLd datos={esquemaNegocio()} />
      <div className="min-h-screen bg-white">
        <HeroLensStrip />
        <ServiciosCarrusel tone="light" />
        <ProcesoFases />
        <CtaProceso />
        <PortafolioCarrusel casos={casosCarrusel()} total={totalProyectos()} />
        <BlogSection />
        <FaqInicio />
        <CaseContactCTA />
      </div>
    </>
  );
}
