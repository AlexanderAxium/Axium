"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/estrategiags.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Estrategia GS: corporate WordPress site of a metalworking company in Comas, Lima, with six business lines. Hero and the machining pair are photo mockups (milled steel, low key, mint rim light) with the real site composed on the screen; the other pieces are crops of the live site and of the client's own fleet cards and product photos.
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/estrategiags";

type Piece = { alt: string; caption: string; lead?: string };

type Copy = {
  tagline: string;
  meta: [string, string][];
  statement: string;
  context: string;
  highlightsTitle: [string, string];
  highlights: { lead: string; text: string }[];
  challengeTitle: string;
  challenge: string;
  outcomesTitle: string;
  outcomes: string;
  stackTitle: string;
  stack: string[];
  heroAlt: string;
  pieces: [Piece, Piece, Piece, Piece, Piece];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    tagline:
      "Web corporativa para una metalmecánica de Lima con seis líneas de negocio",
    meta: [
      ["Estado", "En producción"],
      [
        "Entregables",
        "Web corporativa, una página por línea, catálogo y flota de alquiler",
      ],
      ["Industria", "Metalmecánica e industria"],
      ["Plataforma", "WordPress con Elementor"],
    ],
    statement:
      "Quien busca una pieza a medida, una estructura o un elevador en alquiler llega directo a lo suyo y escribe desde ahí.",
    context:
      "Estrategia GS es una empresa industrial de Comas que fabrica piezas en su maestranza, monta estructuras, da mantenimiento y alquila equipos de elevación. Diseñamos su web para que cada línea tenga su propia página y su propia forma de pedir.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Seis giros, seis puertas",
        text: "el inicio presenta maestranza, estructuras, mantenimiento, proyectos, servicio integral y rental, y cada uno lleva a su página.",
      },
      {
        lead: "La maestranza en detalle",
        text: "torneado y fresado CNC, rectificado, engranajes, mecanizado de gran escala y prototipado, cada servicio con su ficha.",
      },
      {
        lead: "Productos con fotos propias",
        text: "ejes, engranajes, cuchillas y rodillos sobre fondo blanco, junto a los materiales con los que trabajan.",
      },
      {
        lead: "La flota, equipo por equipo",
        text: "cada elevador y montacarga tiene su ficha con capacidad, motor y altura de trabajo, y un botón para consultar.",
      },
      {
        lead: "Contacto a un toque",
        text: "WhatsApp, teléfono y formulario en todas las páginas, también desde el celular.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Una misma empresa vende servicios que casi nunca se compran juntos: una pieza torneada, el montaje de una nave o un elevador por días. Contados en un solo bloque, cada cliente tendría que adivinar si lo suyo está ahí.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "La web está en línea desde enero de 2025 en estrategiags.com, con versión móvil. No publicamos cifras de visitas ni de ventas: las imágenes muestran el sitio tal como está hoy.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño web",
      "Arquitectura de contenidos",
      "Versión móvil",
      "WordPress",
      "Elementor",
      "Integración con WhatsApp",
    ],
    heroAlt:
      "Un celular con la página de Estructuras de Estrategia GS sobre la cara fresada de un bloque de acero, con un filo de luz verde",
    pieces: [
      {
        alt: "La sección Giros de negocio del inicio de Estrategia GS: seis tarjetas oscuras con su ícono verde, su descripción y el botón Ver más",
        caption: "Los giros de negocio en el inicio, cada uno con su enlace.",
        lead: "Seis giros de negocio, cada uno con su puerta: maestranza, estructuras, mantenimiento, proyectos, servicio integral y rental.",
      },
      {
        alt: "Un celular apoyado en un engranaje de acero mecanizado muestra la página de Maestranza de Estrategia GS con su botón Escríbenos",
        caption:
          "La página de Maestranza en el celular, junto a un engranaje mecanizado.",
      },
      {
        alt: "Las fichas de los servicios de maestranza de Estrategia GS: torneado CNC, fresado CNC, rectificado de precisión, fabricación de engranajes, mecanizado de gran escala y prototipado rápido",
        caption: "Los seis servicios de maestranza, cada uno con su ficha.",
      },
      {
        alt: "La sección Nuestros productos de Estrategia GS: ejes, engranajes, cuchillas rectangulares y circulares y rodillos fotografiados sobre fondo blanco",
        caption: "El catálogo, con las fotos de las piezas que fabrican.",
      },
      {
        alt: "Fichas de la flota de alquiler de Estrategia GS: Haulotte Compact 8, JLG E300AJP, Genie GR-15 y JLG E450-AJ con su capacidad, motor y altura de trabajo",
        caption:
          "La flota de alquiler: capacidad, motor y altura de trabajo de cada equipo.",
      },
    ],
    nextTagline:
      "La web de un partner AVEVA que digitaliza operaciones industriales",
  },
  en: {
    tagline:
      "Corporate website for a Lima metalworking company with six business lines",
    meta: [
      ["Status", "Live"],
      [
        "Deliverables",
        "Corporate website, one page per line, catalog and rental fleet",
      ],
      ["Industry", "Metalworking and industry"],
      ["Platform", "WordPress with Elementor"],
    ],
    statement:
      "Whoever needs a custom part, a structure or a lift for rent goes straight to it and gets in touch from there.",
    context:
      "Estrategia GS is an industrial company in Comas, Lima, that makes parts in its machine shop, assembles structures, provides maintenance and rents lifting equipment. We designed its website so each line has its own page and its own way to ask.",
    highlightsTitle: ["What we", "did"],
    highlights: [
      {
        lead: "Six lines, six doors",
        text: "the home page presents machining, structures, maintenance, projects, integrated service and rental, and each one leads to its page.",
      },
      {
        lead: "Machining in detail",
        text: "CNC turning and milling, grinding, gears, large-scale machining and prototyping, each service with its own card.",
      },
      {
        lead: "Products in their own photos",
        text: "shafts, gears, blades and rollers on white, next to the materials they work with.",
      },
      {
        lead: "The fleet, machine by machine",
        text: "every lift and forklift has a sheet with capacity, power source and working height, plus a button to ask about it.",
      },
      {
        lead: "Contact in one tap",
        text: "WhatsApp, phone and form on every page, on mobile too.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "One company sells services that are rarely bought together: a turned part, the assembly of an industrial building or a lift for a few days. Told in a single block, every client would have to guess whether what they need is there.",
    outcomesTitle: "What we delivered",
    outcomes:
      "The website has been live at estrategiags.com since January 2025, with a mobile version. We do not publish traffic or sales figures: the images show the site as it is today.",
    stackTitle: "Disciplines and technology",
    stack: [
      "Web design",
      "Content architecture",
      "Mobile version",
      "WordPress",
      "Elementor",
      "WhatsApp integration",
    ],
    heroAlt:
      "A phone showing the Estrategia GS Structures page on the milled face of a steel block, with a thin green rim light",
    pieces: [
      {
        alt: "The business lines section of the Estrategia GS home page: six dark cards with a green icon, a description and a See more button",
        caption: "The business lines on the home page, each with its own link.",
        lead: "Six business lines, each with its own door: machining, structures, maintenance, projects, integrated service and rental.",
      },
      {
        alt: "A phone leaning on a machined steel gear shows the Estrategia GS Machining page with its contact button",
        caption: "The Machining page on a phone, next to a machined gear.",
      },
      {
        alt: "The Estrategia GS machining service cards: CNC turning, CNC milling, precision grinding, gear manufacturing, large-scale machining and rapid prototyping",
        caption: "The six machining services, each with its own card.",
      },
      {
        alt: "The Estrategia GS products section: shafts, gears, rectangular and circular blades and rollers photographed on white",
        caption: "The catalog, with photos of the parts they make.",
      },
      {
        alt: "Estrategia GS rental fleet cards: Haulotte Compact 8, JLG E300AJP, Genie GR-15 and JLG E450-AJ with capacity, power source and working height",
        caption:
          "The rental fleet: capacity, power source and working height of each machine.",
      },
    ],
    nextTagline:
      "The website of an AVEVA partner that digitises industrial operations",
  },
  pt: {
    tagline:
      "Site institucional para uma metalmecânica de Lima com seis linhas de negócio",
    meta: [
      ["Status", "Em produção"],
      [
        "Entregas",
        "Site institucional, uma página por linha, catálogo e frota de locação",
      ],
      ["Setor", "Metalmecânica e indústria"],
      ["Plataforma", "WordPress com Elementor"],
    ],
    statement:
      "Quem procura uma peça sob medida, uma estrutura ou uma plataforma para alugar vai direto ao que precisa e entra em contato dali.",
    context:
      "A Estrategia GS é uma empresa industrial de Comas, Lima, que fabrica peças na sua usinagem, monta estruturas, faz manutenção e aluga equipamentos de elevação. Desenhamos o site para que cada linha tenha sua página e sua forma de pedir.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Seis linhas, seis portas",
        text: "o início apresenta usinagem, estruturas, manutenção, projetos, serviço integral e locação, e cada uma leva à sua página.",
      },
      {
        lead: "A usinagem em detalhe",
        text: "torneamento e fresamento CNC, retificação, engrenagens, usinagem de grande porte e prototipagem, cada serviço com seu card.",
      },
      {
        lead: "Produtos com fotos próprias",
        text: "eixos, engrenagens, facas e rolos sobre fundo branco, junto aos materiais com que trabalham.",
      },
      {
        lead: "A frota, equipamento por equipamento",
        text: "cada plataforma e empilhadeira tem sua ficha com capacidade, motorização e altura de trabalho, e um botão para consultar.",
      },
      {
        lead: "Contato com um toque",
        text: "WhatsApp, telefone e formulário em todas as páginas, também no celular.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Uma mesma empresa vende serviços que quase nunca se compram juntos: uma peça torneada, a montagem de um galpão ou uma plataforma por alguns dias. Contados num só bloco, cada cliente teria que adivinhar se o que busca está ali.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "O site está no ar desde janeiro de 2025 em estrategiags.com, com versão mobile. Não publicamos números de visitas nem de vendas: as imagens mostram o site como está hoje.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Web design",
      "Arquitetura de conteúdo",
      "Versão mobile",
      "WordPress",
      "Elementor",
      "Integração com WhatsApp",
    ],
    heroAlt:
      "Um celular com a página de Estruturas da Estrategia GS sobre a face fresada de um bloco de aço, com um filete de luz verde",
    pieces: [
      {
        alt: "A seção de linhas de negócio do início da Estrategia GS: seis cards escuros com ícone verde, descrição e botão Ver mais",
        caption: "As linhas de negócio no início, cada uma com seu link.",
        lead: "Seis linhas de negócio, cada uma com sua porta: usinagem, estruturas, manutenção, projetos, serviço integral e locação.",
      },
      {
        alt: "Um celular apoiado numa engrenagem de aço usinada mostra a página de Usinagem da Estrategia GS com o botão de contato",
        caption:
          "A página de Usinagem no celular, ao lado de uma engrenagem usinada.",
      },
      {
        alt: "Os cards dos serviços de usinagem da Estrategia GS: torneamento CNC, fresamento CNC, retificação de precisão, fabricação de engrenagens, usinagem de grande porte e prototipagem rápida",
        caption: "Os seis serviços de usinagem, cada um com seu card.",
      },
      {
        alt: "A seção de produtos da Estrategia GS: eixos, engrenagens, facas retangulares e circulares e rolos fotografados sobre fundo branco",
        caption: "O catálogo, com fotos das peças que fabricam.",
      },
      {
        alt: "Cards da frota de locação da Estrategia GS: Haulotte Compact 8, JLG E300AJP, Genie GR-15 e JLG E450-AJ com capacidade, motorização e altura de trabalho",
        caption:
          "A frota de locação: capacidade, motorização e altura de trabalho de cada equipamento.",
      },
    ],
    nextTagline:
      "O site de um parceiro AVEVA que digitaliza operações industriais",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/egs-giros.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/egs-giros-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/egs-maestranza.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/egs-servicios.jpg`,
          alt: c.pieces[2].alt,
          caption: c.pieces[2].caption,
        },
      ],
    },
    { kind: "text", title: c.challengeTitle, body: c.challenge },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/egs-productos.jpg`,
          alt: c.pieces[3].alt,
          caption: c.pieces[3].caption,
        },
        {
          src: `${IMG}/egs-flota.jpg`,
          alt: c.pieces[4].alt,
          caption: c.pieces[4].caption,
        },
      ],
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function EstrategiagsContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/egs-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="80% 50%"
        heroPositionMobile="47% 50%"
        logo={{ src: `${IMG}/egs-logo.png`, width: 809, height: 352 }}
        liveUrl={data.liveUrl}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "First Automation",
          tagline: c.nextTagline,
          href: "/casos-de-exito/firstautomation",
          image: "/images/proyects/firstautomation/firstautomation-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="estrategiags" />
        <CaseContactCTA />
      </div>
    </>
  );
}
