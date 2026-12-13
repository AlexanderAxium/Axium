"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { BlogSlug } from "~/data/blog-data";
import { useTranslation } from "~/hooks/useTranslation";
import { type AltPorIdioma, altEn } from "~/lib/alt";

/**
 * Las portadas del blog (2026-10-21). Alexander pasó la grilla de noticias de Code and Theory y,
 * después de varias vueltas, dejó la regla: «no debe tener mucho texto, y del tema que trate el
 * artículo debe ser la imagen». Cada portada es una foto del tema mismo (OpenAI, taller-blog/
 * 2026-10, con un mismo bloque de estilo: sobrio, frío, con grano), y cuando sale una pantalla, la
 * interfaz es real y está montada encima (componer_pantalla.py). La única con algo encima es la de
 * facturación: su titular. Todo se mide en cqw.
 */

const NOCHE = "var(--color-ink)";

/** Qué color de cursor le va a cada portada (el círculo «leer artículo»). */
export const TONO_PORTADA: Record<BlogSlug, "claro" | "oscuro"> = {
  "automatizacion-de-procesos-con-ia": "oscuro",
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": "oscuro",
  "ejemplos-de-software-a-medida": "oscuro",
  "agentes-de-ia-en-produccion": "oscuro",
  "facturacion-electronica-tienda-online": "oscuro",
  "antes-de-publicar-tu-web": "oscuro",
  "transformacion-digital": "oscuro",
  "ia-en-el-negocio": "oscuro",
  "cuanto-cuesta-un-software-a-medida-en-peru": "oscuro",
  "software-a-medida-o-software-enlatado": "oscuro",
  "como-elegir-una-empresa-de-desarrollo-de-software": "oscuro",
  "cuanto-cuesta-desarrollar-una-app-en-peru": "oscuro",
  "cuanto-cuesta-un-erp-a-medida-en-peru": "oscuro",
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": "oscuro",
};

// ── Las piezas del sistema ───────────────────────────────────────────────────────────────────
function Caja({
  fondo,
  foto,
  alt = "",
  filtro,
  children,
}: {
  fondo: string;
  foto?: string;
  /** lo que muestra la foto; sin foto (la caja vacía) no hay nada que describir */
  alt?: string;
  filtro?: string;
  children: ReactNode;
}) {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden [container-type:inline-size]"
      style={{ backgroundColor: fondo }}
    >
      {foto && (
        <Image
          src={foto}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, 84vw"
          className={`object-cover ${filtro ?? ""}`}
        />
      )}
      {children}
    </div>
  );
}

function Titular({
  children,
  className,
}: { children: ReactNode; className: string }) {
  return <p className={`absolute text-white ${className}`}>{children}</p>;
}

// ── Las tres primeras: solo la foto, sin texto (Alexander: «no necesitas que la imagen tenga
//    texto explicativo, se debe entender por sí sola») ────────────────────────────────────────
/** Agentes en producción: la sala de operaciones de noche, alguien que pasa; el sistema trabaja. */
function Operaciones({ alt }: { alt: string }) {
  return (
    <Caja fondo="#060A16" foto="/blog/portada-operaciones.jpg" alt={alt}>
      {null}
    </Caja>
  );
}

/**
 * Facturación: la venta en movimiento y el titular. (2026-12-12: sin las piezas del isotipo, que
 * Alexander leía como «el logo roto».)
 */
function Venta({ alt }: { alt: string }) {
  const { t } = useTranslation("blog");
  return (
    <Caja fondo="#071022" foto="/blog/portada-venta.jpg" alt={alt}>
      <Titular className="top-[5.5cqw] left-[5cqw] max-w-[50cqw] text-cover-sm">
        {t("posts.facturacion-electronica-tienda-online.portada")}
      </Titular>
    </Caja>
  );
}

// ── Antes de publicar, transformación digital y metodologías: la foto del tema, sin texto
//    (Alexander: «no debe tener mucho texto, y del tema que trate el artículo debe ser la imagen»)
/** Antes de publicar: alguien revisa la web (la de Vendiq, real, montada en el monitor) y marca
 *  la última casilla de la lista. */
