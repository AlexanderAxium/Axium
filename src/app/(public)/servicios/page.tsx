import { JsonLd } from "~/components/StructuredData";
import { IndiceServicios } from "~/components/axium/indice-servicios";
import { metaPagina } from "~/lib/seo";
import { migas } from "~/lib/structured-data";

// SEO-109 (2026-12-07): el índice de servicios, que antes no existía (las migas apuntaban a /#servicios)
export const metadata = metaPagina({
  titulo: "Servicios de software, webs e IA en Perú | Axium",
  descripcion:
    "Todos los servicios de Axium: software a medida, sistemas web y empresariales, páginas web, tiendas virtuales, apps, inteligencia artificial, IoT, cloud y marca.",
  ruta: "/servicios",
  imagen: "/og/og-servicio-software.jpg",
});

export default function Page() {
  return (
    <>
      <JsonLd
        datos={migas([
          ["Inicio", "/"],
          ["Servicios", "/servicios"],
        ])}
      />
      <IndiceServicios />
    </>
  );
}
