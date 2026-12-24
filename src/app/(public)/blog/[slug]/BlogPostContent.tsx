"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { CSSProperties } from "react";
import { Fragment, type ReactNode } from "react";
import { PortadaBlog } from "~/components/axium/portada-blog";
import { BLOG_SLUGS, IMAGENES_CUERPO } from "~/data/blog-data";
import {
  INDUSTRIAS_MENU,
  SERVICIOS_TEXTO_MENU,
  SOLUCIONES_MENU,
} from "~/data/paginas-texto-menu";
import { ANCLA_SERVICIO } from "~/data/servicios-del-caso";
import {
  type IdServicio,
  PAGINAS_SERVICIO,
  rutaServicio,
} from "~/data/servicios-paginas";
import { useTranslation } from "~/hooks/useTranslation";
import { textoEn } from "~/lib/alt";
import blogEs from "~/locales/es/blog.json";

function getPostBodyParagraphs(body: string): string[] {
  return body.split("\n\n").filter(Boolean);
}

/** `**negrita**` dentro de un párrafo (las guías de 2026-12-07) */
function soloNegritas(texto: string, base: number): ReactNode[] {
  return texto.split(/\*\*(.+?)\*\*/g).map((parte, i) =>
    i % 2 === 1 ? (
      <strong key={`${base}-${i}`} className="font-semibold text-[#060C20]">
        {parte}
      </strong>
    ) : (
      <Fragment key={`${base}-${i}`}>{parte}</Fragment>
    )
  );
}

/**
 * `**negrita**` y `[texto](/ruta)` dentro de un párrafo o de un punto de lista. Los enlaces a páginas del
 * sitio llevan su texto (nunca «ver más»); SEO-137, 2026-12-08.
 */
function conNegritas(texto: string): ReactNode {
  const partes = texto.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\))/g);
  return partes.map((p, i) => {
    // external sources (SEO-141: each Meta rule links to its official page) open in a new tab
    const ext = p.match(/^\[([^\]]+)\]\((https:\/\/[^)\s]+)\)$/);
    if (ext?.[1] && ext[2])
      return (
        <a
          key={i}
          href={ext[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#060C20] underline decoration-[#0092D1]/40 underline-offset-4 transition-colors hover:text-[#0068C2]"
        >
          {soloNegritas(ext[1], i)}
        </a>
      );
    const m = p.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    if (m?.[1] && m[2])
      return (
        <Link
          key={i}
          href={m[2]}
          className="text-[#060C20] underline decoration-[#0092D1]/40 underline-offset-4 transition-colors hover:text-[#0068C2]"
        >
          {soloNegritas(m[1], i)}
        </Link>
      );
    return <Fragment key={i}>{soloNegritas(p, i)}</Fragment>;
  });
}

/**
 * GuarujaTitle dibuja «» al revés (» y «): en los subtítulos, las comillas van con la letra del texto
 * (Gilroy), que las dibuja bien. Medido en la captura de la guía del 2026-12-07.
 */
function comillasTitulo(texto: string): ReactNode {
  return texto.split(/([«»])/).map((parte, i) =>
    parte === "«" || parte === "»" ? (
      <span key={i} style={{ fontFamily: "var(--font-family-sans)" }}>
        {parte}
      </span>
    ) : (
      <Fragment key={i}>{parte}</Fragment>
    )
  );
}

const ES_LISTA = /^(- |\d+\. )/;

/**
 * Un párrafo del cuerpo: «## » es un subtítulo (H2), las líneas que empiezan con «- » o «1. » son una
 * lista, y lo demás un párrafo. Antes todo era <p> (2026-12-07, SEO-110).
 */
const ES_IMAGEN = /^!\[([^\]]*)\]\((\/[^)\s]+)\)$/;

