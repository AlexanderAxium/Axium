"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
  Tile,
} from "~/components/axium/case-producto/case-band";
import {
  Aparece,
  CaseProducto,
  type CaseProductoProps,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseStrip,
  PageTour,
  SwapOnView,
} from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { SameScent } from "./SameScent";

/**
 * Aurore (aurore.com.pe), third version of the page (2026-12-25). It follows one perfume from the 2 ml of a
 * sample to the bottle, because that is what the shop solves: nobody buys a perfume without smelling it.
 * Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Where every picture comes from:
 *  - Interface: live captures of aurore.com.pe, 2026-12-25, untouched (only the WhatsApp button was hidden).
 *    Sizes and prices of Xerjoff Erba Pura are the ones published that day.
 *  - The covers of the site: Axium made the scene, the light and the framing; the bottles belong to each house.
 *  - The atomizer among flowers: the picture of the samples section of the site.
 *  - The wrist: a stock photo (Unsplash, Yogandha Oils), only resized.
 *  - The number of perfumes changes every month: write «more than 200», never the exact one.
 *  - No sales figures: we do not have them.
 */

const IMG = "/images/proyects/aurore/case";

const INK = "#1B1A17";
const SAGE = "#8A9A7B";
const SAND = "#E6C8AC";
/** The palette of Aurore, with its names. */
const CLIENT_COLORS = {
  "--client-ink": INK,
  "--client-sage": SAGE,
  "--client-sand": SAND,
  "--client-cream": "#F5E5CB",
  "--client-bone": "#FBFAF7",
} as CSSProperties;

const PALETTE = [
  "bg-(--client-ink)",
  "bg-(--client-sage)",
  "bg-(--client-sand)",
  "bg-(--client-cream)",
  "bg-(--client-bone)",
];

/** One perfume, Xerjoff Erba Pura, in four of the sizes sold on the same page. */
const SIZES = [
  { ml: 2, price: "S/ 45" },
  { ml: 5, price: "S/ 105" },
  { ml: 10, price: "S/ 205" },
  { ml: 100, price: "S/ 804" },
] as const;

const COVERS = [
  "amouage",
  "babycat",
  "gaultier",
  "clive",
  "arabic",
  "valentino",
  "niche",
  "invictus",
];

type Text = { title: string; body: string; alt: string };

