import {
  INDUSTRIAS,
  SERVICIOS_TEXTO,
  SOLUCIONES,
  datosPaginaTexto,
} from "~/components/axium/pagina-texto";
import { BLOG_SLUGS } from "~/data/blog-data";
import { PAGINAS_SERVICIO } from "~/data/servicios-paginas";
import { SITIO } from "~/lib/seo";
import blog from "~/locales/es/blog.json";

/**
 * /llms.txt (propuesta llmstxt.org): qué hace Axium y sus páginas clave, para que los buscadores con IA
 * entiendan el sitio de un vistazo. Sale de los mismos datos que el sitemap, así no se desactualiza.
 * Sin domicilio: el fiscal es la casa de Alexander (2026-12-08). Teléfono de Axium: +51 922 342 735.
 */
export const dynamic = "force-static";

const sinMarca = (t: string) => t.replace(/\s*[|/]\s*Axium$/i, "");
const linea = (ruta: string, titulo: string, nota?: string) =>
  `- [${sinMarca(titulo)}](${SITIO}${ruta})${nota ? `: ${nota}` : ""}`;

export function GET() {
  const posts = blog.posts as Record<string, { tituloSeo?: string; title?: string }>;
  const texto = (claves: readonly Parameters<typeof datosPaginaTexto>[0][]) =>
    claves.map((c) => {
      const p = datosPaginaTexto(c);
      return linea(p.ruta, p.meta.titulo, p.meta.descripcion);
    });

  const cuerpo = `# Axium

> Axium es una empresa peruana de desarrollo de software que trabaja desde 2021. Hace software a medida, sistemas web y empresariales (ERP, CRM, ventas e inventario), aplicaciones móviles, páginas web, tiendas virtuales, inteligencia artificial y automatización de procesos para empresas de Lima, de todo el Perú y del extranjero. Más de 50 proyectos entregados.

Contacto: WhatsApp +51 922 342 735 · contacto@axium.com.pe · ${SITIO}

## Servicios

${linea("/servicios", "Todos los servicios")}
${Object.values(PAGINAS_SERVICIO)
  .map((p) => linea(`/servicios/${p.slug}`, p.meta.titulo, p.meta.descripcion))
  .join("\n")}
${texto(SERVICIOS_TEXTO).join("\n")}

## Soluciones

${texto(SOLUCIONES).join("\n")}

## Industrias

${texto(INDUSTRIAS).join("\n")}

## Proyectos

${linea("/portafolio", "Portafolio", "webs, tiendas online y software entregados, con una ficha por proyecto")}

## Blog

${BLOG_SLUGS.map((s) => linea(`/blog/${s}`, posts[s]?.tituloSeo ?? posts[s]?.title ?? s)).join("\n")}

## Optional

- [Mapa del sitio](${SITIO}/sitemap.xml)
- [Términos y condiciones](${SITIO}/legal/terms)
- [Política de privacidad](${SITIO}/legal/privacy)
`;
  return new Response(cuerpo, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
