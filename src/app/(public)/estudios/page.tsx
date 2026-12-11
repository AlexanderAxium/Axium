import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "~/components/StructuredData";
import { metaPagina } from "~/lib/seo";
import { migas } from "~/lib/structured-data";
import { SEIS, type Titular, pct } from "./webs-empresas-peru-2026/cifras";
import { CelularesIso, Leyenda } from "./webs-empresas-peru-2026/visuales";

/**
 * Index of Axium's studies with its own data (SEO-120, 2026-12-11). One entry per study; a new study
 * is a new object in ESTUDIOS plus its route under /estudios. Each entry shows its lead figure drawn
 * with the same unit chart as the study itself (2026-12-11, second version).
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
  imagen: "/og/og-estudio-webs-2026.jpg",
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
      <section data-nav-theme="light" className="bg-[#F2F4F8] text-[#060C20]">
        <div className="container-section">
          <ul className="content-section grid gap-8 py-20 md:py-28">
            {ESTUDIOS.map((e, i) => {
              const lider = SEIS[0] as Titular;
              return (
                <li key={e.ruta}>
                  <Link
                    href={e.ruta}
                    aria-labelledby={`estudio-${i}`}
                    className="group relative grid gap-10 overflow-hidden p-6 text-white sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14"
                    style={{
                      backgroundColor: "#0060BA",
                      // stays between #0068C2 and #004C9F: white text keeps 4.5:1 on it
                      backgroundImage:
                        "linear-gradient(165deg, #0068C2 0%, #0058B4 60%, #004C9F 100%)",
                    }}
                  >
                    <div className="lg:col-span-6 lg:self-center">
                      <p className="text-[14px] text-white/90">{e.fecha}</p>
                      <h2
                        className="mt-3 max-w-[22ch] text-balance text-[28px] leading-[1.12] tracking-[-0.02em] md:text-[38px]"
                        style={titular}
                      >
                        <span
                          id={`estudio-${i}`}
                          className="underline decoration-1 decoration-white/40 underline-offset-[6px] transition-[text-decoration-color] duration-200 group-hover:decoration-white"
                        >
                          {e.titulo}
                        </span>
                      </h2>
                      <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-white/90">
                        {e.resumen}
                      </p>
                      <span className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-[#004C9F] transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white/90">
                        Ver las seis cifras
                      </span>
                    </div>
                    <div className="lg:col-span-6" aria-hidden="true">
                      <p
                        className="text-[clamp(72px,8vw,128px)] leading-[0.86] tracking-[-0.045em] tabular-nums"
                        style={titular}
                      >
                        {pct(lider.cifra).replace(" %", "")}
                        <span className="ml-[0.1em] text-[0.42em]">%</span>
                      </p>
                      <p
                        className="mt-5 max-w-[30ch] text-pretty text-[20px] leading-[1.25] text-white/90"
                        style={titular}
                      >
                        {lider.frase}
                      </p>
                      <CelularesIso
                        cifra={lider.cifra}
                        className="mt-7 max-w-[480px]"
                      />
                      <Leyenda
                        forma="celular"
                        tono="azul"
                        muestra="oscuro"
                        lleno="no aprueba"
                        vacio="aprueba"
                      />
                      <p className="mt-4 text-[14px] tabular-nums text-white/90">
                        {lider.base}
                      </p>
                    </div>
                    <ol className="grid gap-x-16 md:grid-cols-2 lg:col-span-12">
                      {SEIS.slice(1).map((t) => (
                        <li
                          key={t.id}
                          className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-white/25 border-t py-3.5"
                        >
                          <span
                            className="text-[22px] leading-none tracking-[-0.02em] tabular-nums"
                            style={titular}
                          >
                            {pct(t.cifra)}
                          </span>
                          <span className="text-[15px] leading-[1.4] text-white/90">
                            {t.corto}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