type Copy = {
  titulo: string;
  meta: CaseProductoProps["meta"];
  heroeAlt: string;
  challenge: { title: string; body: string };
  scent: {
    title: string;
    body: string;
    alt: string;
    /** In the order of SIZES. */
    uses: [string, string, string, string];
  };
  sample: { title: string; body: string; photo: string; list: string };
  store: {
    title: string;
    body: string;
    home: Text;
    note: Text;
    house: Text;
  };
  covers: {
    title: string;
    body: string;
    label: string;
    /** In the order of COVERS. */
    items: Text[];
  };
  brand: {
    title: string;
    body: string;
    logo: string;
    atomizer: string;
    palette: [string, string, string, string, string];
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una perfumería donde se prueba antes de comprar el frasco",
    meta: {
      tipologia: ["Tipología", ["Marca", "Tienda online"]],
      industria: ["Industria", "Perfumería"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Identidad de marca",
          "Dirección de arte",
          "Diseño UX/UI",
          "Desarrollo web",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Logotipo y monograma",
          "Paleta y tipografía",
          "Portadas de la web",
          "Tienda online",
        ],
      ],
      vivo: ["En vivo", "aurore.com.pe", "https://aurore.com.pe"],
    },
    heroeAlt:
      "Tres frascos de Argos sobre mármol y agua, junto a una columna y una concha: una de las portadas de aurore.com.pe",
    challenge: {
      title: "El reto",
      body: "Comprar un perfume por internet es comprarlo sin olerlo, y un frasco puede pasar los S/ 800. Aurore, además, empezaba de cero: sin logotipo, sin colores y sin tienda.",
    },
    scent: {
      title: "El mismo perfume, de 2 a 100 ml",
      body: "Xerjoff Erba Pura, a escala: la pantalla entera es el frasco. Todas las medidas se eligen en la misma página.",
      alt: "La ficha de Xerjoff Erba Pura en aurore.com.pe: el frasco turquesa, su concentración y su familia olfativa",
      uses: [
        "Lo justo para probarlo en la piel.",
        "Para usarlo varios días y decidir con calma.",
        "Para llevarlo contigo.",
        "Y si es el tuyo, el frasco.",
      ],
    },
    sample: {
      title: "Primero en la muñeca",
      body: "Los decants llegan en atomizador, de 1 a 10 ml. En su catálogo cada perfume muestra todas las medidas con su precio, sin abrir la ficha.",
      photo:
        "Una persona se aplica en la muñeca una muestra de perfume de un frasquito de vidrio",
      list: "El catálogo de decants de nicho: Roja Elysium, BDK Gris Charnel y Bon Parfumeur 502, cada uno con sus medidas y precios",
    },
    store: {
      title: "Se llega por la nota, por la casa o por la portada",
      body: "Pocos recuerdan el nombre exacto de un perfume. La tienda se recorre por lo que sí se recuerda.",
      home: {
        title: "Una portada para pasear",
        body: "Colecciones, novedades, decants y ofertas, cada una con su propia luz.",
        alt: "La portada completa de aurore.com.pe, bajando sola: la campaña de Argos, las colecciones, lo más nuevo y los decants",
      },
      note: {
        title: "Por nota",
        body: "Se toca la mandarina y quedan los perfumes que la llevan.",
        alt: "Los filtros de aurore.com.pe con la nota mandarina elegida y, después, los 31 perfumes que la llevan",
      },
      house: {
        title: "Por casa",
        body: "Árabes, de diseñador y de nicho, con cuántos perfumes hay de cada una.",
        alt: "La página de marcas de aurore.com.pe: las casas árabes, de diseñador y de nicho, con el número de perfumes de cada una",
      },
    },
    covers: {
      title: "Cada casa, en su propia escena",
      body: "Hicimos doce portadas para la web. El frasco es de la casa; la escena, la luz y el encuadre son nuestros.",
      label: "Portadas de aurore.com.pe",
      items: [
        {
          title: "Amouage",
          body: "Piedra blanca, bruma y tela salvia",
          alt: "Dos frascos de Amouage, verde y blanco, sobre una piedra clara entre bruma",
        },
        {
          title: "Yves Saint Laurent, Babycat",
          body: "Vainilla y sol de tarde",
          alt: "El frasco ámbar de Babycat entre vainas y flores de vainilla",
        },
        {
          title: "Jean Paul Gaultier",
          body: "Tres torsos y sus sombras de color",
          alt: "Tres frascos de Jean Paul Gaultier, negro, verde y azul, sobre una superficie negra",
        },
        {
          title: "Clive Christian",
          body: "Ámbar que gotea sobre blanco",
          alt: "Dos frascos negros de Clive Christian sobre un pedestal blanco con ámbar derretido",
        },
        {
          title: "Perfumes árabes",
          body: "Especias en penumbra",
          alt: "Cuatro perfumes árabes sobre piedra oscura, con canela y especias",
        },
        {
          title: "Valentino",
          body: "Una cueva, agua y pétalos en el aire",
          alt: "Un frasco de Valentino inclinado sobre una roca mojada, con pétalos flotando",
        },
        {
          title: "Alta perfumería",
          body: "Terciopelo verde junto a la ventana",
          alt: "Cuatro perfumes de nicho sobre terciopelo verde, con una franja de sol",
        },
        {
          title: "Paco Rabanne, Invictus",
          body: "Trofeos sobre roca volcánica",
          alt: "Cuatro frascos de Invictus con forma de trofeo sobre una roca oscura",
        },
      ],
    },
    brand: {
      title: "La marca, desde cero",
      body: "La A termina en un trazo de pluma. Se lee igual en la cabecera de la tienda que grabada en un atomizador de pocos mililitros.",
      logo: "El logotipo de Aurore en blanco sobre salvia: una A con un trazo de pluma y el nombre debajo",
      atomizer:
        "Un atomizador de decants con el logotipo de Aurore, entre flores blancas, hojas y agua",
      palette: ["Tinta", "Salvia", "Arena", "Crema", "Hueso"],
    },
    cta: {
      titulo: "¿Tu marca también empieza de cero?",
      texto:
        "Hacemos la identidad, las imágenes y la tienda con un mismo equipo, como en Aurore.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Aurore vende en aurore.com.pe, sobre Vendiq, con su marca, sus portadas y envíos a todo el Perú.",
      cifras: [
        {
          valor: "+200",
          texto: "perfumes en línea: árabes, de diseñador y de nicho",
        },
        { valor: "+30", texto: "casas, cada una con su página" },
        { valor: "12", texto: "portadas creadas para la web" },
      ],
    },
    nextTagline:
      "La plataforma donde corre Aurore: tienda online, caja, stock y facturación SUNAT",
  },
  en: {
    titulo: "A perfume shop where you try it before buying the bottle",
    meta: {
      tipologia: ["Typology", ["Brand", "Online store"]],
      industria: ["Industry", "Perfumery"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["Brand identity", "Art direction", "UX/UI design", "Web development"],
      ],
      entregables: [
        "Deliverables",
        [
          "Logo and monogram",
          "Palette and typography",
          "Website covers",
          "Online store",
        ],
      ],
      vivo: ["Live", "aurore.com.pe", "https://aurore.com.pe"],
    },
    heroeAlt:
      "Three Argos bottles on marble and water, next to a column and a shell: one of the covers of aurore.com.pe",
    challenge: {
      title: "The challenge",
      body: "Buying a perfume online means buying it without smelling it, and a bottle can cost more than S/ 800. Aurore was also starting from zero: no logo, no colors and no store.",
    },
    scent: {
      title: "The same perfume, from 2 to 100 ml",
      body: "Xerjoff Erba Pura, to scale: the whole screen is the bottle. Every size is chosen on the same page.",
      alt: "The page of Xerjoff Erba Pura on aurore.com.pe: the turquoise bottle, its concentration and its olfactory family",
      uses: [
        "Just enough to try it on your skin.",
        "To wear it for a few days and decide without hurry.",
        "To carry it with you.",
        "And if it is the one, the bottle.",
      ],
    },
    sample: {
      title: "First, on the wrist",
      body: "Decants come in an atomizer, from 1 to 10 ml. In their catalog every perfume shows all its sizes and prices, without opening its page.",
      photo:
        "Someone applies a perfume sample on their wrist from a small glass vial",
      list: "The catalog of niche decants: Roja Elysium, BDK Gris Charnel and Bon Parfumeur 502, each with its sizes and prices",
    },
    store: {
      title: "You arrive by note, by house or by the home page",
      body: "Few people remember the exact name of a perfume. The store is browsed by what they do remember.",
      home: {
        title: "A home page to stroll through",
        body: "Collections, new arrivals, decants and offers, each in its own light.",
        alt: "The full home page of aurore.com.pe, scrolling by itself: the Argos campaign, the collections, the new arrivals and the decants",
      },
      note: {
        title: "By note",
        body: "Tap mandarin and only the perfumes that carry it remain.",
        alt: "The filters of aurore.com.pe with the mandarin note chosen and, after that, the 31 perfumes that carry it",
      },
      house: {
        title: "By house",
        body: "Arabic, designer and niche, with how many perfumes there are of each.",
        alt: "The brands page of aurore.com.pe: Arabic, designer and niche houses, with the number of perfumes of each",
      },
    },
    covers: {
      title: "Every house, in its own scene",
      body: "We made twelve covers for the website. The bottle belongs to the house; the scene, the light and the framing are ours.",
      label: "Covers of aurore.com.pe",
      items: [
        {
          title: "Amouage",
          body: "White stone, mist and sage cloth",
          alt: "Two Amouage bottles, green and white, on a pale stone in the mist",
        },
        {
          title: "Yves Saint Laurent, Babycat",
          body: "Vanilla and afternoon sun",
          alt: "The amber bottle of Babycat among vanilla pods and flowers",
        },
        {
          title: "Jean Paul Gaultier",
          body: "Three torsos and their colored shadows",
          alt: "Three Jean Paul Gaultier bottles, black, green and blue, on a black surface",
        },
        {
          title: "Clive Christian",
          body: "Amber dripping over white",
          alt: "Two black Clive Christian bottles on a white pedestal with melted amber",
        },
        {
          title: "Arabic perfumes",
          body: "Spices in the half-light",
          alt: "Four Arabic perfumes on dark stone, with cinnamon and spices",
        },
        {
          title: "Valentino",
          body: "A cave, water and petals in the air",
          alt: "A Valentino bottle leaning on a wet rock, with floating petals",
        },
        {
          title: "Fine perfumery",
          body: "Green velvet by the window",
          alt: "Four niche perfumes on green velvet, with a strip of sunlight",
        },
        {
          title: "Paco Rabanne, Invictus",
          body: "Trophies on volcanic rock",
          alt: "Four trophy-shaped Invictus bottles on a dark rock",
        },
      ],
    },
    brand: {
      title: "The brand, from zero",
      body: "The A ends in a pen stroke. It reads the same in the header of the store as it does on an atomizer of a few milliliters.",
      logo: "The Aurore logo in white on sage: an A with a pen stroke and the name below",
      atomizer:
        "A decant atomizer with the Aurore logo, among white flowers, leaves and water",
      palette: ["Ink", "Sage", "Sand", "Cream", "Bone"],
    },
    cta: {
      titulo: "Is your brand starting from zero too?",
      texto:
        "We make the identity, the images and the store with a single team, as we did for Aurore.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Aurore sells at aurore.com.pe, on Vendiq, with its own brand, its covers and shipping across Peru.",
      cifras: [
        {
          valor: "+200",
          texto: "perfumes online: Arabic, designer and niche",
        },
        { valor: "+30", texto: "houses, each with its own page" },
        { valor: "12", texto: "covers created for the website" },
      ],
    },
    nextTagline:
      "The platform Aurore runs on: online store, till, stock and SUNAT invoicing",
  },
  pt: {
    titulo: "Uma perfumaria onde se experimenta antes de comprar o frasco",
    meta: {
      tipologia: ["Tipologia", ["Marca", "Loja online"]],
      industria: ["Setor", "Perfumaria"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Identidade de marca",
          "Direção de arte",
          "Design UX/UI",
          "Desenvolvimento web",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Logotipo e monograma",
          "Paleta e tipografia",
          "Capas do site",
          "Loja online",
        ],
      ],
      vivo: ["Ao vivo", "aurore.com.pe", "https://aurore.com.pe"],
    },
    heroeAlt:
      "Três frascos de Argos sobre mármore e água, ao lado de uma coluna e uma concha: uma das capas de aurore.com.pe",
    challenge: {
      title: "O desafio",
      body: "Comprar um perfume pela internet é comprá-lo sem sentir o cheiro, e um frasco pode passar de S/ 800. A Aurore, além disso, começava do zero: sem logotipo, sem cores e sem loja.",
    },
    scent: {
      title: "O mesmo perfume, de 2 a 100 ml",
      body: "Xerjoff Erba Pura, em escala: a tela inteira é o frasco. Todos os tamanhos são escolhidos na mesma página.",
      alt: "A página do Xerjoff Erba Pura em aurore.com.pe: o frasco turquesa, a concentração e a família olfativa",
      uses: [
        "O suficiente para experimentar na pele.",
        "Para usar vários dias e decidir com calma.",
        "Para levar com você.",
        "E se for o seu, o frasco.",
      ],
    },
    sample: {
      title: "Primeiro, no pulso",
      body: "Os decants chegam em atomizador, de 1 a 10 ml. No catálogo deles, cada perfume mostra todos os tamanhos com o preço, sem abrir a página.",
      photo:
        "Uma pessoa aplica no pulso uma amostra de perfume de um frasquinho de vidro",
      list: "O catálogo de decants de nicho: Roja Elysium, BDK Gris Charnel e Bon Parfumeur 502, cada um com seus tamanhos e preços",
    },
    store: {
      title: "Chega-se pela nota, pela casa ou pela capa",
      body: "Poucos lembram o nome exato de um perfume. A loja se percorre pelo que se lembra.",
      home: {
        title: "Uma página inicial para passear",
        body: "Coleções, novidades, decants e ofertas, cada uma com a sua luz.",
        alt: "A página inicial completa de aurore.com.pe, descendo sozinha: a campanha de Argos, as coleções, as novidades e os decants",
      },
      note: {
        title: "Pela nota",
        body: "Toca-se na tangerina e ficam os perfumes que a levam.",
        alt: "Os filtros de aurore.com.pe com a nota tangerina escolhida e, depois, os 31 perfumes que a levam",
      },
      house: {
        title: "Pela casa",
        body: "Árabes, de designer e de nicho, com quantos perfumes há de cada uma.",
        alt: "A página de marcas de aurore.com.pe: as casas árabes, de designer e de nicho, com o número de perfumes de cada uma",
      },
    },
    covers: {
      title: "Cada casa, em sua própria cena",
      body: "Fizemos doze capas para o site. O frasco é da casa; a cena, a luz e o enquadramento são nossos.",
      label: "Capas de aurore.com.pe",
      items: [
        {
          title: "Amouage",
          body: "Pedra branca, névoa e tecido sálvia",
          alt: "Dois frascos de Amouage, verde e branco, sobre uma pedra clara entre a névoa",
        },
        {
          title: "Yves Saint Laurent, Babycat",
          body: "Baunilha e sol da tarde",
          alt: "O frasco âmbar de Babycat entre favas e flores de baunilha",
        },
        {
          title: "Jean Paul Gaultier",
          body: "Três torsos e suas sombras coloridas",
          alt: "Três frascos de Jean Paul Gaultier, preto, verde e azul, sobre uma superfície preta",
        },
        {
          title: "Clive Christian",
          body: "Âmbar que goteja sobre branco",
          alt: "Dois frascos pretos de Clive Christian sobre um pedestal branco com âmbar derretido",
        },
        {
          title: "Perfumes árabes",
          body: "Especiarias na penumbra",
          alt: "Quatro perfumes árabes sobre pedra escura, com canela e especiarias",
        },
        {
          title: "Valentino",
          body: "Uma caverna, água e pétalas no ar",
          alt: "Um frasco de Valentino inclinado sobre uma rocha molhada, com pétalas flutuando",
        },
        {
          title: "Alta perfumaria",
          body: "Veludo verde junto à janela",
          alt: "Quatro perfumes de nicho sobre veludo verde, com uma faixa de sol",
        },
        {
          title: "Paco Rabanne, Invictus",
          body: "Troféus sobre rocha vulcânica",
          alt: "Quatro frascos de Invictus em forma de troféu sobre uma rocha escura",
        },
      ],
    },
    brand: {
      title: "A marca, do zero",
      body: "O A termina em um traço de pena. Lê-se igual no topo da loja e em um atomizador de poucos mililitros.",
      logo: "O logotipo da Aurore em branco sobre sálvia: um A com um traço de pena e o nome abaixo",
      atomizer:
        "Um atomizador de decants com o logotipo da Aurore, entre flores brancas, folhas e água",
      palette: ["Tinta", "Sálvia", "Areia", "Creme", "Osso"],
    },
    cta: {
      titulo: "Sua marca também começa do zero?",
      texto:
        "Fazemos a identidade, as imagens e a loja com uma só equipe, como na Aurore.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "A Aurore vende em aurore.com.pe, sobre o Vendiq, com a sua marca, as suas capas e envios para todo o Peru.",
      cifras: [
        {
          valor: "+200",
          texto: "perfumes online: árabes, de designer e de nicho",
        },
        { valor: "+30", texto: "casas, cada uma com a sua página" },
        { valor: "12", texto: "capas criadas para o site" },
      ],
    },
    nextTagline:
      "A plataforma onde a Aurore funciona: loja online, caixa, estoque e notas SUNAT",
  },
};

