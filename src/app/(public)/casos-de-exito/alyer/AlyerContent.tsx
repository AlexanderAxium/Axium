"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
} from "~/components/axium/case-producto/case-band";
import {
  Aparece,
  CaseProducto,
  type CaseProductoProps,
} from "~/components/axium/case-producto/case-producto";
import { CaseStrip } from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { LetterToTruck } from "./LetterToTruck";

/**
 * Alyer, second version of the page (2026-12-25). It follows the symbol: from the letter A to the stripes of a
 * trailer, and from there to the manual, the clothes, the two lines of the company and the brochure.
 * Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Where every picture comes from:
 *  - Manual (35 sheets, 2025) and brochure (14 pages, 2026): the files that were delivered.
 *  - Truck, vest, polo shirts, caps and front of the building: the presentation mockups of the job (a catalogue
 *    vehicle or garment with the real design), not photos of finished units. The page says so.
 *  - We did not make alyer.com.pe: there is no link to a live site.
 *  - No figures of the business: we do not have them.
 */

const IMG = "/images/proyects/alyer/case";

const COAL = "#161616";
const RED = "#E32129";
const CLIENT_COLORS = {
  "--client-coal": COAL,
  "--client-red": RED,
  "--client-paper": `color-mix(in srgb, ${COAL} 7%, white)`,
} as CSSProperties;

/** Colours of the two blocks: as a letter, as a symbol and as the photo of the trailer shows them. */
const BLOCKS = {
  first: ["rgb(140, 140, 140)", "rgb(255, 255, 255)", "rgb(16, 16, 16)"],
  second: ["rgb(140, 140, 140)", "rgb(227, 33, 41)", "rgb(167, 33, 54)"],
};

const SHEETS = ["m01", "m09", "m07", "m11", "m13", "m17", "m22", "m28"];
const PAGES = ["b01", "b03", "b09", "b04", "b12", "b05", "b08", "b10"];

type Item = { title: string; body: string; alt: string };

