import { JsonLd } from "~/components/StructuredData";
import { PaginaMarca } from "~/components/axium/pagina-marca";
import { PAGINAS_SERVICIO } from "~/data/servicios-paginas";
import { metaPagina } from "~/lib/seo";
import { esquemaServicio } from "~/lib/structured-data";

const { meta, slug } = PAGINAS_SERVICIO.marca;

// el canonical propio (sin él heredaba el del inicio y Google la tomaba por un duplicado) y su
// pieza para redes
export const metadata = metaPagina({
  titulo: meta.titulo,
  descripcion: meta.descripcion,
  ruta: `/servicios/${slug}`,
  imagen: "/og/og-servicio-diseno.jpg",
});

// Marca y crecimiento (2026-11-17): reemplaza a «Diseño de producto y marca» (/servicios/design-branding,
// que redirige aquí). La pieza para redes sigue siendo la de diseño hasta que tenga la suya.
// 2026-11-17: deja el molde de las páginas de servicio por una propia (PaginaMarca), con
// superside.com/social-media-creative de referencia; las otras seis siguen en el molde
export default function Page() {
  return (
    <>
      <JsonLd datos={esquemaServicio("marca")} />
      <PaginaMarca />
    </>
  );
}