/** The try-it-first section: it starts on the colour that filled the screen in the scene above. */
function Sample({ c }: { c: Copy["sample"] }) {
  return (
    <Band tone="light" className="bg-(--client-sand)">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-7">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[3/2] lg:aspect-auto lg:h-full">
            <Image
              src={`${IMG}/photo-wrist.jpg`}
              alt={c.photo}
              fill
              quality={90}
              sizes="(min-width: 1024px) 60vw, 150vw"
              className="object-cover object-[58%_50%]"
            />
          </div>
        </Aparece>
        <div className="lg:col-span-4 lg:col-start-9">
          <Heading tone="light" title={c.title} body={c.body} />
          <Aparece className="mt-10">
            <Image
              src={`${IMG}/ui-decants.webp`}
              alt={c.list}
              width={1098}
              height={1470}
              quality={90}
              sizes="(min-width: 1024px) 28vw, 92vw"
              className="h-auto w-full rounded-card shadow-piece"
            />
          </Aparece>
        </div>
      </div>
    </Band>
  );
}

function Store({ c }: { c: Copy["store"] }) {
  const phone = "absolute inset-x-6 top-0 bottom-0 mx-auto max-w-80";
  const screen = "rounded-t-4xl shadow-piece";
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6">
        <Tile
          {...c.home}
          soft="text-ink/75"
          className="bg-(--client-cream) md:col-span-2"
        >
          <div className="relative mx-6 h-120 md:mx-10 md:h-150">
            <PageTour
              src={`${IMG}/ui-home.webp`}
              alt={c.home.alt}
              width={1600}
              height={7297}
              className="absolute inset-0 rounded-t-xl shadow-piece max-md:hidden"
            />
            <PageTour
              src={`${IMG}/ui-home-phone.webp`}
              alt={c.home.alt}
              width={640}
              height={12368}
              className={`${phone} ${screen} md:hidden`}
            />
          </div>
        </Tile>
        <Tile
          {...c.note}
          soft="text-ink/75"
          className="bg-(--client-bone) ring-1 ring-ink/10 ring-inset"
        >
          <div className="relative mt-auto h-140">
            <SwapOnView
              before={`${IMG}/ui-note-filter.webp`}
              after={`${IMG}/ui-note-results.webp`}
              alt={c.note.alt}
              sizes="20rem"
              className={`${phone} overflow-hidden ${screen}`}
              crop="object-bottom"
            />
          </div>
        </Tile>
        <Tile
          {...c.house}
          soft="text-white/75"
          className="bg-(--client-ink) text-white"
        >
          <div className="relative mt-auto h-140">
            <div className={`${phone} overflow-hidden ${screen}`}>
              <Image
                src={`${IMG}/ui-houses.webp`}
                alt={c.house.alt}
                fill
                quality={90}
                sizes="20rem"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Tile>
      </div>
    </Band>
  );
}