type Copy = {
  titulo: string;
  meta: CaseProductoProps["meta"];
  heroeAlt: string;
  challenge: { title: string; body: string };
  symbol: {
    title: string;
    body: string;
    steps: [string, string, string, string];
    alt: string;
    note: string;
  };
  manual: { title: string; body: string; label: string; items: Item[] };
  wear: {
    title: string;
    body: string;
    polos: string;
    capBlack: string;
    capWhite: string;
    facade: string;
  };
  lines: {
    title: string;
    body: string;
    transport: { alt: string; body: string };
    production: { alt: string; body: string };
  };
  brochure: { title: string; body: string; pages: string[] };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextName: string;
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "La marca de una flota, del símbolo al camión",
    meta: {
      tipologia: ["Tipología", ["Marca", "Editorial"]],
      industria: ["Industria", "Transporte de carga y fabricación metálica"],
      anio: ["Año", "2025 y 2026"],
      servicios: [
        "Servicios",
        [
          "Identidad de marca",
          "Manual de marca",
          "Aplicaciones",
          "Diseño editorial",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Símbolo y logotipo",
          "Manual de 35 láminas",
          "Rotulación de flota",
          "Ropa de trabajo",
          "Brochure",
        ],
      ],
    },
    heroeAlt:
      "Una persona de espaldas con el chaleco reflectivo naranja de Alyer: el logotipo grande entre los hombros",
    challenge: {
      title: "El reto",
      body: "Una marca de transporte pesado se lee de lejos, de costado y en movimiento. Y la de Alyer tenía que firmar dos negocios a la vez: la flota que mueve la carga y el taller que fabrica los semirremolques.",
    },
    symbol: {
      title: "De la letra al camión",
      body: "El símbolo sale de la inicial. La franja del remolque sale del símbolo.",
      steps: [
        "La A de Alyer.",
        "Se inclina y se refleja: ya se mueve.",
        "Quedan dos bloques en punta, hacia adelante.",
        "Estirados, son la franja del camión.",
      ],
      alt: "Un tractocamión rojo con un remolque blanco: a la izquierda, el logotipo de Alyer Transportes; al centro, dos franjas enormes, negra y roja, con la forma del símbolo",
      note: "Mockup de presentación con el diseño real.",
    },
    manual: {
      title: "Treinta y cinco láminas para no improvisar",
      body: "El manual dice cuánto aire necesita el logotipo, sobre qué fondos va y qué no se le hace. Así sale igual en una imprenta que en un taller de rotulado.",
      label: "Láminas del manual de marca de Alyer",
      items: [
        {
          title: "El manual",
          body: "Siete capítulos, del logotipo a las aplicaciones",
          alt: "Portada del manual de marca de Alyer Transportes, con un trabajador delante de un camión rojo",
        },
        {
          title: "Área de seguridad",
          body: "El espacio que nadie puede invadir",
          alt: "Lámina de construcción y área de seguridad del logotipo de Alyer",
        },
        {
          title: "Versiones del símbolo",
          body: "Sobre negro, blanco y rojo",
          alt: "Lámina con cinco versiones del símbolo de Alyer sobre franjas negras, blancas y roja",
        },
        {
          title: "Usos incorrectos",
          body: "No se deforma, no lleva sombras, no cambia de letra",
          alt: "Lámina de usos incorrectos: seis versiones del logotipo tachadas",
        },
        {
          title: "Paleta",
          body: "Un negro, un rojo y cuatro grises",
          alt: "Lámina de la paleta cromática de Alyer: negro, rojo y cuatro grises",
        },
        {
          title: "Sobre fotografía",
          body: "El logotipo en blanco cuando la foto va en rojo",
          alt: "Lámina con el logotipo y el símbolo en blanco sobre dos fotografías teñidas de rojo",
        },
        {
          title: "Tipografías",
          body: "Quadrat Serial en el logotipo y Acumin en lo demás",
          alt: "Lámina de tipografías corporativas: Quadrat Serial y Acumin Variable",
        },
        {
          title: "Ícono de app",
          body: "El símbolo solo, sin la palabra",
          alt: "Lámina del ícono de aplicación: el símbolo de Alyer en la pantalla de un celular",
        },
      ],
    },
    wear: {
      title: "La marca, puesta a trabajar",
      body: "Polos, gorras y fachada. Son los mockups de presentación: prendas de catálogo con el diseño real.",
      polos:
        "Tres polos de Alyer, blanco, negro y rojo, sobre un fondo con las diagonales del símbolo",
      capBlack:
        "Una gorra negra con visera roja y el símbolo de Alyer al frente, sobre una roca junto al mar",
      capWhite:
        "Una gorra blanca con visera roja y el logotipo de Alyer, sobre una roca junto al mar",
      facade:
        "El logotipo de Alyer Transportes, blanco y rojo, en la fachada oscura de un edificio",
    },
    lines: {
      title: "Dos negocios, un solo logotipo",
      body: "Comparten símbolo, nombre y color. Solo cambia la palabra de abajo.",
      transport: {
        alt: "Logotipo de Alyer Transportes",
        body: "Mueve concentrado de mineral, carga peligrosa y carga sobredimensionada por trece ciudades del Perú.",
      },
      production: {
        alt: "Logotipo de Alyer Producción",
        body: "Fabrica los semirremolques, remolques y superestructuras que llevan esa carga.",
      },
    },
    brochure: {
      title: "El brochure de lo que fabrican",
      body: "Catorce páginas con el mapa de operaciones, los tipos de carga y el catálogo de unidades.",
      pages: [
        "Portada del brochure de Alyer Producción, con un camión recortado en las diagonales de la marca",
        "Página de operaciones: el mapa del Perú y las ciudades donde trabaja",
        "Página de semirremolques: cisternas de agua, ácido y melaza, entre otras",
        "Página de concentrado de minerales y materiales peligrosos",
        "Página de superestructuras: semirroquera, roquera, baranda y furgón",
        "Página de carga especial y sobredimensionada y carga a granel",
        "Página de semirremolques: volquetes y furgones",
        "Página de semirremolques: avícola, cigüeña, portacontenedor y plataforma",
      ],
    },
    cta: {
      titulo: "¿Tu marca tiene que verse en la calle?",
      texto:
        "Hacemos el símbolo, el manual y el arte de cada pieza, del uniforme al camión.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Alyer tiene todo para aplicar su marca sin depender de nosotros: los archivos del logotipo, el manual, los artes de la flota y la ropa, y el brochure.",
      cifras: [
        { valor: "35", texto: "láminas en el manual de marca" },
        { valor: "14", texto: "páginas en el brochure de Producción" },
        { valor: "2", texto: "negocios con el mismo logotipo" },
      ],
    },
    nextName: "Sistema de presupuesto",
    nextTagline:
      "El presupuesto y el gasto de una universidad, en un solo sistema",
  },
  en: {
    titulo: "A fleet's brand, from the symbol to the truck",
    meta: {
      tipologia: ["Typology", ["Brand", "Editorial"]],
      industria: ["Industry", "Freight transport and metal fabrication"],
      anio: ["Year", "2025 and 2026"],
      servicios: [
        "Services",
        ["Brand identity", "Brand manual", "Applications", "Editorial design"],
      ],
      entregables: [
        "Deliverables",
        [
          "Symbol and logo",
          "35-sheet manual",
          "Fleet livery",
          "Workwear",
          "Brochure",
        ],
      ],
    },
    heroeAlt:
      "Someone seen from behind in the orange reflective vest of Alyer, with the large logo between the shoulders",
    challenge: {
      title: "The challenge",
      body: "A heavy transport brand is read from afar, from the side and in motion. And Alyer's had to sign two businesses at once: the fleet that moves the cargo and the workshop that builds the semi-trailers.",
    },
    symbol: {
      title: "From the letter to the truck",
      body: "The symbol comes from the initial. The stripes of the trailer come from the symbol.",
      steps: [
        "The A of Alyer.",
        "It leans and it is mirrored: it already moves.",
        "Two pointed blocks remain, facing forward.",
        "Stretched, they are the stripes of the truck.",
      ],
      alt: "A red tractor unit with a white trailer: on the left, the Alyer Transportes logo; in the middle, two huge stripes, black and red, with the shape of the symbol",
      note: "Presentation mockup with the real design.",
    },
    manual: {
      title: "Thirty-five sheets, so nobody improvises",
      body: "The manual says how much air the logo needs, which backgrounds it goes on and what must not be done to it. It comes out the same at a print shop as at a sign workshop.",
      label: "Sheets of the Alyer brand manual",
      items: [
        {
          title: "The manual",
          body: "Seven chapters, from the logo to its applications",
          alt: "Cover of the Alyer Transportes brand manual, with a worker in front of a red truck",
        },
        {
          title: "Clear space",
          body: "The area nobody may invade",
          alt: "Sheet with the construction and clear space of the Alyer logo",
        },
        {
          title: "Versions of the symbol",
          body: "On black, white and red",
          alt: "Sheet with five versions of the Alyer symbol on black, white and red stripes",
        },
        {
          title: "Incorrect uses",
          body: "No distortion, no shadows, no other typeface",
          alt: "Sheet of incorrect uses: six versions of the logo, crossed out",
        },
        {
          title: "Palette",
          body: "One black, one red and four greys",
          alt: "Sheet with the color palette of Alyer: black, red and four greys",
        },
        {
          title: "On photography",
          body: "The logo in white when the photo goes in red",
          alt: "Sheet with the logo and the symbol in white over two photos tinted red",
        },
        {
          title: "Typefaces",
          body: "Quadrat Serial in the logo and Acumin for the rest",
          alt: "Sheet of corporate typefaces: Quadrat Serial and Acumin Variable",
        },
        {
          title: "App icon",
          body: "The symbol alone, without the word",
          alt: "Sheet of the app icon: the Alyer symbol on the screen of a phone",
        },
      ],
    },
    wear: {
      title: "The brand, put to work",
      body: "Polo shirts, caps and the front of the building. They are the presentation mockups: catalogue garments with the real design.",
      polos:
        "Three Alyer polo shirts, white, black and red, over the diagonals of the symbol",
      capBlack:
        "A black cap with a red visor and the Alyer symbol on the front, on a rock by the sea",
      capWhite:
        "A white cap with a red visor and the Alyer logo, on a rock by the sea",
      facade:
        "The Alyer Transportes logo, white and red, on the dark front of a building",
    },
    lines: {
      title: "Two businesses, a single logo",
      body: "They share the symbol, the name and the color. Only the word below changes.",
      transport: {
        alt: "Alyer Transportes logo",
        body: "It hauls mineral concentrate, hazardous cargo and oversize cargo across thirteen cities in Peru.",
      },
      production: {
        alt: "Alyer Producción logo",
        body: "It builds the semi-trailers, trailers and superstructures that carry that cargo.",
      },
    },
    brochure: {
      title: "The brochure of what they build",
      body: "Fourteen pages with the map of operations, the types of cargo and the catalogue of units.",
      pages: [
        "Cover of the Alyer Producción brochure, with a truck cut out in the diagonals of the brand",
        "Operations page: the map of Peru and the cities where they work",
        "Semi-trailers page: water, acid and molasses tankers, among others",
        "Page on mineral concentrate and hazardous materials",
        "Superstructures page: rock bodies, rails and box bodies",
        "Page on special and oversize cargo, and bulk cargo",
        "Semi-trailers page: tippers and box trailers",
        "Semi-trailers page: poultry, car carrier, container carrier and platform",
      ],
    },
    cta: {
      titulo: "Does your brand have to be seen on the road?",
      texto:
        "We make the symbol, the manual and the artwork of every piece, from the uniform to the truck.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Alyer has everything it needs to apply its brand without depending on us: the logo files, the manual, the artwork for the fleet and the clothes, and the brochure.",
      cifras: [
        { valor: "35", texto: "sheets in the brand manual" },
        { valor: "14", texto: "pages in the Producción brochure" },
        { valor: "2", texto: "businesses with the same logo" },
      ],
    },
    nextName: "Budget system",
    nextTagline: "The budget and the spending of a university, in one system",
  },
  pt: {
    titulo: "A marca de uma frota, do símbolo ao caminhão",
    meta: {
      tipologia: ["Tipologia", ["Marca", "Editorial"]],
      industria: ["Setor", "Transporte de carga e fabricação metálica"],
      anio: ["Ano", "2025 e 2026"],
      servicios: [
        "Serviços",
        [
          "Identidade de marca",
          "Manual de marca",
          "Aplicações",
          "Design editorial",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Símbolo e logotipo",
          "Manual de 35 lâminas",
          "Plotagem da frota",
          "Roupa de trabalho",
          "Brochura",
        ],
      ],
    },
    heroeAlt:
      "Uma pessoa de costas com o colete refletivo laranja da Alyer: o logotipo grande entre os ombros",
    challenge: {
      title: "O desafio",
      body: "Uma marca de transporte pesado se lê de longe, de lado e em movimento. E a da Alyer precisava assinar dois negócios ao mesmo tempo: a frota que move a carga e a oficina que fabrica os semirreboques.",
    },
    symbol: {
      title: "Da letra ao caminhão",
      body: "O símbolo sai da inicial. A faixa do reboque sai do símbolo.",
      steps: [
        "O A de Alyer.",
        "Inclina-se e se reflete: já se move.",
        "Ficam dois blocos em ponta, para a frente.",
        "Esticados, são a faixa do caminhão.",
      ],
      alt: "Um cavalo mecânico vermelho com um reboque branco: à esquerda, o logotipo da Alyer Transportes; no centro, duas faixas enormes, preta e vermelha, com a forma do símbolo",
      note: "Mockup de apresentação com o design real.",
    },
    manual: {
      title: "Trinta e cinco lâminas para não improvisar",
      body: "O manual diz quanto espaço o logotipo precisa, sobre quais fundos vai e o que não se faz com ele. Assim sai igual em uma gráfica e em uma oficina de plotagem.",
      label: "Lâminas do manual de marca da Alyer",
      items: [
        {
          title: "O manual",
          body: "Sete capítulos, do logotipo às aplicações",
          alt: "Capa do manual de marca da Alyer Transportes, com um trabalhador diante de um caminhão vermelho",
        },
        {
          title: "Área de proteção",
          body: "O espaço que ninguém pode invadir",
          alt: "Lâmina de construção e área de proteção do logotipo da Alyer",
        },
        {
          title: "Versões do símbolo",
          body: "Sobre preto, branco e vermelho",
          alt: "Lâmina com cinco versões do símbolo da Alyer sobre faixas pretas, brancas e vermelha",
        },
        {
          title: "Usos incorretos",
          body: "Não se deforma, não leva sombra, não troca de letra",
          alt: "Lâmina de usos incorretos: seis versões do logotipo riscadas",
        },
        {
          title: "Paleta",
          body: "Um preto, um vermelho e quatro cinzas",
          alt: "Lâmina da paleta de cores da Alyer: preto, vermelho e quatro cinzas",
        },
        {
          title: "Sobre fotografia",
          body: "O logotipo em branco quando a foto vai em vermelho",
          alt: "Lâmina com o logotipo e o símbolo em branco sobre duas fotografias tingidas de vermelho",
        },
        {
          title: "Tipografias",
          body: "Quadrat Serial no logotipo e Acumin no resto",
          alt: "Lâmina de tipografias corporativas: Quadrat Serial e Acumin Variable",
        },
        {
          title: "Ícone de app",
          body: "O símbolo sozinho, sem a palavra",
          alt: "Lâmina do ícone de aplicativo: o símbolo da Alyer na tela de um celular",
        },
      ],
    },
    wear: {
      title: "A marca, posta para trabalhar",
      body: "Polos, bonés e fachada. São os mockups de apresentação: peças de catálogo com o design real.",
      polos:
        "Três polos da Alyer, branca, preta e vermelha, sobre as diagonais do símbolo",
      capBlack:
        "Um boné preto com aba vermelha e o símbolo da Alyer na frente, sobre uma rocha junto ao mar",
      capWhite:
        "Um boné branco com aba vermelha e o logotipo da Alyer, sobre uma rocha junto ao mar",
      facade:
        "O logotipo da Alyer Transportes, branco e vermelho, na fachada escura de um prédio",
    },
    lines: {
      title: "Dois negócios, um só logotipo",
      body: "Compartilham símbolo, nome e cor. Só muda a palavra de baixo.",
      transport: {
        alt: "Logotipo da Alyer Transportes",
        body: "Move concentrado de minério, carga perigosa e carga superdimensionada por treze cidades do Peru.",
      },
      production: {
        alt: "Logotipo da Alyer Producción",
        body: "Fabrica os semirreboques, reboques e superestruturas que levam essa carga.",
      },
    },
    brochure: {
      title: "A brochura do que fabricam",
      body: "Catorze páginas com o mapa de operações, os tipos de carga e o catálogo de unidades.",
      pages: [
        "Capa da brochura da Alyer Producción, com um caminhão recortado nas diagonais da marca",
        "Página de operações: o mapa do Peru e as cidades onde trabalha",
        "Página de semirreboques: tanques de água, ácido e melaço, entre outros",
        "Página de concentrado de minérios e materiais perigosos",
        "Página de superestruturas: caçambas, grades e baús",
        "Página de carga especial e superdimensionada e carga a granel",
        "Página de semirreboques: basculantes e baús",
        "Página de semirreboques: avícola, cegonha, porta-contêiner e plataforma",
      ],
    },
    cta: {
      titulo: "Sua marca precisa ser vista na rua?",
      texto:
        "Fazemos o símbolo, o manual e a arte de cada peça, do uniforme ao caminhão.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "A Alyer tem tudo para aplicar a sua marca sem depender de nós: os arquivos do logotipo, o manual, as artes da frota e das roupas, e a brochura.",
      cifras: [
        { valor: "35", texto: "lâminas no manual de marca" },
        { valor: "14", texto: "páginas na brochura de Producción" },
        { valor: "2", texto: "negócios com o mesmo logotipo" },
      ],
    },
    nextName: "Sistema de orçamento",
    nextTagline:
      "O orçamento e os gastos de uma universidade, em um só sistema",
  },
};

