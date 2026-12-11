import { JsonLd } from "~/components/StructuredData";
import { PaginaServicio } from "~/components/axium/pagina-servicio";
import { PAGINAS_SERVICIO } from "~/data/servicios-paginas";
import { metaPagina } from "~/lib/seo";
import { esquemaServicio } from "~/lib/structured-data";

const { meta, slug } = PAGINAS_SERVICIO.empresariales;

// el canonical propio (sin él heredaba el del inicio y Google la tomaba por un duplicado) y su
// pieza para redes
export const metadata = metaPagina({
  titulo: meta.titulo,
  descripcion: meta.descripcion,
  ruta: `/servicios/${slug}`,
  imagen: "/og/og-servicio-software.jpg",
});

// SEO-102/103 (2026-12-07): el molde de las páginas de servicio
export default function Page() {
  return (
    <>
      <JsonLd datos={esquemaServicio("empresariales")} />
      {/* SEO-139: the page content in its own <main> (words are counted there) */}
      <main>
        <PaginaServicio id="empresariales" />
      </main>
    </>
  );
}
