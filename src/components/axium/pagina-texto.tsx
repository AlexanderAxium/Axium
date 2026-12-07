import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { JsonLd } from "~/components/StructuredData";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { Preguntas } from "~/components/axium/preguntas";
import { Grafico } from "~/components/axium/servicios-seis";
import PAGINAS from "~/data/paginas-texto.json";
import { ANCLA_SERVICIO } from "~/data/servicios-del-caso";
import {
  type IdServicio,
  PAGINAS_SERVICIO,
  rutaServicio,
} from "~/data/servicios-paginas";
import { metaPagina } from "~/lib/seo";
import { esquemaServicioTexto, migas } from "~/lib/structured-data";
import blog from "~/locales/es/blog.json";

/**
 * Las páginas escritas en texto (2026-12-07): automatización de procesos y chatbot de WhatsApp
 * (servicios), las cuatro soluciones, las industrias e integraciones. Sus textos están revisados en
 * ~/Documents/AXIUM-SAC/01-marca/seo/paginas/ y llegan tal cual por scripts/paginas-texto.py a
 * src/data/paginas-texto.json; esta página solo los dibuja: héroe oscuro como el de los servicios,
 * secciones en blanco, casos con la portada de su ficha, preguntas con FAQPage, enlaces relacionados y
 * el cierre a WhatsApp. Sin imágenes nuevas.
 */

type Bloque =
  | { tipo: "p"; texto: string }
  | { tipo: "lista"; ordenada: boolean; items: string[] };
type Caso = {
  nombre: string;
  texto: string;
  slug: string;
  portada: string | null;
};
type Seccion = { titulo: string; bloques?: Bloque[]; casos?: Caso[] };
export type DatosPaginaTexto = {
  ruta: string;
  meta: { titulo: string; descripcion: string };
  h1: string;
  subtitulo: string;
  entrada?: string;
  boton?: string;
  serviceType: string | null;
  enlaces: string[];
  secciones: Seccion[];
  faqs: { q: string; a: string }[];
  cierre?: { titulo?: string; texto?: string; boton?: string };
};

export type ClavePaginaTexto = keyof typeof PAGINAS;
const DATOS = PAGINAS as Record<ClavePaginaTexto, DatosPaginaTexto>;

/** Las páginas de cada grupo, en el orden del menú */
export const SOLUCIONES: ClavePaginaTexto[] = [
  "sistema-de-ventas-e-inventario",
  "facturacion-electronica",
  "sistema-de-reservas",
  "plataforma-e-learning",
];
export const SERVICIOS_TEXTO: ClavePaginaTexto[] = [
  "automatizacion-de-procesos",
  "chatbot-whatsapp",
];
export const INDUSTRIAS: ClavePaginaTexto[] = [
  "industria-deporte",
  "industria-salud",
  "industria-industrial",
  "industria-transporte",
  "industria-educacion",
];

export function datosPaginaTexto(clave: ClavePaginaTexto) {
  return DATOS[clave];
}

/** El dibujo del héroe: el del servicio más cercano (no hay dibujos propios todavía) */
const DIBUJO: Record<ClavePaginaTexto, IdServicio> = {
  "automatizacion-de-procesos": "ia",
  "chatbot-whatsapp": "ia",
  "sistema-de-ventas-e-inventario": "tiendas",
  "facturacion-electronica": "software",
  "sistema-de-reservas": "apps",
  "plataforma-e-learning": "web",
  integraciones: "software",
  "industria-deporte": "apps",
  "industria-salud": "web",
  "industria-industrial": "software",
  "industria-transporte": "marca",
  "industria-educacion": "web",
};

const NOCHE = "#060C20";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
const WHATSAPP = "51991285679";

/** «Soluciones», «Servicios», «Industrias» o nada, para las migas */
function grupo(ruta: string): [string, string] | null {
  if (ruta.startsWith("/servicios/")) return ["Servicios", "/servicios"];
  if (ruta.startsWith("/soluciones/")) return ["Servicios", "/servicios"];
  return null;
}