function Manual({ c }: { c: Copy["manual"] }) {
  return (
    <Band tone="light" className="bg-(--client-paper)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          tone="light"
          shape="sheet"
          label={c.label}
          items={c.items.map((item, i) => ({
            ...item,
            src: `${IMG}/sheet-${SHEETS[i]}.jpg`,
          }))}
        />
      </div>
    </Band>
  );
}

function Wear({ c }: { c: Copy["wear"] }) {
  const pictures = [
    { src: "polos", alt: c.polos, box: "lg:col-span-8", ratio: "aspect-[3/2]" },
    { src: "cap-black", alt: c.capBlack, box: "lg:col-span-4" },
    { src: "cap-white", alt: c.capWhite, box: "lg:col-span-4" },
    {
      src: "facade",
      alt: c.facade,
      box: "lg:col-span-8",
      ratio: "aspect-[3/2]",
    },
  ];
  return (
    <Band className="bg-(--client-red)">
      <Heading
        title={c.title}
        body={c.body}
        className="max-w-2xl [&_p]:text-white"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-12">
        {pictures.map(({ src, alt, box, ratio }, i) => (
          <Aparece key={src} retraso={(i % 2) * 0.08} className={box}>
            <div
              className={`relative overflow-hidden rounded-card bg-(--client-coal) lg:h-full ${ratio ?? "aspect-[4/5] sm:max-lg:aspect-[3/2] lg:aspect-auto"}`}
            >
              <Image
                src={`${IMG}/${src}.jpg`}
                alt={alt}
                fill
                quality={90}
                sizes={
                  ratio
                    ? "(min-width: 1024px) 62vw, 92vw"
                    : "(min-width: 1024px) 40vw, 92vw"
                }
                className="object-cover"
              />
            </div>
          </Aparece>
        ))}
      </div>
    </Band>
  );
}

