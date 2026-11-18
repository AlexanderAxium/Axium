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

/**
 * Contenido para redes: un celular apoyado en un sillón con la publicación c09-1 de Aurore («Tu perfume,
 * según el momento») en una pantalla de Instagram armada con sus piezas reales. Escena: OpenAI,
 * gpt-image-2.5-flare con la pantalla como referencia (sillon-aurore.txt, opción 1, textos revisados a
 * tamaño real), en ~/Documents/CLAUDE/marketing/web-heroes/marca/.
 */
export const SILLON = "/images/servicios/marca/redes-sillon-aurore.webp";

/**
 * Así se ven: piezas reales sin montos ni precios: del feed v5 de Rematch y posts publicados de
 * @axiumsac. No va la del vídeo (Rematch 02), ni la del héroe (Rematch 08), ni las tres de Meta Ads.
 */
export const PIEZAS_REDES: { src: string; alt: AltPorIdioma }[] = [
  {
    src: "/images/servicios/marca/rematch-05.jpg",
    alt: {
      es: "Pieza de Rematch: «Asistencia con un escaneo.»",
      en: "Rematch post: «Attendance with one scan.»",
      pt: "Peça da Rematch: «Presença com um escaneamento.»",
    },
  },
  {
    src: "/images/servicios/marca/axium-05.jpg",
    alt: {
      es: "Pieza de Axium: «5 errores que te descuadran la caja»",
      en: "Axium post: «5 mistakes that throw off your till»",
      pt: "Peça da Axium: «5 erros que desequilibram o caixa»",
    },
  },
  {
    src: "/images/servicios/marca/rematch-06.jpg",
    alt: {
      es: "Pieza de Rematch: «Dos jugadores, la misma hora.»",
      en: "Rematch post: «Two players, the same time slot.»",
      pt: "Peça da Rematch: «Dois jogadores, o mesmo horário.»",
    },
  },
  {
    src: "/images/servicios/marca/axium-04.jpg",
    alt: {
      es: "Pieza de Axium: «3 formas de que tus clientes no falten a su cita»",
      en: "Axium post: «3 ways to keep your clients from missing their appointment»",
      pt: "Peça da Axium: «3 formas de seus clientes não faltarem ao horário»",
    },
  },
  {
    src: "/images/servicios/marca/rematch-09.jpg",
    alt: {
      es: "Pieza de Rematch: «Hora valle»",
      en: "Rematch post: «Off-peak hour»",
      pt: "Peça da Rematch: «Horário vale»",
    },
  },
  {
    src: "/images/servicios/marca/axium-07.jpg",
    alt: {
      es: "Pieza de Axium: «6 cosas que tu negocio debe dejar listas antes de las fiestas»",
      en: "Axium post: «6 things your business should have ready before the holidays»",
      pt: "Peça da Axium: «6 coisas que seu negócio deve deixar prontas antes das festas»",
    },
  },
];

/** Meta Ads: tres posts publicados de Axium flotando en fila sobre el azul, como una tanda de anuncios */
export const PIEZAS_META = [
  "/images/servicios/marca/axium-08.jpg",
  "/images/servicios/marca/axium-10.jpg",
  "/images/servicios/marca/axium-11.jpg",
];

/** Identidad de marca: tres piezas reales en una retícula (Alyer con su nombre, Rematch y MainTech) */
export const LAMINAS_MARCA: { src: string; alt: AltPorIdioma }[] = [
  {
    src: "/images/proyects/alyer/al-portada.jpg",
    alt: {
      es: "El logotipo de Alyer: el símbolo rojo y la palabra ALYER sobre negro",
      en: "Alyer's logo: the red symbol and the word ALYER on black",
      pt: "O logotipo da Alyer: o símbolo vermelho e a palavra ALYER sobre preto",
    },
  },
  {
    src: "/images/proyects/rematch/rm-manual-logo.jpg",
    alt: {
      es: "Lámina del manual de Rematch con su logotipo principal, el secundario y el ícono",
      en: "A Rematch manual page with its main logo, secondary logo and icon",
      pt: "Lâmina do manual da Rematch com o logotipo principal, o secundário e o ícone",
    },
  },
  {
    src: "/images/proyects/maintech/mt-casco-banco.jpg",
    alt: {
      es: "Un casco de seguridad con la marca de MainTech",
      en: "A safety helmet with the MainTech brand",
      pt: "Um capacete de segurança com a marca da MainTech",
    },
  },
];

/** Las marcas que hicimos, cada una a su caso (Happy Art y Villacer solo como enlace: no hay piezas de marca para mostrar) */
export const MARCAS = [
  { slug: "alyer", cliente: "Alyer" },
  { slug: "maintech", cliente: "MainTech" },
  { slug: "aurore", cliente: "Aurore" },
  { slug: "rematch", cliente: "Rematch" },
  { slug: "happyart", cliente: "Happy Art" },
  { slug: "villacer", cliente: "Villacer" },
];