function Bloque({ texto }: { texto: string }) {
  // una captura sola en su párrafo: «![lo que se ve](/images/…)» (SEO-137)
  const imagen = texto.match(ES_IMAGEN);
  if (imagen?.[2]) {
    const [ancho, alto] = IMAGENES_CUERPO[imagen[2]] ?? [1600, 1000];
    return (
      <figure className="mb-6 overflow-hidden rounded-2xl bg-[#F3F7FB]">
        <Image
          src={imagen[2]}
          alt={imagen[1] ?? ""}
          width={ancho}
          height={alto}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="h-auto w-full"
        />
      </figure>
    );
  }
  if (texto.startsWith("## ")) {
    return (
      <h2
        className="mt-12 mb-5 text-[26px] leading-[1.2] tracking-[-0.02em] text-[#060C20] md:text-[30px]"
        style={{ fontFamily: "var(--font-family-heading)" }}
      >
        {comillasTitulo(texto.slice(3))}
      </h2>
    );
  }
  const lineas = texto.split("\n");
  if (lineas.length > 1 && lineas.every((l) => ES_LISTA.test(l))) {
    const numerada = /^\d/.test(lineas[0] ?? "");
    const Lista = numerada ? "ol" : "ul";
    return (
      <Lista
        className={`mb-6 space-y-2 pl-6 text-body-lg text-gray-700 leading-relaxed ${numerada ? "list-decimal" : "list-disc"}`}
      >
        {lineas.map((l) => (
          <li key={l}>{conNegritas(l.replace(ES_LISTA, ""))}</li>
        ))}
      </Lista>
    );
  }
  return (
    <p className="text-body-lg text-gray-700 leading-relaxed mb-6 last:mb-0">
      {conNegritas(texto)}
    </p>
  );
}

/** El servicio de una ruta («/servicios/…»), para nombrar el enlace con el nombre de su página */
const SERVICIO_DE_RUTA = Object.fromEntries(
  (Object.keys(PAGINAS_SERVICIO) as IdServicio[]).map((id) => [
    rutaServicio(id),
    id,
  ])
) as Record<string, IdServicio>;

/** Las páginas de texto (soluciones, industrias, servicios nuevos): su enlace lleva su nombre */
const NOMBRE_TEXTO: Record<string, string> = Object.fromEntries(
  [...SOLUCIONES_MENU, ...SERVICIOS_TEXTO_MENU, ...INDUSTRIAS_MENU].map((e) => [
    e.ruta,
    e.nombre,
  ])
);

/** Las rutas que enlaza cada guía (SEO-109: cada guía enlaza a la página de su servicio) */
const ENLACES = blogEs.posts as Record<string, { enlaces?: string[] }>;

