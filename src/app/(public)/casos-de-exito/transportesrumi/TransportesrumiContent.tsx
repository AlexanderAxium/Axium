"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/transportesrumi.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Transportes Rumi: digital brochure and WordPress site of a Peruvian freight carrier. The hero and the
 * brochure are photo mockups with the real site and the real PDF pages composed in; the rest are the client's
 * own pages, map and fleet photos. The portfolio cover stays the brochure collage (Alexander, 2026-12-23).
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/transportesrumi";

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
    tagline: "Brochure y web para una transportista de carga minera y pesada",
    meta: [
      ["Estado", "En producción"],
      ["Entregables", "Brochure digital de nueve páginas y web informativa"],
      ["Industria", "Transporte de carga y minería"],
      ["Plataforma", "WordPress con Elementor"],
    ],
    statement:
      "Quien evalúa a Rumi para mover su carga encuentra lo mismo en el brochure y en la web: qué transporta, con qué capacidad y por qué rutas.",
    context:
      "Transportes Rumi es una empresa peruana que mueve concentrado de minerales, mercancías y carga sobredimensionada. Diseñamos su brochure y su web con una misma línea gráfica, para presentarse ante mineras, industrias y constructoras.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Un brochure de nueve páginas",
        text: "la empresa, sus servicios, sus rutas y su contacto, en un documento listo para enviar por correo o WhatsApp.",
      },
      {
        lead: "Cada servicio con su ficha",
        text: "capacidad por unidad, normativa que cumple y monitoreo GPS, con los mismos datos en papel y en pantalla.",
      },
      {
        lead: "Las rutas sobre un mapa",
        text: "de dónde a dónde llevan el concentrado y en qué zonas del país trabajan.",
      },
      {
        lead: "Su flota y su equipo",
        text: "la web muestra sus unidades y a las personas a cargo de la operación.",
      },
      {
        lead: "Contacto directo",
        text: "WhatsApp, teléfono y formulario para pedir una cotización.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Una minera no contrata a un transportista por una foto de camión: quiere saber cuánto carga, qué permisos tiene y si conoce la ruta. Rumi necesitaba un brochure y una web que presentaran esas respuestas.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "Un brochure digital de nueve páginas y la web transportesrumi.com.pe, en línea desde 2025 con versión móvil. No publicamos cifras de ventas: las imágenes muestran las dos piezas tal como se entregaron.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño editorial",
      "Brochure digital",
      "Diseño web",
      "Versión móvil",
      "WordPress",
      "Elementor",
      "WhatsApp",
    ],
    heroAlt:
      "Una laptop con el inicio de la web de Transportes Rumi sobre una plataforma metálica, junto a una llanta de camión y una correa celeste",
    pieces: [
      {
        alt: "Dos ejemplares del brochure de Transportes Rumi sobre una lona azul: la portada y la página del mapa de rutas",
        caption: "La portada y la página de rutas del brochure.",
        lead: "Un brochure que se abre por lo que el cliente pregunta: qué transportan, por dónde y para qué sectores.",
      },
      {
        alt: "Página del brochure sobre el traslado de concentrado de minerales, con capacidad, normativa y tipos de concentrado",
        caption: "El traslado de concentrado de minerales, en el brochure.",
      },
      {
        alt: "Un celular con la ficha del mismo servicio en la web de Transportes Rumi",
        caption: "El mismo servicio y los mismos datos, en la web.",
      },
      {
        alt: "Mapa del Perú con las rutas principales: Marcona, Arequipa y Huancayo hacia Lima y Callao, y Chimbote hacia los puertos del norte",
        caption:
          "Las rutas de concentrado de minerales que presenta el brochure.",
      },
      {
        alt: "Dos fotos de la flota de Transportes Rumi: tres tractocamiones estacionados y una cama baja que lleva una grúa",
        caption:
          "Sus unidades reales, incluida una cama baja con maquinaria pesada.",
      },
    ],
    nextTagline: "Web de ventanas y mamparas de PVC antirruido",
  },
  en: {
    tagline: "Brochure and website for a mining and heavy freight carrier",
    meta: [
      ["Status", "Live"],
      ["Deliverables", "Nine-page digital brochure and informative website"],
      ["Industry", "Freight transport and mining"],
      ["Platform", "WordPress with Elementor"],
    ],
    statement:
      "Anyone assessing Rumi to move their cargo finds the same in the brochure and on the website: what they carry, at what capacity and on which routes.",
    context:
      "Transportes Rumi is a Peruvian company that moves mineral concentrate, general cargo and oversized loads. We designed its brochure and its website with one visual language, to introduce it to mining, industrial and construction companies.",
    highlightsTitle: ["What we", "did"],
    highlights: [
      {
        lead: "A nine-page brochure",
        text: "the company, its services, its routes and its contact details, in one document ready to send by email or WhatsApp.",
      },
      {
        lead: "One sheet per service",
        text: "capacity per unit, regulations met and GPS tracking, with the same data on paper and on screen.",
      },
      {
        lead: "The routes on a map",
        text: "where the concentrate travels from and to, and which areas of the country they cover.",
      },
      {
        lead: "Their fleet and their team",
        text: "the website shows their vehicles and the people running the operation.",
      },
      {
        lead: "Direct contact",
        text: "WhatsApp, phone and a form to ask for a quote.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "A mining company does not hire a carrier because of a photo of a truck: it wants to know how much it carries, which permits it holds and whether it knows the route. Rumi needed a brochure and a website that gave those answers.",
    outcomesTitle: "What we delivered",
    outcomes:
      "A nine-page digital brochure and the website transportesrumi.com.pe, live since 2025 with a mobile version. We do not publish sales figures: the images show both pieces as they were delivered.",
    stackTitle: "Disciplines and technology",
    stack: [
      "Editorial design",
      "Digital brochure",
      "Web design",
      "Mobile version",
      "WordPress",
      "Elementor",
      "WhatsApp",
    ],
    heroAlt:
      "A laptop with the home page of the Transportes Rumi website on a metal deck, next to a truck tyre and a light blue strap",
    pieces: [
      {
        alt: "Two copies of the Transportes Rumi brochure on blue tarpaulin: the cover and the route map page",
        caption: "The cover and the routes page of the brochure.",
        lead: "A brochure that opens with what clients ask: what they carry, where and for which industries.",
      },
      {
        alt: "Brochure page on mineral concentrate transport, with capacity, regulations and types of concentrate",
        caption: "Mineral concentrate transport, in the brochure.",
      },
      {
        alt: "A phone with the sheet of the same service on the Transportes Rumi website",
        caption: "The same service and the same data, on the website.",
      },
      {
        alt: "Map of Peru with the main routes: Marcona, Arequipa and Huancayo to Lima and Callao, and Chimbote to the northern ports",
        caption: "The mineral concentrate routes shown in the brochure.",
      },
      {
        alt: "Two photos of the Transportes Rumi fleet: three parked tractor units and a lowbed trailer carrying a crane",
        caption:
          "Their own vehicles, including a lowbed trailer with heavy machinery.",
      },
    ],
    nextTagline: "Website for soundproof PVC windows and doors",
  },
  pt: {
    tagline:
      "Brochure e site para uma transportadora de carga mineral e pesada",
    meta: [
      ["Status", "Em produção"],
      ["Entregas", "Brochure digital de nove páginas e site informativo"],
      ["Setor", "Transporte de carga e mineração"],
      ["Plataforma", "WordPress com Elementor"],
    ],
    statement:
      "Quem avalia a Rumi para mover sua carga encontra o mesmo no brochure e no site: o que ela transporta, com que capacidade e por quais rotas.",
    context:
      "A Transportes Rumi é uma empresa peruana que move concentrado de minérios, mercadorias e carga superdimensionada. Criamos seu brochure e seu site com uma mesma linha gráfica, para apresentá-la a mineradoras, indústrias e construtoras.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Um brochure de nove páginas",
        text: "a empresa, seus serviços, suas rotas e seu contato, em um documento pronto para enviar por e-mail ou WhatsApp.",
      },
      {
        lead: "Cada serviço com sua ficha",
        text: "capacidade por unidade, normas que cumpre e monitoramento por GPS, com os mesmos dados no papel e na tela.",
      },
      {
        lead: "As rotas em um mapa",
        text: "de onde para onde levam o concentrado e em quais regiões do país trabalham.",
      },
      {
        lead: "Sua frota e sua equipe",
        text: "o site mostra os veículos e as pessoas responsáveis pela operação.",
      },
      {
        lead: "Contato direto",
        text: "WhatsApp, telefone e formulário para pedir um orçamento.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Uma mineradora não contrata um transportador por uma foto de caminhão: quer saber quanto ele carrega, quais licenças tem e se conhece a rota. A Rumi precisava de um brochure e um site que dessem essas respostas.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "Um brochure digital de nove páginas e o site transportesrumi.com.pe, no ar desde 2025 com versão mobile. Não publicamos números de vendas: as imagens mostram as duas peças como foram entregues.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Design editorial",
      "Brochure digital",
      "Web design",
      "Versão mobile",
      "WordPress",
      "Elementor",
      "WhatsApp",
    ],
    heroAlt:
      "Um laptop com a página inicial do site da Transportes Rumi sobre uma plataforma metálica, ao lado de um pneu de caminhão e uma cinta azul-clara",
    pieces: [
      {
        alt: "Dois exemplares do brochure da Transportes Rumi sobre uma lona azul: a capa e a página do mapa de rotas",
        caption: "A capa e a página de rotas do brochure.",
        lead: "Um brochure que começa pelo que o cliente pergunta: o que transportam, por onde e para quais setores.",
      },
      {
        alt: "Página do brochure sobre o transporte de concentrado de minérios, com capacidade, normas e tipos de concentrado",
        caption: "O transporte de concentrado de minérios, no brochure.",
      },
      {
        alt: "Um celular com a ficha do mesmo serviço no site da Transportes Rumi",
        caption: "O mesmo serviço e os mesmos dados, no site.",
      },
      {
        alt: "Mapa do Peru com as rotas principais: Marcona, Arequipa e Huancayo até Lima e Callao, e Chimbote até os portos do norte",
        caption:
          "As rotas de concentrado de minérios apresentadas no brochure.",
      },
      {
        alt: "Duas fotos da frota da Transportes Rumi: três cavalos mecânicos estacionados e uma prancha levando um guindaste",
        caption:
          "Seus veículos reais, incluindo uma prancha com maquinário pesado.",
      },
    ],
    nextTagline: "Site de janelas e portas de PVC antirruído",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/rm-brochure.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/rm-brochure-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/rm-papel.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/rm-pantalla.jpg`,
          alt: c.pieces[2].alt,
          caption: c.pieces[2].caption,
        },
      ],
    },
    { kind: "text", title: c.challengeTitle, body: c.challenge },
    {
      kind: "wide",
      image: {
        src: `${IMG}/rm-mapa.jpg`,
        alt: c.pieces[3].alt,
        caption: c.pieces[3].caption,
        mobileSrc: `${IMG}/rm-mapa-movil.jpg`,
      },
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    {
      kind: "wide",
      image: {
        src: `${IMG}/rm-flota.jpg`,
        alt: c.pieces[4].alt,
        caption: c.pieces[4].caption,
        mobileSrc: `${IMG}/rm-flota-movil.jpg`,
      },
    },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function TransportesrumiContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/rm-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="62% 50%"
        heroPositionMobile="24% 50%"
        logo={{ src: `${IMG}/rm-logo.png`, width: 1200, height: 635 }}
        liveUrl={data.liveUrl}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "Decibeles",
          tagline: c.nextTagline,
          href: "/casos-de-exito/antiruidopvc",
          image: "/images/proyects/antiruidopvc/antiruidopvc-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="transportesrumi" />
        <CaseContactCTA />
      </div>
    </>
  );
}