/** El nombre de una página del sitio, para usarlo como texto del enlace (nunca «ver más») */
export function nombreDeRuta(ruta: string): string {
  const servicio = (Object.keys(PAGINAS_SERVICIO) as IdServicio[]).find(
    (id) => rutaServicio(id) === ruta
  );
  if (servicio) return ANCLA_SERVICIO[servicio].es;
  const pagina = Object.values(DATOS).find((p) => p.ruta === ruta);
  if (pagina) return pagina.h1;
  if (ruta.startsWith("/blog/")) {
    const posts = blog.posts as Record<string, { title: string }>;
    return posts[ruta.slice(6)]?.title ?? "Blog";
  }
  if (ruta.startsWith("/casos-de-exito/")) return "Ver el caso";
  if (ruta === "/") return "Axium, empresa de desarrollo de software en Perú";
  return ruta;
}

/** `**negrita**`, `*cursiva*`, `[texto] → /ruta` y `→ /ruta` dentro de un párrafo */
function enLinea(texto: string): ReactNode {
  const partes = texto.split(
    /(\[[^\]]+\]\s*→\s*\/[\w\-/]*|→\s*\/[\w\-/]*|\*\*.+?\*\*|\*[^*\s][^*]*?\*)/g
  );
  return partes.map((p, i) => {
    const conTexto = p.match(/^\[([^\]]+)\]\s*→\s*(\/[\w\-/]*)$/);
    const solo = p.match(/^→\s*(\/[\w\-/]*)$/);
    if (conTexto?.[1] && conTexto[2])
      return (
        <Link key={i} href={conTexto[2]} className={ENLACE}>
          {conTexto[1]}
        </Link>
      );
    if (solo?.[1])
      return (
        <Link key={i} href={solo[1]} className={ENLACE}>
          {nombreDeRuta(solo[1])}
        </Link>
      );
    if (p.startsWith("**") && p.endsWith("**") && p.length > 4)
      return (
        <strong key={i} className="font-semibold text-[#060C20]">
          {p.slice(2, -2)}
        </strong>
      );
    if (/^\*[^*].*\*$/.test(p)) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

const ENLACE =
  "text-[#0068C2] underline decoration-[#0092D1]/40 underline-offset-4 transition-colors hover:decoration-[#0068C2]";

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => {
        if (b.tipo === "lista") {
          const Lista = b.ordenada ? "ol" : "ul";
          return (
            <Lista
              key={i}
              className={`mt-5 max-w-[70ch] space-y-3 pl-6 text-[17px] leading-[1.65] text-[#060C20]/75 ${b.ordenada ? "list-decimal" : "list-disc"}`}
            >
              {b.items.map((it) => (
                <li key={it}>{enLinea(it)}</li>
              ))}
            </Lista>
          );
        }
        return (
          <p
            key={i}
            className="mt-5 max-w-[70ch] text-[17px] leading-[1.65] text-[#060C20]/75"
          >
            {enLinea(b.texto)}
          </p>
        );
      })}
    </>
  );
}

