/**
 * Marca y crecimiento, cuarta ronda (2026-11-18). Alexander: «un poco menos cargado de imágenes, mejor
 * distribuido, no priorizando tanto lo de redes sino el brandeo a MainTech, Happy Art, Aurore, Villacer,
 * pero solo lo mejor»; «no quiero encapsular planes, sino que a cada empresa se le guiará por su mejor
 * solución; replantea todo con un buen storytelling» (referencia: superside.com/social-media-creative).
 * Lo que no se traduce va aquí: rutas, colores y alt por idioma. Los textos, en
 * locales/<l>/services.json → paginas.marca.v5.
 */

import type { AltPorIdioma } from "~/lib/alt";

/**
 * El héroe a fondo completo (aprobado): la jugadora con el post 08 de Rematch en el celular. Apaisada en
 * escritorio y vertical en el teléfono. Fuentes en ~/Documents/CLAUDE/marketing/web-heroes/marca/.
 */
export const HEROE = {
  escritorio: { src: "/images/servicios/marca/heroe-padel.webp" },
  telefono: { src: "/images/servicios/marca/heroe-padel-movil.webp" },
};

/** El vídeo del celular (lo hace el editor de vídeo; el archivo nuevo llega con el mismo nombre) */
export const VIDEO_MARCA = {
  mp4: "/images/servicios/marca-celular/marca-celular.mp4",
  webm: "/images/servicios/marca-celular/marca-celular.webm",
  mp4Chico: "/images/servicios/marca-celular/marca-celular-720.mp4",
  poster: "/images/servicios/marca-celular/marca-celular-poster.jpg",
};

/**
 * La marca, protagonista: el logotipo real de cada una sobre su propio color, una lámina por marca.
 * - MainTech: su lámina de identidad (repo, proyects/maintech/mt-identidad.jpg).
 * - Aurore: su monograma (repo, proyects/aurore/av-logo.png) sobre el crema de su paleta.
 * - Villacer: su logotipo con el lema, tal como está en villacer.com.pe (wp-content/uploads/2024/05/logo.png),
 *   sobre el oscuro de su web (#1B272E).
 * - Happy Art: su logotipo completo (símbolo y nombre) sobre el crema de su web (#F7F6F2); el símbolo dorado
 *   está en happyart.com.pe (wp-content/uploads/2024/08/logo3.png).
 */
export const MARCAS: {
  slug: "maintech" | "aurore" | "villacer" | "happyart";
  cliente: string;
  logo: string;
  fondo: string;
  /** una lámina ya diseñada (se pinta a sangre) o el logotipo sobre su color */
  lamina?: string;
  /** ancho del logotipo dentro de la lámina y la proporción de su archivo */
  ancho: string;
  proporcion: string;
  alt: AltPorIdioma;
}[] = [
  {
    slug: "maintech",
    cliente: "MainTech",
    logo: "/images/proyects/maintech/mt-logo.png",
    // su lámina de identidad, del manual entregado (proyects/maintech/mt-identidad.jpg)
    lamina: "/images/proyects/maintech/mt-identidad.jpg",
    fondo: "#1B116A",
    ancho: "72%",
    proporcion: "1584 / 324",
    alt: {
      es: "La identidad de MainTech: el símbolo de bloques y la palabra MainTech sobre índigo",
      en: "MainTech's identity: the block symbol and the wordmark on indigo",
      pt: "A identidade da MainTech: o símbolo de blocos e a palavra MainTech sobre índigo",
    },
  },
  {
    slug: "aurore",
    cliente: "Aurore",
    logo: "/images/proyects/aurore/av-logo.png",
    fondo: "#F1EBE1",
    ancho: "52%",
    proporcion: "1200 / 857",
    alt: {
      es: "El logotipo de Aurore: el monograma «A» sobre la palabra AURORE",
      en: "Aurore's logotype: the «A» monogram over the word AURORE",
      pt: "O logotipo da Aurore: o monograma «A» sobre a palavra AURORE",
    },
  },
  {
    slug: "villacer",
    cliente: "Villacer",
    logo: "/images/servicios/marca/logo-villacer.png",
    fondo: "#1B272E",
    ancho: "76%",
    proporcion: "926 / 192",
    alt: {
      es: "El logotipo de Villacer con su lema: «Equipamos tu visión, construimos tu futuro»",
      en: "The Villacer logo with its tagline: «Equipamos tu visión, construimos tu futuro»",
      pt: "O logotipo da Villacer com o lema: «Equipamos tu visión, construimos tu futuro»",
    },
  },
  {
    slug: "happyart",
    cliente: "Happy Art",
    // su logotipo completo, símbolo y nombre (el de la presentación de clientes de Axium)
    logo: "/images/servicios/marca/logo-happyart-completo.png",
    fondo: "#F7F6F2",
    ancho: "38%",
    proporcion: "386 / 246",
    alt: {
      es: "El logotipo de Happy Art: la mariposa de trazo continuo sobre la palabra Happy Art",
      en: "The Happy Art logo: the one-line butterfly over the words Happy Art",
      pt: "O logotipo da Happy Art: a borboleta de traço contínuo sobre as palavras Happy Art",
    },
  },
];

/** Las otras marcas que hicimos, solo como enlace a su caso */
export const OTRAS_MARCAS = [{ slug: "alyer", cliente: "Alyer" }];
