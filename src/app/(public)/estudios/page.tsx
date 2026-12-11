import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "~/components/StructuredData";
import { metaPagina } from "~/lib/seo";
import { migas } from "~/lib/structured-data";

/**
 * Index of Axium's studies with its own data (SEO-120, 2026-12-11). One entry per study; a new study
 * is a new object in ESTUDIOS plus its route under /estudios.
 */

const RUTA = "/estudios";
const NOCHE = "#060C20";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };

const ESTUDIOS = [
  {
    ruta: "/estudios/webs-empresas-peru-2026",
    titulo: "Cómo están las webs de las empresas con mejor reputación del Perú",
    resumen:
      "Las webs del ranking Merco Empresas Perú 2026, medidas con el analizador de Axium: velocidad en el celular, Libro de Reclamaciones, privacidad y datos para Google.",
    fecha: "Diciembre de 2026",
  },
];

export const metadata = metaPagina({
  titulo: "Estudios con datos propios sobre webs en el Perú",
  descripcion:
    "Estudios de Axium con datos medidos por su propio analizador: cómo están las webs de las empresas peruanas, con la metodología y los datos para comprobarlo.",
  ruta: RUTA,
});

export default function EstudiosPage() {
  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      <JsonLd
        datos={[
          migas([
            ["Inicio", "/"],
            ["Estudios", RUTA],
          ]),
        ]}
      />
      <section
        id="page-hero"
        data-nav-theme="dark"
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="container-section relative">
          <div className="content-section pt-32 pb-20 md:pt-40 md:pb-24">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap gap-2 text-[13px] text-white/55"
            >
              <Link href="/" className="-my-1.5 py-1.5 hover:text-white">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/80">Estudios</span>
            </nav>
            <h1
              className="max-w-[18ch] text-balance text-[clamp(38px,6vw,68px)] leading-[1.03] tracking-[-0.035em]"
              style={titular}
            >
              Estudios con datos propios
            </h1>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.6] text-white/75 md:text-[19px]">
              Medimos webs peruanas con nuestro analizador y publicamos las
              cifras con su método y sus datos, para que cualquiera pueda
              comprobarlas.
            </p>
          </div>
        </div>
      </section>
      <section data-nav-theme="light" className="bg-white text-[#060C20]">
        <div className="container-section">
          <ul className="content-section grid gap-8 py-20 md:py-28">
            {ESTUDIOS.map((e) => (
              <li key={e.ruta} className="border-[#060C20]/10 border-t pt-8">
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#0068C2]">
                  {e.fecha}
                </p>
                <h2
                  className="mt-3 max-w-[30ch] text-[26px] leading-[1.2] tracking-[-0.02em] md:text-[32px]"
                  style={titular}
                >
                  <Link
                    href={e.ruta}
                    className="hover:text-[#0068C2] focus-visible:text-[#0068C2]"
                  >
                    {e.titulo}
                  </Link>
                </h2>
                <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.65] text-[#060C20]/70">
                  {e.resumen}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