function Covers({ c }: { c: Copy["covers"] }) {
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          label={c.label}
          items={c.items.map((item, i) => ({
            ...item,
            src: `${IMG}/cover-${COVERS[i]}.jpg`,
          }))}
        />
      </div>
    </Band>
  );
}

function Brand({ c }: { c: Copy["brand"] }) {
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-12">
        <Aparece className="lg:col-span-7">
          <div className="grid aspect-[4/3] h-full w-full place-items-center rounded-card bg-(--client-sage) lg:aspect-auto">
            <Image
              src={`${IMG}/logo-white.png`}
              alt={c.logo}
              width={1200}
              height={857}
              sizes="(min-width: 1024px) 28vw, 60vw"
              className="h-auto w-[56%]"
            />
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Image
              src={`${IMG}/brand-atomizer.jpg`}
              alt={c.atomizer}
              fill
              quality={90}
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
            />
          </div>
        </Aparece>
        <Aparece className="lg:col-span-12">
          <ul className="flex h-44 overflow-hidden rounded-card border border-ink/10 md:h-56">
            {c.palette.map((name, i) => (
              <li
                key={name}
                className={`flex grow items-end p-3 text-caption first:grow-3 first:text-white md:p-6 md:text-copy ${PALETTE[i]}`}
              >
                {name}
              </li>
            ))}
          </ul>
        </Aparece>
      </div>
    </Band>
  );
}

