"use client";

import Link from "next/link";
import { Grafico, SERVICIOS_MENU } from "~/components/axium/servicios-seis";
import { ANCLA_SERVICIO } from "~/data/servicios-del-caso";
import { type IdServicio, rutaServicio } from "~/data/servicios-paginas";
import { useTranslation } from "~/hooks/useTranslation";
import { type TextoPorIdioma, textoEn } from "~/lib/alt";

/**
 * El índice de servicios (SEO-109, 2026-12-07): cada servicio con su nombre de página como texto del
 * enlace y su bajada. El orden es el del menú; IoT, que no está en el menú, va al final.
 */
const TEXTOS: Record<
  "inicio" | "servicios" | "titulo" | "bajada",
  TextoPorIdioma
> = {
  inicio: { es: "Inicio", en: "Home", pt: "Início" },
  servicios: { es: "Servicios", en: "Services", pt: "Serviços" },
  titulo: {
    es: "Servicios de software, webs e inteligencia artificial",
    en: "Software, web and artificial intelligence services",
    pt: "Serviços de software, sites e inteligência artificial",
  },
  bajada: {
    es: "Somos una empresa de desarrollo de software en Lima y trabajamos con empresas de todo el Perú. Elige por dónde empezar: cada servicio tiene su página con lo que hacemos, un proyecto real y las preguntas frecuentes.",
    en: "We are a software development company in Lima, working with businesses across Peru. Choose where to start: each service has its own page with what we do, a real project and frequent questions.",
    pt: "Somos uma empresa de desenvolvimento de software em Lima e trabalhamos com empresas de todo o Peru. Escolha por onde começar: cada serviço tem sua página com o que fazemos, um projeto real e as perguntas frequentes.",
  },
};

const titular = { fontFamily: "var(--font-family-heading)" };

const ORDEN: IdServicio[] = [...SERVICIOS_MENU.map((s) => s.id), "iot"];

export type GrupoTexto = {
  id: string;
  titulo: TextoPorIdioma;
  items: { ruta: string; nombre: string; texto: string }[];
};

export function IndiceServicios({ grupos = [] }: { grupos?: GrupoTexto[] }) {
  const { t, locale } = useTranslation("services");
  return (
    <div>
      <section
        data-nav-theme="dark"
        className="bg-[#060C20] text-white"
        id="page-hero"
      >
        <div className="container-section">
          <div className="content-section pt-32 pb-16 md:pt-40 md:pb-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap gap-2 text-[13px] text-white/55"
            >
              <Link href="/" className="-my-1.5 py-1.5 hover:text-white">
                {textoEn(TEXTOS.inicio, locale)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/80">
                {textoEn(TEXTOS.servicios, locale)}
              </span>
            </nav>
            <h1
              className="max-w-[20ch] text-[clamp(36px,5.4vw,64px)] leading-[1.04] tracking-[-0.035em]"
              style={titular}
            >
              {textoEn(TEXTOS.titulo, locale)}
            </h1>
            <p className="mt-6 max-w-[60ch] text-[17px] leading-[1.6] text-white/70 md:text-[18px]">
              {textoEn(TEXTOS.bajada, locale)}
            </p>
          </div>
        </div>
      </section>
      <section data-nav-theme="light" className="bg-white text-[#060C20]">
        <div className="container-section">
          <ul className="content-section grid gap-4 py-16 md:grid-cols-2 md:py-24 lg:grid-cols-3">
            {ORDEN.map((id) => (
              <li key={id}>
                <Link
                  href={rutaServicio(id)}
                  className="group flex h-full flex-col gap-4 rounded-2xl bg-[#F3F7FB] p-6 transition-colors hover:bg-[#E9F1F9]"
                >
                  <span className="grid h-[72px] w-[66px] place-items-center rounded-md bg-white p-2">
                    <Grafico id={id} icono quieto claro />
                  </span>
                  <h2
                    className="text-[22px] leading-[1.25] tracking-[-0.015em] group-hover:text-[#0068C2]"
                    style={titular}
                  >
                    {textoEn(ANCLA_SERVICIO[id], locale)}
                  </h2>
                  <p className="text-[15.5px] leading-[1.6] text-[#060C20]/70">
                    {t(`paginas.${id}.bajada`)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* 2026-12-07: más servicios, las soluciones y las industrias (páginas de texto) */}
      {grupos.map((g) => (
        <section
          key={g.id}
          id={g.id}
          data-nav-theme="light"
          className="scroll-mt-20 bg-white text-[#060C20]"
        >
          <div className="container-section">
            <div className="content-section border-[#060C20]/10 border-t pt-14 pb-16 md:pb-20">
              <h2 className="titulo-seccion text-[#060C20]" style={titular}>
                {textoEn(g.titulo, locale)}
              </h2>
              <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it) => (
                  <li key={it.ruta}>
                    <Link
                      href={it.ruta}
                      className="group flex h-full flex-col gap-2 rounded-2xl bg-[#F3F7FB] p-6 transition-colors hover:bg-[#E9F1F9]"
                    >
                      <h3
                        className="text-[20px] leading-[1.25] tracking-[-0.015em] group-hover:text-[#0068C2]"
                        style={titular}
                      >
                        {it.nombre}
                      </h3>
                      <p className="text-[15.5px] leading-[1.6] text-[#060C20]/70">
                        {it.texto}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
