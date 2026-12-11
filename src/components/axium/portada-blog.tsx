"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ISOTIPO } from "~/components/axium/tres/isotipo";
import type { BlogSlug } from "~/data/blog-data";
import { useTranslation } from "~/hooks/useTranslation";
import { type AltPorIdioma, altEn } from "~/lib/alt";

/**
 * Las portadas del blog (2026-10-21). Alexander pasó la grilla de noticias de Code and Theory y,
 * después de varias vueltas, dejó la regla: «no debe tener mucho texto, y del tema que trate el
 * artículo debe ser la imagen». Cada portada es una foto del tema mismo (OpenAI, taller-blog/
 * 2026-10, con un mismo bloque de estilo: sobrio, frío, con grano), y cuando sale una pantalla, la
 * interfaz es real y está montada encima (componer_pantalla.py). La única con algo encima es la de
 * facturación: su titular y una estela de piezas del isotipo. Todo se mide en cqw.
 */

const NOCHE = "#060C20";
const AZUL = "#0092D1";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };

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
  return (
    <p
      className={`absolute text-white leading-[1.02] tracking-[-0.035em] ${className}`}
      style={titular}
    >
      {children}
    </p>
  );
}

/**
 * Una pieza del isotipo como acento (lo que en Code and Theory son los bloques rojos). Se coloca
 * en una vista de 100 de ancho por `alto` (75, la de las portadas 4:3); la usa también el CTA del
 * proceso del inicio, que es 2:1.
 */
export function PiezaIsotipo({
  nombre,
  x,
  y,
  lado,
  alto = 75,
}: {
  nombre: keyof typeof ISOTIPO.piezas;
  x: number;
  y: number;
  lado: number;
  alto?: number;
}) {
  const pts = ISOTIPO.piezas[nombre] as unknown as [number, number][];
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const s = lado / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const d = `M${pts.map(([px, py]) => `${(x + (px - x0) * s).toFixed(2)} ${(y + (py - y0) * s).toFixed(2)}`).join(" L")} Z`;
  return (
    <svg
      viewBox={`0 0 100 ${alto}`}
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <path d={d} fill={AZUL} />
    </svg>
  );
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
 * Facturación: la venta en movimiento, con una estela de piezas del isotipo que sale de la bolsa
 * (lo que en las referencias de Code and Theory son los bloques rojos) y el titular.
 */
function Venta({ alt }: { alt: string }) {
  const { t } = useTranslation("blog");
  return (
    <Caja fondo="#071022" foto="/blog/portada-venta.jpg" alt={alt}>
      <svg
        viewBox="0 0 100 75"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <rect
          x="47.5"
          y="29"
          width="17"
          height="22.5"
          fill="none"
          stroke="rgba(255,255,255,.55)"
          strokeWidth="0.14"
          strokeDasharray="0.8 0.6"
        />
      </svg>
      <PiezaIsotipo nombre="abajo" x={65} y={24} lado={3} />
      <PiezaIsotipo nombre="izquierda" x={70.5} y={16.5} lado={4.6} />
      <PiezaIsotipo nombre="arriba" x={78} y={7} lado={6.6} />
      <PiezaIsotipo nombre="abajo" x={88} y={-1.5} lado={9} />
      <Titular className="top-[5.5cqw] left-[5cqw] max-w-[50cqw] text-[5.8cqw]">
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
 * Las guías de 2026-12-07 (SEO-110, SEO-119, SEO-122): sin foto nueva (no se generan imágenes), el
 * titular corto de la guía sobre el navy con la estela del isotipo, como la de facturación.
 */
function Guia({ slug }: { slug: BlogSlug }) {
  const { t } = useTranslation("blog");
  return (
    <Caja fondo={NOCHE}>
      <PiezaIsotipo nombre="abajo" x={72} y={50} lado={5} />
      <PiezaIsotipo nombre="izquierda" x={79} y={38} lado={7.5} />
      <PiezaIsotipo nombre="arriba" x={88} y={22} lado={10.5} />
      <Titular className="bottom-[6cqw] left-[5cqw] max-w-[62cqw] text-[6.4cqw]">
        {t(`posts.${slug}.portada`)}
      </Titular>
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
  }, // las guías: portada de texto, sin foto (no hay nada que describir)
  "cuanto-cuesta-un-software-a-medida-en-peru": { es: "", en: "", pt: "" },
  "software-a-medida-o-software-enlatado": { es: "", en: "", pt: "" },
  "como-elegir-una-empresa-de-desarrollo-de-software": {
    es: "",
    en: "",
    pt: "",
  },
  "cuanto-cuesta-desarrollar-una-app-en-peru": { es: "", en: "", pt: "" },
  "cuanto-cuesta-un-erp-a-medida-en-peru": { es: "", en: "", pt: "" },
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": { es: "", en: "", pt: "" },
  "automatizacion-de-procesos-con-ia": { es: "", en: "", pt: "" },
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": { es: "", en: "", pt: "" },
  "ejemplos-de-software-a-medida": { es: "", en: "", pt: "" },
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