export default function BlogPostContent() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { t, locale } = useTranslation("blog");

  const isValidSlug = BLOG_SLUGS.includes(slug as (typeof BLOG_SLUGS)[number]);
  const title = isValidSlug ? t(`posts.${slug}.title`) : "";
  const excerpt = isValidSlug ? t(`posts.${slug}.excerpt`) : "";
  const date = isValidSlug ? t(`posts.${slug}.date`) : "";
  const body = isValidSlug ? t(`posts.${slug}.body`) : "";

  if (!slug || !isValidSlug) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="entra-css text-center">
          <p className="text-body-lg text-gray-600 mb-4">
            {t("meta.backToBlog")}
          </p>
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-secondary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("meta.backToBlog")}
          </Link>
        </div>
      </div>
    );
  }

  const paragraphs = getPostBodyParagraphs(body);
  const enlaces = (ENLACES[slug]?.enlaces ?? []).map((href) => {
    const servicio = SERVICIO_DE_RUTA[href];
    const post = href.startsWith("/blog/") ? href.slice(6) : null;
    return {
      href,
      texto: servicio
        ? textoEn(ANCLA_SERVICIO[servicio], locale)
        : post
          ? t(`posts.${post}.title`)
          : (NOMBRE_TEXTO[href] ?? t("meta.inicioEnlace")),
    };
  });

  return (
    <main className="min-h-screen bg-white">
      {/* Banner: mismo ancho que el resto (container-section + content-section), fondo abs3.jpg */}
      <header className="entra-css pt-24 sm:pt-20 md:pt-24 pb-8 md:pb-12">
        <div className="container-section">
          <div className="content-section">
            <div className="relative min-h-[280px] sm:min-h-[320px] md:min-h-[360px] rounded-2xl overflow-hidden">
              <Image
                src="/abs3.jpg"
                alt=""
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 1536px) 100vw, 1536px"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 lg:p-10">
                <Link
                  href="/blog"
                  className="mb-2 inline-flex min-h-11 items-center gap-2 self-start text-body-sm text-[#060C20]/80 transition-colors hover:text-[#060C20]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {t("meta.backToBlog")}
                </Link>
                <h1 className="text-heading-1 text-[#0f172a] leading-tight max-w-3xl">
                  {title}
                </h1>
                <p className="text-body text-gray-700 mt-3 line-clamp-2 max-w-2xl">
                  {excerpt}
                </p>
                <time
                  dateTime={date}
                  className="text-body-sm text-gray-600 mt-3 block"
                >
                  {t("meta.publishedOn")} {date}
                </time>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-section py-10 md:py-14">
        <div className="content-section">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
            {/* Contenido principal */}
            <article
              className="entra-css flex-1 min-w-0"
              style={{ "--entra-retraso": "0.15s" } as CSSProperties}
            >
              <div className="mb-8 overflow-hidden rounded-2xl">
                <PortadaBlog
                  slug={slug}
                  sizes="(min-width: 1280px) 960px, (min-width: 1024px) 67vw, 92vw"
                  priority
                />
              </div>
              {paragraphs.map((paragraph, i) => (
                <Bloque key={i} texto={paragraph} />
              ))}
              {enlaces.length > 0 && (
                <nav
                  aria-label={t("meta.relacionados")}
                  className="mt-12 border-t border-[#e2e8f0] pt-8"
                >
                  <h2 className="text-overline mb-4 text-[#0072CF]">
                    {t("meta.relacionados")}
                  </h2>
                  <ul className="flex flex-col gap-1">
                    {enlaces.map((e) => (
                      <li key={e.href}>
                        {/* min-h-11: 44 px touch target (the bare text link measured 15 to 17 px) */}
                        <Link
                          href={e.href}
                          className="inline-flex min-h-11 items-center text-body-lg text-[#060C20] underline decoration-[#0092D1]/40 underline-offset-4 transition-colors hover:text-[#0068C2]"
                        >
                          {e.texto}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </article>

            {/* Sidebar: lista de posts con miniaturas, sticky; oculto en mobile */}
            <aside className="hidden lg:block lg:w-[280px] xl:w-[300px] shrink-0">
              <div
                className="entra-css lg:sticky lg:top-24"
                style={{ "--entra-retraso": "0.25s" } as CSSProperties}
              >
                <h2 className="text-base font-normal text-[#060C20] mb-4">
                  {t("meta.allPosts")}
                </h2>
                <nav className="flex flex-col gap-2">
                  {BLOG_SLUGS.map((s) => {
                    const isActive = s === slug;
                    const postTitle = t(`posts.${s}.title`);
                    return (
                      <Link
                        key={s}
                        href={`/blog/${s}`}
                        className={`flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors ${
                          isActive
                            ? "bg-[#060C20] text-white"
                            : "text-gray-600 hover:bg-gray-100 hover:text-[#060C20]"
                        }`}
                      >
                        {/* decorative thumbnail: the link already carries the title (its 3 px cover text was read as low contrast) */}
                        <div
                          aria-hidden="true"
                          className="w-14 shrink-0 overflow-hidden rounded-md"
                        >
                          <PortadaBlog slug={s} sizes="56px" />
                        </div>
                        <span className="text-body-sm font-normal line-clamp-2 flex-1 min-w-0">
                          {postTitle}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