function Casos({ casos }: { casos: Caso[] }) {
  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2">
      {casos.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/casos-de-exito/${c.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#F3F7FB] transition-colors hover:bg-[#E9F1F9]"
          >
            {c.portada && (
              <span className="relative block aspect-[16/10] overflow-hidden">
                <Image
                  src={c.portada}
                  alt={`${c.nombre}: ${c.texto}`}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </span>
            )}
            <span className="block p-6">
              <span
                className="block text-[20px] leading-[1.3] tracking-[-0.01em] text-[#060C20] group-hover:text-[#0068C2]"
                style={titular}
              >
                {c.nombre}
              </span>
              <span className="mt-2 block text-[15.5px] leading-[1.6] text-[#060C20]/70">
                {c.texto}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function metaPaginaTexto(clave: ClavePaginaTexto) {
  const p = DATOS[clave];
  return metaPagina({
    titulo: p.meta.titulo,
    descripcion: p.meta.descripcion,
    ruta: p.ruta,
    imagen: "/og/og-servicio-software.jpg",
  });
}

export function PaginaTexto({ clave }: { clave: ClavePaginaTexto }) {
  const p = DATOS[clave];
  const g = grupo(p.ruta);
  const wa = (texto: string) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola, vengo de la página «${p.h1}» de axium.com.pe. ${texto}`)}`;
  const pasos: [string, string][] = [
    ["Inicio", "/"],
    ...(g ? [g] : []),
    [p.h1, p.ruta],
  ];
  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      <JsonLd
        datos={[
          ...(p.serviceType
            ? [
                esquemaServicioTexto({
                  nombre: p.meta.titulo.replace(/\s*\|\s*Axium$/i, ""),
                  tipo: p.serviceType,
                  descripcion: p.meta.descripcion,
                  ruta: p.ruta,
                }),
              ]
            : []),
          migas(pasos),
        ]}
      />
      {/* 1 · Héroe */}
      <section
        id="page-hero"
        data-nav-theme="dark"
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="container-section relative">
          <div className="content-section grid items-center gap-12 pt-32 pb-20 md:pt-40 md:pb-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="mb-8 flex flex-wrap gap-2 text-[13px] text-white/55"
              >
                {pasos.slice(0, -1).map(([nombre, ruta]) => (
                  <span key={nombre} className="flex gap-2">
                    <Link
                      href={ruta}
                      className="-my-1.5 py-1.5 hover:text-white"
                    >
                      {nombre}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </span>
                ))}
                <span className="text-white/80">{p.h1}</span>
              </nav>
              <h1
                className="max-w-[18ch] text-balance text-[clamp(38px,6vw,68px)] leading-[1.03] tracking-[-0.035em]"
                style={titular}
              >
                {p.h1}
              </h1>
              {p.subtitulo && (
                <p
                  className="mt-5 max-w-[30ch] text-[21px] leading-[1.3] tracking-[-0.015em] text-white/90 md:text-[26px]"
                  style={titular}
                >
                  {p.subtitulo}
                </p>
              )}
              {p.entrada && (
                <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.6] text-white/70 md:text-[18px]">
                  {p.entrada}
                </p>
              )}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={wa("Quiero más información.")}
                  data-lead={`heroe-${clave}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#060C20] transition-colors hover:bg-white/90"
                >
                  {p.boton ?? "Escríbenos por WhatsApp"}
                </a>
              </div>
            </div>
            <div className="mx-auto aspect-[185/202] w-full max-w-[180px] sm:max-w-[260px] lg:max-w-[360px]">
              <Grafico id={DIBUJO[clave]} toque={1} />
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Las secciones del texto, tal cual */}
      <section data-nav-theme="light" className="bg-white text-[#060C20]">
        <div className="container-section">
          <div className="content-section flex flex-col gap-16 py-20 md:gap-20 md:py-28">
            {p.secciones.map((s) => (
              <div key={s.titulo}>
                <h2
                  className="titulo-seccion max-w-[24ch] text-[#060C20]"
                  style={titular}
                >
                  {s.titulo}
                </h2>
                {s.casos ? (
                  <Casos casos={s.casos} />
                ) : (
                  <Bloques bloques={s.bloques ?? []} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 · Relacionado: las páginas que esta enlaza, con su nombre */}
      {p.enlaces.length > 0 && (
        <section data-nav-theme="light" className="bg-white text-[#060C20]">
          <div className="container-section">
            <nav
              aria-label="Relacionado"
              className="content-section border-[#060C20]/10 border-t py-14 md:py-16"
            >
              <h2 className="titulo-seccion text-[#060C20]" style={titular}>
                Relacionado
              </h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {p.enlaces.map((ruta) => (
                  <li key={ruta}>
                    <Link
                      href={ruta}
                      className="flex h-full items-center rounded-2xl bg-[#F3F7FB] p-5 text-[18px] leading-[1.3] tracking-[-0.01em] transition-colors hover:bg-[#E9F1F9] hover:text-[#0068C2]"
                      style={titular}
                    >
                      {nombreDeRuta(ruta)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      )}

      {/* 4 · Preguntas frecuentes (con su FAQPage) */}
      {p.faqs.length > 0 && (
        <Preguntas titulo="Preguntas frecuentes" faqs={p.faqs} />
      )}

      {/* 5 · Cierre: a WhatsApp, diciendo qué recibes */}
      {p.cierre?.titulo && (
        <section
          data-nav-theme="dark"
          className="text-white"
          style={{ backgroundColor: NOCHE }}
        >
          <div className="container-section">
            <div className="content-section py-20 md:py-24">
              <h2 className="titulo-seccion max-w-[22ch]" style={titular}>
                {p.cierre.titulo}
              </h2>
              {p.cierre.texto && (
                <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-white/75">
                  {p.cierre.texto}
                </p>
              )}
              <a
                href={wa(p.cierre.texto ?? "")}
                data-lead={`cierre-${clave}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#060C20] transition-colors hover:bg-white/90"
              >
                {p.cierre.boton ?? "Escríbenos por WhatsApp"}
              </a>
            </div>
          </div>
        </section>
      )}

      <CaseContactCTA />
    </div>
  );
}
