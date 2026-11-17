/**
 * La página de Marca y crecimiento rediseñada (2026-11-17) con superside.com/social-media-creative de
 * referencia (Alexander: «me gusta mucho»). Lo que no se traduce: cada imagen con su alt por idioma.
 * Todo es trabajo real de Axium: láminas de los manuales entregados (Alyer, MainTech, Aurore, Rematch),
 * aplicaciones de marca, piezas de los feeds de Instagram que diseñamos (Rematch, Aurore, Axium) y los
 * casos publicados. Lo único generado con IA es la escena del vídeo del héroe (la piedra y la luz). Los
 * textos visibles van en
 * locales/<l>/services.json → paginas.marca (y su bloque v2).
 */

import type { AltPorIdioma } from "~/lib/alt";

type Img = { src: string; alt: AltPorIdioma; encuadre?: string };

/** El vídeo del héroe: un celular sobre piedra que recorre piezas reales de tres marcas (10 s, en bucle) */
export const VIDEO_MARCA = {
  mp4: "/images/servicios/marca-celular/marca-celular.mp4",
  webm: "/images/servicios/marca-celular/marca-celular.webm",
  /** el de 720 px, para pantallas angostas */
  mp4Chico: "/images/servicios/marca-celular/marca-celular-720.mp4",
  poster: "/images/servicios/marca-celular/marca-celular-poster.jpg",
};

/** Identidad visual: dos láminas del manual de cada marca (en Alyer, su símbolo; en las otras, paleta y tipografía) */
export const IDENTIDADES: {
  marca: string;
  caso?: string;
  laminas: [Img, Img];
}[] = [
  {
    marca: "Alyer",
    caso: "alyer",
    laminas: [
      {
        src: "/images/proyects/alyer/al-simbolo-origen.jpg",
        alt: {
          es: "El origen del símbolo de Alyer: de la «A» a la «A» fragmentada y orientada a la derecha",
          en: "The origin of Alyer's symbol: from the A to the fragmented A facing right",
          pt: "A origem do símbolo da Alyer: do «A» ao «A» fragmentado e orientado à direita",
        },
      },
      {
        src: "/images/proyects/alyer/al-variantes.jpg",
        alt: {
          es: "Las variantes de color del logotipo y del símbolo de Alyer",
          en: "The colour variants of Alyer's logotype and symbol",
          pt: "As variantes de cor do logotipo e do símbolo da Alyer",
        },
      },
    ],
  },
  {
    marca: "MainTech",
    caso: "maintech",
    laminas: [
      {
        src: "/images/proyects/maintech/mt-paleta.jpg",
        alt: {
          es: "La paleta de MainTech: índigo, cian, rosa, tinta y su degradado de marca",
          en: "MainTech's palette: indigo, cyan, pink, ink and its brand gradient",
          pt: "A paleta da MainTech: índigo, ciano, rosa, tinta e o degradê da marca",
        },
      },
      {
        src: "/images/proyects/maintech/mt-tipografia.jpg",
        alt: {
          es: "La tipografía de MainTech: Orbitron para titulares y Poppins para el texto",
          en: "MainTech's typography: Orbitron for headings and Poppins for text",
          pt: "A tipografia da MainTech: Orbitron para títulos e Poppins para o texto",
        },
      },
    ],
  },
  {
    marca: "Aurore",
    caso: "aurore",
    laminas: [
      {
        src: "/images/proyects/aurore/av-paleta.jpg",
        alt: {
          es: "La paleta de Aurore y los cuatro colores de las puertas de su catálogo",
          en: "Aurore's palette and the four colours of its catalogue doors",
          pt: "A paleta da Aurore e as quatro cores das portas do catálogo",
        },
      },
      {
        src: "/images/proyects/aurore/av-tipografia.jpg",
        alt: {
          es: "La tipografía de Aurore: Sainte Colombe y Avenir",
          en: "Aurore's typography: Sainte Colombe and Avenir",
          pt: "A tipografia da Aurore: Sainte Colombe e Avenir",
        },
      },
    ],
  },
  {
    marca: "Rematch",
    caso: "rematch",
    laminas: [
      {
        src: "/images/proyects/rematch/rm-manual-paleta.jpg",
        alt: {
          es: "La paleta del manual de Rematch: lima limón, azul prusia, azul marino, blanco y lima oscuro",
          en: "The Rematch manual palette: lime, Prussian blue, navy, white and dark lime",
          pt: "A paleta do manual da Rematch: lima-limão, azul-prússia, azul-marinho, branco e lima-escuro",
        },
      },
      {
        src: "/images/proyects/rematch/rm-manual-tipografia.jpg",
        alt: {
          es: "La tipografía del manual de Rematch: Loos Condensed y Halyard Display",
          en: "The Rematch manual typography: Loos Condensed and Halyard Display",
          pt: "A tipografia do manual da Rematch: Loos Condensed e Halyard Display",
        },
      },
    ],
  },
];

