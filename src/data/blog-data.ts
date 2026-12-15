/** Slugs y assets de entradas del blog. Contenido traducido en locales/{es,en,pt}/blog.json */
// 2026-12-07: tres guías nuevas (SEO-110, SEO-119, SEO-122) adelante; «metodologias-agiles» salió del blog y
// redirige (308) a desarrollo de software a medida (next.config.js)
export const BLOG_SLUGS = [
  // 2026-12-11: automation examples and WhatsApp chatbot paths (SEO-140, SEO-141)
  "automatizacion-de-procesos-con-ia",
  "chatbot-de-whatsapp-api-plataforma-o-a-medida",
  // 2026-12-08: ejemplos reales con capturas (SEO-137)
  "ejemplos-de-software-a-medida",
  "cuanto-cuesta-un-software-a-medida-en-peru",
  "software-a-medida-o-software-enlatado",
  "como-elegir-una-empresa-de-desarrollo-de-software",
  // 2026-12-07, segunda tanda (SEO-115, SEO-126, SEO-129)
  "cuanto-cuesta-desarrollar-una-app-en-peru",
  "cuanto-cuesta-un-erp-a-medida-en-peru",
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia",
  "agentes-de-ia-en-produccion",
  "facturacion-electronica-tienda-online",
  "antes-de-publicar-tu-web",
  "transformacion-digital",
  "ia-en-el-negocio",
] as const;

export type BlogSlug = (typeof BLOG_SLUGS)[number];

/** La foto de stock de cada entrada vieja. Desde el 2026-10-21 las portadas son PortadaBlog (en
 *  código); solo «ia-en-el-negocio» usa la suya, desenfocada. */
export const BLOG_IMAGES: Record<BlogSlug, string> = {
  "automatizacion-de-procesos-con-ia": "/og/og-servicio-ia.jpg",
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": "/og/og-servicio-ia.jpg",
  "ejemplos-de-software-a-medida": "/og/og-servicio-software.jpg",
  "agentes-de-ia-en-produccion": "/blog/ai-business.jpg",
  "facturacion-electronica-tienda-online": "/blog/digital-transformation.jpg",
  "antes-de-publicar-tu-web": "/blog/digital-transformation.jpg",
  "transformacion-digital": "/blog/digital-transformation.jpg",
  "ia-en-el-negocio": "/blog/ai-business.jpg",
  "cuanto-cuesta-un-software-a-medida-en-peru": "/og/og-servicio-software.jpg",
  "software-a-medida-o-software-enlatado": "/og/og-servicio-software.jpg",
  "como-elegir-una-empresa-de-desarrollo-de-software": "/og/og-inicio.jpg",
  "cuanto-cuesta-desarrollar-una-app-en-peru": "/og/og-servicio-software.jpg",
  "cuanto-cuesta-un-erp-a-medida-en-peru": "/og/og-servicio-software.jpg",
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": "/og/og-servicio-ia.jpg",
};

export function getBlogImage(slug: string): string {
  return BLOG_IMAGES[slug as BlogSlug] ?? "/blog/placeholder.jpg";
}

/** La foto de la portada de cada entrada (la de PortadaBlog, sin lo que se le monta encima): es la
 *  imagen que se ve al compartir el artículo y la de su BlogPosting (2026-10-23). */
export const BLOG_PORTADAS: Record<BlogSlug, string> = {
  "automatizacion-de-procesos-con-ia": "/og/og-servicio-ia.jpg",
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": "/og/og-servicio-ia.jpg",
  "ejemplos-de-software-a-medida": "/og/og-servicio-software.jpg",
  "agentes-de-ia-en-produccion": "/blog/portada-operaciones.jpg",
  "facturacion-electronica-tienda-online": "/blog/portada-venta.jpg",
  "antes-de-publicar-tu-web": "/blog/portada-revision.jpg",
  "transformacion-digital": "/blog/portada-inventario.jpg",
  "ia-en-el-negocio": "/blog/portada-asistente.jpg",
  // las guías de 2026-12-07 tienen portada de texto (PortadaBlog); al compartir, la pieza del servicio
  "cuanto-cuesta-un-software-a-medida-en-peru": "/og/og-servicio-software.jpg",
  "software-a-medida-o-software-enlatado": "/og/og-servicio-software.jpg",
  "como-elegir-una-empresa-de-desarrollo-de-software": "/og/og-inicio.jpg",
  "cuanto-cuesta-desarrollar-una-app-en-peru": "/og/og-servicio-software.jpg",
  "cuanto-cuesta-un-erp-a-medida-en-peru": "/og/og-servicio-software.jpg",
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": "/og/og-servicio-ia.jpg",
};

/**
 * El ancho y el alto de las capturas que van dentro del texto de una guía («![alt](/ruta)»), para que
 * el navegador reserve su lugar antes de que lleguen (sin saltos de diseño). SEO-137, 2026-12-08.
 */
export const IMAGENES_CUERPO: Record<string, [number, number]> = {
  "/images/proyects/vendiq/vendiq-portada-laptop.jpg": [2400, 1600],
  "/images/proyects/anjsports/anj-portada-celulares.jpg": [2400, 1600],
  "/images/proyects/3bprofactory/3b-portada-tablet.jpg": [2400, 1600],
  "/images/proyects/clefast/cf-tienda.jpg": [4200, 2100],
  "/images/proyects/rematch/rematch-portada-noche-v2.jpg": [2400, 1800],
  "/images/proyects/bookit/bk-celular-silla.jpg": [2400, 1600],
  "/images/proyects/capptura/capptura-portada-horizontal.jpg": [2400, 1600],
  "/images/proyects/blendet/blendet-portada-celular.jpg": [2400, 1600],
  "/images/proyects/lumiolearn/lumio-portada-silueta.jpg": [2400, 1600],
  "/images/proyects/cesaracosta/cesaracosta-portada-pantalla-navy.jpg": [2400, 1600],
  "/images/proyects/ambientalpe/ambientalpe-portada-celular.jpg": [2400, 1600],
  "/images/proyects/feniz/fz-portada-panel.jpg": [3072, 2048],
  "/images/proyects/fintrace/ft-conciliacion.jpg": [3200, 1600],
  "/images/proyects/web-scraping-ai/web-scraping-ai-hero.jpg": [1710, 994],
};

const MESES: Record<string, string> = {
  ene: "01",
  feb: "02",
  mar: "03",
  abr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  ago: "08",
  sep: "09",
  set: "09",
  oct: "10",
  nov: "11",
  dic: "12",
};

/** «21 Oct 2026» → «2026-10-21» (las fechas del blog vienen escritas en español). */
export function fechaIso(fecha: string) {
  const [d, m, a] = fecha.trim().split(/\s+/);
  const mes = MESES[(m ?? "").slice(0, 3).toLowerCase()];
  return mes && d && a ? `${a}-${mes}-${d.padStart(2, "0")}` : undefined;
}