function Revision({ alt }: { alt: string }) {
  return (
    <Caja fondo="#0A1020" foto="/blog/portada-revision.jpg" alt={alt}>
      {null}
    </Caja>
  );
}

/** Transformación digital: la dueña lleva el inventario de su almacén en una tablet. */
function Inventario({ alt }: { alt: string }) {
  return (
    <Caja fondo="#1A2232" foto="/blog/portada-inventario.jpg" alt={alt}>
      {null}
    </Caja>
  );
}

// ── IA en el negocio: la dueña le pide su tienda al asistente (el de Vendiq, real, en la laptop)
function Asistente({ alt }: { alt: string }) {
  return (
    <Caja fondo="#0B1222" foto="/blog/portada-asistente.jpg" alt={alt}>
      {null}
    </Caja>
  );
}

/**
 * The 2026-12 guides (SEO-110, SEO-119, SEO-122): photo only, the October night style with a concrete
 * scene and an accent that changes per cover (taller-blog/2026-12-v3). The file is named after the slug.
 */
function Guia({ alt, slug }: { alt: string; slug: BlogSlug }) {
  return (
    <Caja fondo={NOCHE} foto={`/blog/portada-${slug}.jpg`} alt={alt}>
      {null}
    </Caja>
  );
}

/** Lo que muestra la foto de cada portada (SEO-75: con alt="" Google la tomaba por adorno) */
const ALT_PORTADAS: Record<BlogSlug, AltPorIdioma> = {
  "agentes-de-ia-en-produccion": {
    es: "Una sala de operaciones a oscuras, con los monitores encendidos y alguien que pasa",
    en: "A dark operations room with the monitors on and someone walking past",
    pt: "Uma sala de operações às escuras, com os monitores ligados e alguém passando",
  },
  "facturacion-electronica-tienda-online": {
    es: "Una vendedora entrega una bolsa de compra a una clienta en el mostrador",
    en: "A shop assistant hands a shopping bag to a customer at the counter",
    pt: "Uma vendedora entrega uma sacola de compras a uma cliente no balcão",
  },
  "antes-de-publicar-tu-web": {
    es: "Alguien revisa una web en el monitor y marca la última casilla de una lista en papel",
    en: "Someone reviews a website on a monitor and ticks the last box on a paper checklist",
    pt: "Alguém revisa um site no monitor e marca a última caixa de uma lista em papel",
  },
  "transformacion-digital": {
    es: "Una mujer lleva el inventario de su almacén en una tablet, entre estantes con cajas",
    en: "A woman keeps her warehouse inventory on a tablet, among shelves of boxes",
    pt: "Uma mulher controla o estoque do seu armazém em um tablet, entre prateleiras com caixas",
  },
  "ia-en-el-negocio": {
    es: "El dueño de una tienda de ropa le escribe al asistente de IA en su laptop",
    en: "A clothing store owner types to the AI assistant on his laptop",
    pt: "O dono de uma loja de roupas escreve para o assistente de IA no seu notebook",
  },
  "cuanto-cuesta-un-software-a-medida-en-peru": {
    es: "Una mano pega notas coral en cuatro columnas sobre una pared oscura, con bocetos de pantallas en la mesa",
    en: "A hand sticks coral notes in four columns on a dark wall, with screen sketches on the table",
    pt: "Uma mão cola notas coral em quatro colunas numa parede escura, com esboços de telas na mesa",
  },
  "software-a-medida-o-software-enlatado": {
    es: "Un sastre marca con tiza un saco azul a medida, frente a un perchero de camisas iguales",
    en: "A tailor chalks a made-to-measure blue jacket, in front of a rack of identical shirts",
    pt: "Um alfaiate marca com giz um paletó azul sob medida, diante de uma arara de camisas iguais",
  },
  "como-elegir-una-empresa-de-desarrollo-de-software": {
    es: "Bajo una lámpara, alguien revisa una propuesta abierta con bocetos de pantallas, junto a otras dos carpetas cerradas",
    en: "Under a lamp, someone reviews an open proposal with screen sketches, next to two closed folders",
    pt: "Sob uma luminária, alguém revisa uma proposta aberta com esboços de telas, ao lado de duas pastas fechadas",
  },
  "cuanto-cuesta-desarrollar-una-app-en-peru": {
    es: "Vista desde arriba: una mano dibuja en papel seis pantallas de una app unidas por flechas",
    en: "Seen from above: a hand draws six app screens joined by arrows on paper",
    pt: "Vista de cima: uma mão desenha no papel seis telas de um app ligadas por setas",
  },
  "cuanto-cuesta-un-erp-a-medida-en-peru": {
    es: "Una distribuidora al anochecer vista desde el entrepiso: mostrador, estantes y muelle de carga con un montacargas amarillo",
    en: "A distributor at dusk seen from the mezzanine: counter, racks and loading dock with a yellow forklift",
    pt: "Uma distribuidora ao anoitecer vista do mezanino: balcão, prateleiras e doca com uma empilhadeira amarela",
  },
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": {
    es: "Una panadería cerrada, con las sillas sobre las mesas, donde el teléfono del mostrador sigue respondiendo un chat",
    en: "A closed bakery, chairs on the tables, where the phone on the counter keeps answering a chat",
    pt: "Uma padaria fechada, com as cadeiras sobre as mesas, onde o celular do balcão continua respondendo um chat",
  },
  "automatizacion-de-procesos-con-ia": {
    es: "Un cuarto de empaque de noche y sin nadie: las cajas avanzan solas por la cinta y la impresora saca una etiqueta",
    en: "A packing room at night with no one there: boxes move along the belt and the printer issues a label",
    pt: "Uma sala de embalagem à noite e sem ninguém: as caixas avançam pela esteira e a impressora emite uma etiqueta",
  },
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": {
    es: "En una zapatería, la dueña atiende al fondo mientras el teléfono del mostrador responde un chat",
    en: "In a shoe store, the owner serves in the back while the phone on the counter answers a chat",
    pt: "Numa sapataria, a dona atende ao fundo enquanto o celular do balcão responde um chat",
  },
  "ejemplos-de-software-a-medida": {
    es: "Tres negocios de noche con su sistema: un mecánico con tablet, una recepción y una bodega con lector de código",
    en: "Three businesses at night with their system: a mechanic with a tablet, a front desk and a corner shop with a barcode scanner",
    pt: "Três negócios à noite com seu sistema: um mecânico com tablet, uma recepção e um mercadinho com leitor de código",
  },
};