export default function AuroreContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];
  const [first, second, third, bottle] = SIZES.map((size, i) => ({
    ...size,
    use: c.scent.uses[i] ?? "",
    bottle: `${IMG}/ui-perfume-${size.ml}ml.webp`,
    selector: `${IMG}/ui-choose-${size.ml}ml.webp`,
  }));

  return (
    <>
      <CaseProducto
        fondo={INK}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/logo-white.png`,
          width: 1200,
          height: 857,
          alt: "Aurore",
        }}
        heroe={{
          src: `${IMG}/hero-argos.jpg`,
          srcMovil: `${IMG}/hero-argos-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          {first && second && third && bottle ? (
            <SameScent
              title={c.scent.title}
              body={c.scent.body}
              sizes={[first, second, third, bottle]}
              alt={c.scent.alt}
            />
          ) : null}
          <Sample c={c.sample} />
          <Store c={c.store} />
          <Covers c={c.covers} />
          <Brand c={c.brand} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        // White text goes on the first one: the sage of the brand, darker
        accent={{
          base: `color-mix(in srgb, ${SAGE} 70%, ${INK})`,
          dark: SAND,
          deep: INK,
        }}
        next={{
          name: "Vendiq",
          tagline: c.nextTagline,
          href: "/casos-de-exito/vendiq",
          image: "/images/proyects/vendiq/hero-windows.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="aurore" />
        <CaseContactCTA />
      </div>
    </>
  );
}
