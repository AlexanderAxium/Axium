import Link from "next/link";
import type { CSSProperties } from "react";
import { JsonLd } from "~/components/StructuredData";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { metaPagina } from "~/lib/seo";
import { migas } from "~/lib/structured-data";

/**
 * Herramientas (SEO-131, 2026-12-07): el analizador SEO gratis de seo.axium.com.pe, presentado desde
 * una página indexable de axium.com.pe. Lo que dice que revisa sale de la portada de la herramienta
 * (sus grupos de reglas); sin cifras que puedan cambiar y sin promesas de posiciones. Si se suma otra
 * herramienta, va como otro bloque en esta misma página.
 */

const RUTA = "/herramientas";
const ANALIZADOR = "https://seo.axium.com.pe";
const NOCHE = "#060C20";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };

export const metadata = metaPagina({
  titulo: "Herramientas gratis para tu web: analizador SEO | Axium",
  descripcion:
    "Analiza gratis tu web: indexación, títulos, enlaces, velocidad, imágenes, datos estructurados y lo legal en el Perú, con un plan ordenado para arreglar cada problema.",
  ruta: RUTA,
});

const REVISA: [string, string][] = [
  [
    "Indexación",
    "si Google puede entrar a tus páginas y guardarlas: robots.txt, noindex y errores del servidor.",
  ],
  [
    "Contenido",
    "títulos y descripciones que faltan, sobran o se repiten entre páginas.",
  ],
  [
    "Enlaces",
    "enlaces rotos, dentro y fuera de tu web, y redirecciones en cadena.",
  ],
  [
    "Rendimiento",
    "cuánto tarda en cargar, en responder y en quedarse quieta en el celular.",
  ],
  [
    "Técnico y seguridad",
    "https, la versión con y sin www, el celular y las cabeceras de seguridad.",
  ],
  [
    "Imágenes y redes",
    "texto alternativo, imágenes pesadas o que no cargan, y la vista previa al compartir.",
  ],
  [
    "Datos estructurados",
    "que Google entienda quién es tu negocio y qué ofrece.",
  ],
  [
    "Lo legal en el Perú",
    "RUC y razón social a la vista, Libro de Reclamaciones y política de privacidad.",
  ],
];

export default function HerramientasPage() {
  const pasos: [string, string][] = [
    ["Inicio", "/"],
    ["Herramientas", RUTA],
  ];
  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      <JsonLd datos={[migas(pasos)]} />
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
              <span className="text-white/80">Herramientas</span>
            </nav>
            <h1
              className="max-w-[18ch] text-balance text-[clamp(38px,6vw,68px)] leading-[1.03] tracking-[-0.035em]"
              style={titular}
            >
              Herramientas gratis para tu web
            </h1>
            <p
              className="mt-5 max-w-[34ch] text-[21px] leading-[1.3] tracking-[-0.015em] text-white/90 md:text-[26px]"
              style={titular}
            >
              Un analizador SEO que te dice qué le falla a tu web en Google y
              cómo arreglarlo.
            </p>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-white text-[#060C20]">
        <div className="container-section">
          <div className="content-section grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
            <div>
              <h2
                className="titulo-seccion max-w-[16ch] text-[#060C20]"
                style={titular}
              >
                Analizador SEO gratis
              </h2>
              <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.65] text-[#060C20]/75">
                Pegas la dirección de tu web y el analizador revisa tus páginas
                como lo haría Google. El resultado es una lista de problemas
                ordenada por lo que más te está costando, con las páginas
                exactas donde aparece cada uno y cómo se arregla.
              </p>
              <p className="mt-4 max-w-[48ch] text-[17px] leading-[1.65] text-[#060C20]/75">
                Es gratis y el primer análisis no pide cuenta. Con una cuenta
                guardas tus sitios y ves cómo cambian con cada análisis.
              </p>
              <a
                href={ANALIZADOR}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#060C20] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#0068C2]"
              >
                Analizar mi web gratis
              </a>
            </div>
            <div>
              <h3
                className="text-[22px] leading-[1.25] tracking-[-0.015em]"
                style={titular}
              >
                Qué revisa
              </h3>
              <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {REVISA.map(([grupo, texto]) => (
                  <li
                    key={grupo}
                    className="border-[#060C20]/10 border-t pt-4 text-[15.5px] leading-[1.6] text-[#060C20]/70"
                  >
                    <strong className="block font-semibold text-[#060C20]">
                      {grupo}
                    </strong>
                    {texto}
                  </li>
                ))}
              </ul>
              <p className="mt-10 max-w-[60ch] rounded-2xl bg-[#F3F7FB] p-5 text-[15.5px] leading-[1.6] text-[#060C20]/75">
                <strong className="font-semibold text-[#060C20]">
                  Lo que no hace:
                </strong>{" "}
                no promete posiciones en Google. Te dice qué está mal y cómo
                arreglarlo; subir depende también de tu contenido, de tu
                competencia y del tiempo. Si prefieres que lo arreglemos
                nosotros, mira cómo trabajamos el{" "}
                <Link
                  href="/servicios/diseno-paginas-web"
                  className="text-[#0068C2] underline decoration-[#0068C2]/30 underline-offset-4 hover:decoration-[#0068C2]"
                >
                  diseño de páginas web
                </Link>{" "}
                o escríbenos abajo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseContactCTA />
    </div>
  );
}