const PORTADAS: Record<
  BlogSlug,
  (p: { alt: string; slug: BlogSlug }) => ReactNode
> = {
  "agentes-de-ia-en-produccion": Operaciones,
  "facturacion-electronica-tienda-online": Venta,
  "antes-de-publicar-tu-web": Revision,
  "transformacion-digital": Inventario,
  "ia-en-el-negocio": Asistente,
  "cuanto-cuesta-un-software-a-medida-en-peru": Guia,
  "software-a-medida-o-software-enlatado": Guia,
  "como-elegir-una-empresa-de-desarrollo-de-software": Guia,
  "cuanto-cuesta-desarrollar-una-app-en-peru": Guia,
  "cuanto-cuesta-un-erp-a-medida-en-peru": Guia,
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": Guia,
  "automatizacion-de-procesos-con-ia": Guia,
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": Guia,
  "ejemplos-de-software-a-medida": Guia,
};

export function PortadaBlog({ slug }: { slug: string }) {
  const { locale } = useTranslation("blog");
  const Portada = PORTADAS[slug as BlogSlug];
  if (!Portada) return <Caja fondo={NOCHE}>{null}</Caja>;
  return (
    <Portada
      alt={altEn(ALT_PORTADAS[slug as BlogSlug], locale)}
      slug={slug as BlogSlug}
    />
  );
}
