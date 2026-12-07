import { JsonLd } from "~/components/StructuredData";
import {
  type GrupoTexto,
  IndiceServicios,
} from "~/components/axium/indice-servicios";
import {
  type EnlaceTexto,
  INDUSTRIAS_MENU,
  SERVICIOS_TEXTO_MENU,
  SOLUCIONES_MENU,
} from "~/data/paginas-texto-menu";
import PAGINAS from "~/data/paginas-texto.json";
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

// 2026-12-07: los grupos de páginas de texto, con el subtítulo de cada una (SEO-109)
const conTexto = (lista: EnlaceTexto[]) =>
  lista.map((e) => ({
    ruta: e.ruta,
    nombre: e.nombre,
    texto:
      (PAGINAS as Record<string, { subtitulo: string }>)[e.clave]?.subtitulo ??
      "",
  }));
const GRUPOS: GrupoTexto[] = [
  {
    id: "mas-servicios",
    titulo: { es: "Más servicios", en: "More services", pt: "Mais serviços" },
    items: conTexto(SERVICIOS_TEXTO_MENU),
  },
  {
    id: "soluciones",
    titulo: { es: "Soluciones", en: "Solutions", pt: "Soluções" },
    items: conTexto(SOLUCIONES_MENU),
  },
  {
    id: "industrias",
    titulo: { es: "Industrias", en: "Industries", pt: "Indústrias" },
    items: conTexto(INDUSTRIAS_MENU),
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        datos={migas([
          ["Inicio", "/"],
          ["Servicios", "/servicios"],
        ])}
      />
      <IndiceServicios grupos={GRUPOS} />
    </>
  );
}
