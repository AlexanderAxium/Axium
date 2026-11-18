/**
 * Marca y crecimiento, versión corta (2026-11-17, segunda ronda). Alexander: «muy grande y enredado»;
 * pidió algo más corto, creativo sin exagerar y profesional, con las páginas de servicio de Superside
 * (social media creative, ad creative y branding services) de referencia y los dos planes de redes de
 * su flyer. Lo que no se traduce va aquí: rutas y alt por idioma. Los textos visibles van en
 * locales/<l>/services.json → paginas.marca.v3 (y las preguntas en paginas.marca.faqs).
 */

import type { AltPorIdioma } from "~/lib/alt";

/**
 * El héroe a fondo completo. La foto (OpenAI, gpt-image-2.5-flare) lleva en el celular el post 08 de
 * Rematch tal cual; la de escritorio es apaisada (texto a la izquierda, sobre un degradado navy) y la
 * del teléfono, vertical (foto arriba y texto abajo). Fuentes en
 * ~/Documents/CLAUDE/marketing/web-heroes/marca/ (padel-derecha-2.png y padel-vertical-3.png).
 */
export const HEROE = {
  escritorio: {
    src: "/images/servicios/marca/heroe-padel.webp",
    ancho: 3200,
    alto: 1333,
  },
  telefono: {
    src: "/images/servicios/marca/heroe-padel-movil.webp",
    ancho: 1440,
    alto: 1920,
  },
};

/**
 * El vídeo del celular de la sección de redes. El editor de vídeo lo está rehaciendo más parecido al
 * de Superside: el archivo nuevo llega con el mismo nombre y reemplaza a este.
 */
export const VIDEO_MARCA = {
  mp4: "/images/servicios/marca-celular/marca-celular.mp4",
  webm: "/images/servicios/marca-celular/marca-celular.webm",
  /** el de 720 px, para pantallas angostas */
  mp4Chico: "/images/servicios/marca-celular/marca-celular-720.mp4",
  poster: "/images/servicios/marca-celular/marca-celular-poster.jpg",
};

/** Piezas reales de redes: el feed v5 de Rematch (sin las de montos de ejemplo) y posts publicados de @axiumsac */
export const PIEZAS_REDES: { src: string; alt: AltPorIdioma }[] = [
  {
    src: "/images/servicios/marca/rematch-02.jpg",
    alt: {
      es: "Pieza de Rematch: «Tus jugadores reservan solos.»",
      en: "Rematch post: «Your players book on their own.»",
      pt: "Peça da Rematch: «Seus jogadores reservam sozinhos.»",
    },
  },
  {
    src: "/images/servicios/marca/axium-01.jpg",
    alt: {
      es: "Pieza de Axium: «Menos cuaderno. Más negocio.»",
      en: "Axium post: «Less notebook. More business.»",
      pt: "Peça da Axium: «Menos caderno. Mais negócio.»",
    },
  },
  {
    src: "/images/servicios/marca/rematch-11.jpg",
    alt: {
      es: "Pieza de Rematch: «Empieza gratis con una cancha.»",
      en: "Rematch post: «Start free with one court.»",
      pt: "Peça da Rematch: «Comece grátis com uma quadra.»",
    },
  },
  {
    src: "/images/servicios/marca/axium-08.jpg",
    alt: {
      es: "Pieza de Axium: «Un sistema que te avisa antes de que se acabe.»",
      en: "Axium post: «A system that warns you before it runs out.»",
      pt: "Peça da Axium: «Um sistema que avisa antes que acabe.»",
    },
  },
  {
    src: "/images/servicios/marca/rematch-05.jpg",
    alt: {
      es: "Pieza de Rematch: «Asistencia con un escaneo.»",
      en: "Rematch post: «Attendance with one scan.»",
      pt: "Peça da Rematch: «Presença com um escaneamento.»",
    },
  },
  {
    src: "/images/servicios/marca/axium-11.jpg",
    alt: {
      es: "Pieza de Axium: «Tu tienda en línea, conectada a tu local.»",
      en: "Axium post: «Your online store, connected to your shop.»",
      pt: "Peça da Axium: «Sua loja online, conectada à sua loja física.»",
    },
  },
];

/** Branding por proyecto: Alyer en grande y cinco marcas más, cada una a su caso */
export const ALYER = {
  slug: "alyer",
  src: "/images/proyects/alyer/al-camion.jpg",
  alt: {
    es: "Tractocamión y semirremolque con la rotulación de Alyer Transportes",
    en: "Tractor unit and semi-trailer with Alyer Transportes livery",
    pt: "Cavalo mecânico e semirreboque com a plotagem da Alyer Transportes",
  } satisfies AltPorIdioma,
};

export const MARCAS: {
  slug: "maintech" | "rematch" | "aurore" | "happyart" | "villacer";
  cliente: string;
  src: string;
  /** el logotipo sobre un color plano, sin recortar */
  fondo?: string;
  encuadre?: string;
  alt: AltPorIdioma;
}[] = [
  {
    slug: "maintech",
    cliente: "MainTech",
    src: "/images/proyects/maintech/mt-casco-banco.jpg",
    alt: {
      es: "Un casco de seguridad con la marca de MainTech",
      en: "A safety helmet with the MainTech brand",
      pt: "Um capacete de segurança com a marca da MainTech",
    },
  },
  {
    slug: "rematch",
    cliente: "Rematch",
    src: "/images/proyects/rematch/rm-apl-fachada.jpg",
    encuadre: "40% center",
    alt: {
      es: "El logotipo de Rematch en la fachada de un edificio",
      en: "The Rematch logo on a building façade",
      pt: "O logotipo da Rematch na fachada de um edifício",
    },
  },
  {
    slug: "aurore",
    cliente: "Aurore",
    src: "/images/proyects/aurore/av-logo.png",
    fondo: "#F1EBE1",
    alt: {
      es: "El logotipo de Aurore: el monograma «A» sobre la palabra AURORE",
      en: "Aurore's logotype: the «A» monogram over the word AURORE",
      pt: "O logotipo da Aurore: o monograma «A» sobre a palavra AURORE",
    },
  },
  {
    slug: "happyart",
    cliente: "Happy Art",
    src: "/images/proyects/happyart/happyart-desktop.jpg",
    alt: {
      es: "La tienda de Happy Art en una laptop, con su catálogo de regalos",
      en: "The Happy Art store on a laptop, with its gift catalogue",
      pt: "A loja da Happy Art num notebook, com o catálogo de presentes",
    },
  },
  {
    slug: "villacer",
    cliente: "Villacer",
    src: "/images/proyects/villacer/villacer-mobile.jpg",
    encuadre: "center 30%",
    alt: {
      es: "La web de Villacer en un celular, con su logotipo arriba",
      en: "The Villacer website on a phone, with its logo at the top",
      pt: "O site da Villacer num celular, com o logotipo no topo",
    },
  },
];