/** Manual y piezas: aplicaciones reales de tres marcas */
export const PIEZAS: Img[] = [
  {
    src: "/images/proyects/alyer/al-chaleco-plano.jpg",
    alt: {
      es: "El chaleco reflectivo de Alyer con su logotipo",
      en: "Alyer's hi-vis vest with its logotype",
      pt: "O colete refletivo da Alyer com o logotipo",
    },
  },
  {
    src: "/images/proyects/rematch/rm-apl-papeleria.jpg",
    alt: {
      es: "La papelería de Rematch junto a una laptop y una pelota",
      en: "Rematch stationery next to a laptop and a ball",
      pt: "A papelaria da Rematch ao lado de um notebook e uma bola",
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

/** Redes y contenido: seis piezas del feed de Rematch (v5), ninguna con montos de ejemplo */
export const FEED_REMATCH = ["12", "11", "09", "08", "05", "01"].map(
  (n) => `/images/servicios/marca/rematch-${n}.jpg`
);

/** Publicidad: tres piezas publicadas en el Instagram de Axium (@axiumsac), cada una con su objetivo y su llamado */
export const PIEZAS_AXIUM = ["01", "08", "11"].map(
  (n) => `/images/servicios/marca/axium-${n}.jpg`
);

/** Paquete Lanzamiento: la marca, la tienda y una pieza de redes de Aurore */
export const LANZAMIENTO: (Img & { contener?: string; logo?: boolean })[] = [
  {
    src: "/images/proyects/aurore/av-logo.png",
    // el logotipo sobre el crema de su paleta, sin recortar
    contener: "#F1EBE1",
    logo: true,
    alt: {
      es: "El logotipo de Aurore: el monograma «A» sobre la palabra AURORE",
      en: "Aurore's logotype: the «A» monogram over the word AURORE",
      pt: "O logotipo da Aurore: o monograma «A» sobre a palavra AURORE",
    },
  },
  {
    src: "/images/proyects/aurore/av-buscar-tableta.jpg",
    encuadre: "42% center",
    alt: {
      es: "La tienda de Aurore abierta en una tableta, sobre un sillón de lino",
      en: "Aurore's store open on a tablet, on a linen armchair",
      pt: "A loja da Aurore aberta num tablet, sobre uma poltrona de linho",
    },
  },
  {
    src: "/images/servicios/marca/aurore-c09-1.jpg",
    // la pieza entera, con su titular: sobre el mismo crema de su fondo
    contener: "#EEE7DC",
    alt: {
      es: "Una pieza del Instagram de Aurore: «Tu perfume, según el momento»",
      en: "An Aurore Instagram post: «Your perfume, for the moment»",
      pt: "Uma peça do Instagram da Aurore: «Seu perfume, conforme o momento»",
    },
  },
];

/** Las miniaturas de las dos entradas bajo el héroe: una marca por hacer y el feed de cada mes */
export const MINIATURAS = [
  "/images/proyects/alyer/al-simbolo-marca.jpg",
  "/images/servicios/marca/axium-01.jpg",
];

/** Más marcas: los casos publicados con branding (cada texto sale de su ficha) */
export const MAS_MARCAS: {
  slug: string;
  cliente: string;
  portada: string;
  encuadre?: string;
  /** de dónde sale el texto: los casos que ya tenía la página o los nuevos (v2.casosExtra) */
  textos: { clave: "casos" | "v2.casosExtra"; i: number };
}[] = [
  {
    slug: "maintech",
    cliente: "MainTech",
    portada: "/images/proyects/maintech/mt-rotulo.jpg",
    textos: { clave: "casos", i: 0 },
  },
  {
    slug: "aurore",
    cliente: "Aurore",
    // un creativo de su tienda (hecho por Axium), sin la sombra de hojas que ya lleva el vídeo del héroe
    portada: "/images/proyects/aurore/av-portada-argos.jpg",
    textos: { clave: "casos", i: 1 },
  },
  {
    slug: "happyart",
    cliente: "Happy Art",
    portada: "/images/proyects/happyart/happyart-home.jpg",
    textos: { clave: "v2.casosExtra", i: 0 },
  },
  {
    slug: "villacer",
    cliente: "Villacer",
    // la web en la tableta: en la foto del uniforme, el descriptor bajo el logo salía ilegible
    portada: "/images/proyects/villacer/villacer-equipos.jpg",
    encuadre: "28% center",
    textos: { clave: "v2.casosExtra", i: 1 },
  },
];

/**
 * El caso Alyer abre con su camión rotulado (el titular promete una marca que se lee a treinta metros) y
 * el mosaico sigue con el manual, el símbolo, el chaleco, el brochure y las dos líneas de la marca.
 */
export const ALYER_FOTO = {
  src: "/images/proyects/alyer/al-camion.jpg",
  encuadre: "60% center",
};

export const ALYER_MOSAICO: (Img & { ancho: 1 | 2 })[] = [
  {
    src: "/images/proyects/alyer/al-manual.jpg",
    ancho: 2,
    alt: {
      es: "Quince láminas del manual de marca de Alyer Transportes",
      en: "Fifteen pages of the Alyer Transportes brand manual",
      pt: "Quinze lâminas do manual de marca da Alyer Transportes",
    },
  },
  {
    src: "/images/proyects/alyer/al-simbolo-marca.jpg",
    ancho: 1,
    alt: {
      es: "El símbolo de Alyer en blanco y rojo: la «A» fragmentada y orientada a la derecha",
      en: "Alyer's symbol in white and red: the fragmented A, facing right",
      pt: "O símbolo da Alyer em branco e vermelho: o «A» fragmentado e orientado à direita",
    },
  },
  {
    src: "/images/proyects/alyer/al-chaleco-espalda.jpg",
    ancho: 1,
    alt: {
      es: "Un trabajador de espaldas con el chaleco reflectivo de Alyer y la dirección web bajo el logotipo",
      en: "A worker seen from behind in the Alyer hi-vis vest, with the web address under the logotype",
      pt: "Um trabalhador de costas com o colete refletivo da Alyer e o endereço web sob o logotipo",
    },
  },
  {
    src: "/images/proyects/alyer/al-brochure.jpg",
    ancho: 2,
    alt: {
      es: "Páginas del brochure comercial de Alyer Producción",
      en: "Pages of the Alyer Producción commercial brochure",
      pt: "Páginas do brochure comercial da Alyer Producción",
    },
  },
  {
    src: "/images/proyects/alyer/al-marcas.jpg",
    ancho: 2,
    alt: {
      es: "Los logotipos de las dos líneas de Alyer, con el mismo símbolo y solo el descriptor distinto",
      en: "The logotypes of Alyer's two lines, with the same symbol and only the descriptor changing",
      pt: "Os logotipos das duas linhas da Alyer, com o mesmo símbolo e só o descritor diferente",
    },
  },
];
