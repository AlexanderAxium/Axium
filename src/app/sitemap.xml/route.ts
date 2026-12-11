import { NextResponse } from "next/server";
import {
  INDUSTRIAS,
  SERVICIOS_TEXTO,
  SOLUCIONES,
  datosPaginaTexto,
} from "~/components/axium/pagina-texto";
import { BLOG_SLUGS, fechaIso } from "~/data/blog-data";
import { PAGINAS_SERVICIO } from "~/data/servicios-paginas";
import { casosPublicados } from "~/lib/casos-servidor";
import { SITIO } from "~/lib/seo";
import blog from "~/locales/es/blog.json";

/**
 * El mapa del sitio (rehecho el 2026-10-23). Antes traía anclas del inicio (/#servicios, que
 * Google no indexa como páginas), el acceso y el registro, y le faltaban los 45 casos, el
 * portafolio, el blog y sus artículos. Ahora va cada página pública real, con la fecha que se
 * conoce de cada una (la del artículo o la del caso) y, si no, la de la última revisión del sitio.
 *
 * Los casos salen de `casosPublicados` (las carpetas de rutas), leídos una vez al compilar.
 */
export const dynamic = "force-static";

const REVISION = "2026-10-23";
function casos() {
  return casosPublicados().map((c) => ({
    slug: c.slug,
    fecha: fechaCaso(c.publicado),
  }));
}

function fechaCaso(f?: string) {
  const d = f ? new Date(f) : null;
  return d && !Number.isNaN(d.getTime())
    ? d.toISOString().slice(0, 10)
    : REVISION;
}

export function GET() {
  const posts = blog.posts as Record<string, { date: string }>;
  const urls: { ruta: string; fecha: string; prioridad: number }[] = [
    { ruta: "/", fecha: REVISION, prioridad: 1 },
    // SEO-109 (2026-12-07): el índice de servicios
    { ruta: "/servicios", fecha: REVISION, prioridad: 0.8 },
    ...Object.values(PAGINAS_SERVICIO).map((p) => ({
      ruta: `/servicios/${p.slug}`,
      fecha: REVISION,
      prioridad: 0.9,
    })),
    // 2026-12-07: servicios, soluciones e industrias en texto (integraciones no: espera confirmaciones, SEO-116)
    ...[...SERVICIOS_TEXTO, ...SOLUCIONES, ...INDUSTRIAS].map((c) => ({
      ruta: datosPaginaTexto(c).ruta,
      fecha: "2026-12-07",
      prioridad: 0.85,
    })),
    // SEO-131 (2026-12-07): el analizador SEO gratis
    { ruta: "/herramientas", fecha: "2026-12-07", prioridad: 0.6 },
    // SEO-120 (2026-12-11): studies with Axium's own data
    { ruta: "/estudios", fecha: "2026-12-11", prioridad: 0.5 },
    {
      ruta: "/estudios/webs-empresas-peru-2026",
      fecha: "2026-12-11",
      prioridad: 0.7,
    },
    { ruta: "/portafolio", fecha: REVISION, prioridad: 0.8 },
    ...casos().map((c) => ({
      ruta: `/casos-de-exito/${c.slug}`,
      fecha: c.fecha,
      prioridad: 0.7,
    })),
    { ruta: "/blog", fecha: REVISION, prioridad: 0.7 },
    ...BLOG_SLUGS.map((s) => ({
      ruta: `/blog/${s}`,
      fecha: fechaIso(posts[s]?.date ?? "") ?? REVISION,
      prioridad: 0.6,
    })),
    ...["privacy", "terms", "cookies", "complaints"].map((l) => ({
      ruta: `/legal/${l}`,
      fecha: REVISION,
      prioridad: 0.2,
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${SITIO}${u.ruta === "/" ? "" : u.ruta}</loc>
    <lastmod>${u.fecha}</lastmod>
    <priority>${u.prioridad.toFixed(1)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