function Lines({ c }: { c: Copy["lines"] }) {
  const lines = [
    { ...c.transport, src: "lockup-transport", width: 693, height: 157 },
    { ...c.production, src: "lockup-production", width: 972, height: 220 },
  ];
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 grid gap-px overflow-hidden rounded-card bg-white/20 md:mt-16 md:grid-cols-2">
        {lines.map(({ src, alt, body, width, height }) => (
          <div
            key={src}
            className="flex flex-col justify-between gap-16 bg-(--client-coal) p-8 md:min-h-120 md:p-12"
          >
            <div className="grid grow place-items-center">
              <Image
                src={`${IMG}/${src}.png`}
                alt={alt}
                width={width}
                height={height}
                sizes="(min-width: 768px) 32vw, 72vw"
                className="h-auto w-full max-w-sm"
              />
            </div>
            <p className="max-w-md text-lead text-white/75">{body}</p>
          </div>
        ))}
      </div>
    </Band>
  );
}

function Brochure({ c }: { c: Copy["brochure"] }) {
  return (
    <Band
      tone="light"
      className="overflow-hidden bg-(--client-paper) pb-0 md:pb-0"
    >
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      {/* The pages lie on the table, each column at its own height, and run off the bottom edge */}
      <ul className="mt-12 -mb-24 grid grid-cols-2 gap-4 md:mt-16 md:-mb-40 md:gap-6 lg:grid-cols-4">
        {c.pages.map((alt, i) => (
          <li
            key={alt}
            className="even:translate-y-10 md:even:translate-y-16 lg:nth-[4n+3]:translate-y-6 lg:nth-[4n+4]:translate-y-24"
          >
            <Aparece retraso={(i % 4) * 0.06}>
              <Image
                src={`${IMG}/page-${PAGES[i]}.jpg`}
                alt={alt}
                width={1000}
                height={1414}
                quality={90}
                sizes="(min-width: 1024px) 24vw, 46vw"
                className="h-auto w-full shadow-piece"
              />
            </Aparece>
          </li>
        ))}
      </ul>
    </Band>
  );
}

export default function AlyerContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={COAL}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/logo-white.png`,
          width: 1458,
          height: 272,
          alt: "Alyer",
        }}
        heroe={{
          src: `${IMG}/hero-vest.jpg`,
          srcMovil: `${IMG}/hero-vest-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <LetterToTruck
            title={c.symbol.title}
            body={c.symbol.body}
            steps={c.symbol.steps}
            photo={{
              src: `${IMG}/truck.jpg`,
              alt: c.symbol.alt,
              note: c.symbol.note,
            }}
            colors={BLOCKS}
          />
          <Manual c={c.manual} />
          <Wear c={c.wear} />
          <Lines c={c.lines} />
          <Brochure c={c.brochure} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: RED,
          // Lighter: small red text goes on navy
          dark: `color-mix(in srgb, ${RED} 78%, white)`,
          deep: COAL,
        }}
        next={{
          name: c.nextName,
          tagline: c.nextTagline,
          href: "/casos-de-exito/sistema-de-presupuesto-universitario",
          image: "/images/proyects/presupuesto-universitario/portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="alyer" />
        <CaseContactCTA />
      </div>
    </>
  );
}
