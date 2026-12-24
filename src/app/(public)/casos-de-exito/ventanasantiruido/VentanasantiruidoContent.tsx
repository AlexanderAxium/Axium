"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/ventanasantiruido.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Ventanas Antiruido: WordPress site of a PVC window maker in Lima. The hero is a photo mockup (closed window,
 * city traffic outside) with the real site composed on the laptop; the rest are the site's own cards and pages and
 * the client's installation photos.
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/ventanasantiruido";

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
  pieces: [Piece, Piece, Piece, Piece];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    tagline:
      "Web para un fabricante e instalador de ventanas antiruido en Lima",
    meta: [
      ["Estado", "En producción"],
      ["Entregables", "Web informativa, una página por producto y blog"],
      ["Industria", "Construcción y aislamiento acústico"],
      ["Plataforma", "WordPress con Elementor"],
    ],
    statement:
      "Una familia que vive frente a una avenida entiende qué ventana le sirve y pide su cotización desde el celular.",
    context:
      "Ventanas Antiruido fabrica e instala ventanas, puertas y mamparas de PVC a medida en Lima. Diseñamos su web para explicar cómo funciona el aislamiento y llevar al visitante a una asesoría por WhatsApp.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Empieza por el problema",
        text: "la web habla del ruido, el descanso y la calle antes que de perfiles y vidrios.",
      },
      {
        lead: "Cuatro beneficios, cuatro íconos",
        text: "aislamiento, mantenimiento, resistencia y seguridad, cada uno con el dibujo de una ventana.",
      },
      {
        lead: "Cada producto con su página",
        text: "ventanas, puertas y mamparas; la de puertas suma un video y preguntas frecuentes.",
      },
      {
        lead: "Su trabajo a la vista",
        text: "fotos de sus propias instalaciones en casas y oficinas de Lima.",
      },
      {
        lead: "Contacto siempre a mano",
        text: "un botón para llamar en la cabecera y accesos directos a WhatsApp.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Quien no puede dormir por el ruido busca una solución, no una ficha técnica. La web tenía que hablarle de su problema, explicar el producto en palabras simples y dar confianza antes del primer mensaje.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "La web está en línea en ventanasantiruido.com.pe, con versión móvil, una página por producto y un blog. No publicamos cifras de visitas ni de ventas.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño web",
      "Versión móvil",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "Una laptop con la web de Ventanas Antiruido sobre un escritorio de madera, frente a una ventana cerrada con el tráfico de la ciudad al anochecer",
    pieces: [
      {
        alt: "Las tarjetas de beneficios de la web: durabilidad y mantenimiento, aislamiento acústico, alta resistencia y seguridad, cada una con su ícono de ventana",
        caption: "Los beneficios, cada uno con su ícono.",
        lead: "Cuatro motivos para cambiar la ventana, contados con un ícono y dos líneas.",
      },
      {
        alt: "Un instalador ajusta el marco superior de una mampara de PVC en el balcón de un departamento",
        caption: "Una instalación en marcha, en la galería del cliente.",
      },
      {
        alt: "Cuatro trabajos terminados: un ventanal frente a edificios, una puerta color madera, una terraza con mamparas y las ventanas de una oficina",
        caption: "Trabajos terminados en casas y oficinas.",
      },
      {
        alt: "La página de mamparas en una ventana de navegador y las preguntas frecuentes de puertas en un celular",
        caption: "La página de mamparas y las preguntas frecuentes de puertas.",
      },
    ],
    nextTagline: "Un sorteo verificable en blockchain y guías en diez idiomas",
  },
  en: {
    tagline: "Website for a soundproof window maker and installer in Lima",
    meta: [
      ["Status", "Live"],
      ["Deliverables", "Informative website, one page per product and blog"],
      ["Industry", "Construction and sound insulation"],
      ["Platform", "WordPress with Elementor"],
    ],
    statement:
      "A family living on a busy avenue understands which window they need and asks for a quote from their phone.",
    context:
      "Ventanas Antiruido makes and installs custom PVC windows, doors and sliding doors in Lima. We designed its website to explain how the insulation works and lead visitors to advice on WhatsApp.",
    highlightsTitle: ["What we", "did"],
    highlights: [
      {
        lead: "It starts with the problem",
        text: "the website talks about noise, rest and the street before profiles and glass.",
      },
      {
        lead: "Four benefits, four icons",
        text: "insulation, maintenance, strength and security, each with the drawing of a window.",
      },
      {
        lead: "Each product has its page",
        text: "windows, doors and sliding doors; the doors page adds a video and frequently asked questions.",
      },
      {
        lead: "Their work in plain sight",
        text: "photos of their own installations in homes and offices in Lima.",
      },
      {
        lead: "Contact always at hand",
        text: "a call button in the header and direct links to WhatsApp.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "People who cannot sleep because of the noise want a solution, not a data sheet. The website had to speak about their problem, explain the product in plain words and build trust before the first message.",
    outcomesTitle: "What we delivered",
    outcomes:
      "The website is live at ventanasantiruido.com.pe, with a mobile version, one page per product and a blog. We do not publish traffic or sales figures.",
    stackTitle: "Disciplines and technology",
    stack: [
      "Web design",
      "Mobile version",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "A laptop with the Ventanas Antiruido website on a wooden desk, in front of a closed window with city traffic at dusk",
    pieces: [
      {
        alt: "The benefit cards of the website: durability and maintenance, sound insulation, high strength and security, each with its window icon",
        caption: "The benefits, each with its icon.",
        lead: "Four reasons to change the window, told with an icon and two lines.",
      },
      {
        alt: "An installer adjusts the top frame of a PVC sliding door on an apartment balcony",
        caption: "An installation under way, from the client's gallery.",
      },
      {
        alt: "Four finished jobs: a large window facing buildings, a wood-coloured door, a terrace with sliding doors and office windows",
        caption: "Finished jobs in homes and offices.",
      },
      {
        alt: "The sliding doors page in a browser window and the frequently asked questions about doors on a phone",
        caption: "The sliding doors page and the questions about doors.",
      },
    ],
    nextTagline: "A blockchain-verifiable raffle and guides in ten languages",
  },
  pt: {
    tagline:
      "Site para um fabricante e instalador de janelas antirruído em Lima",
    meta: [
      ["Status", "Em produção"],
      ["Entregas", "Site informativo, uma página por produto e blog"],
      ["Setor", "Construção e isolamento acústico"],
      ["Plataforma", "WordPress com Elementor"],
    ],
    statement:
      "Uma família que mora em frente a uma avenida entende qual janela lhe serve e pede seu orçamento pelo celular.",
    context:
      "A Ventanas Antiruido fabrica e instala janelas, portas e portas de correr de PVC sob medida em Lima. Criamos seu site para explicar como funciona o isolamento e levar o visitante a uma consultoria por WhatsApp.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Começa pelo problema",
        text: "o site fala do ruído, do descanso e da rua antes de perfis e vidros.",
      },
      {
        lead: "Quatro benefícios, quatro ícones",
        text: "isolamento, manutenção, resistência e segurança, cada um com o desenho de uma janela.",
      },
      {
        lead: "Cada produto com sua página",
        text: "janelas, portas e portas de correr; a de portas traz um vídeo e perguntas frequentes.",
      },
      {
        lead: "Seu trabalho à vista",
        text: "fotos de suas próprias instalações em casas e escritórios de Lima.",
      },
      {
        lead: "Contato sempre à mão",
        text: "um botão para ligar no cabeçalho e acessos diretos ao WhatsApp.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Quem não consegue dormir por causa do ruído procura uma solução, não uma ficha técnica. O site precisava falar do problema dele, explicar o produto em palavras simples e dar confiança antes da primeira mensagem.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "O site está no ar em ventanasantiruido.com.pe, com versão mobile, uma página por produto e um blog. Não publicamos números de visitas nem de vendas.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Web design",
      "Versão mobile",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "Um laptop com o site da Ventanas Antiruido sobre uma mesa de madeira, diante de uma janela fechada com o trânsito da cidade ao anoitecer",
    pieces: [
      {
        alt: "Os cartões de benefícios do site: durabilidade e manutenção, isolamento acústico, alta resistência e segurança, cada um com seu ícone de janela",
        caption: "Os benefícios, cada um com seu ícone.",
        lead: "Quatro motivos para trocar a janela, contados com um ícone e duas linhas.",
      },
      {
        alt: "Um instalador ajusta o marco superior de uma porta de correr de PVC na varanda de um apartamento",
        caption: "Uma instalação em andamento, da galeria do cliente.",
      },
      {
        alt: "Quatro trabalhos concluídos: uma janela ampla diante de prédios, uma porta cor de madeira, um terraço com portas de correr e as janelas de um escritório",
        caption: "Trabalhos concluídos em casas e escritórios.",
      },
      {
        alt: "A página de portas de correr em uma janela de navegador e as perguntas frequentes sobre portas em um celular",
        caption: "A página de portas de correr e as perguntas sobre portas.",
      },
    ],
    nextTagline: "Um sorteio verificável em blockchain e guias em dez idiomas",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/va-beneficios.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/va-beneficios-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/va-instalacion.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/va-obras.jpg`,
          alt: c.pieces[2].alt,
          caption: c.pieces[2].caption,
        },
      ],
    },
    { kind: "text", title: c.challengeTitle, body: c.challenge },
    {
      kind: "wide",
      image: {
        src: `${IMG}/va-paginas.jpg`,
        alt: c.pieces[3].alt,
        caption: c.pieces[3].caption,
        mobileSrc: `${IMG}/va-paginas-movil.jpg`,
      },
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function VentanasantiruidoContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/va-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="44% 50%"
        heroPositionMobile="28% 50%"
        logo={{ src: `${IMG}/va-logo.png`, width: 1000, height: 300 }}
        liveUrl={data.liveUrl}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "VitalChain Academy",
          tagline: c.nextTagline,
          href: "/casos-de-exito/vitalchain",
          image: "/images/proyects/vitalchain/vc-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="ventanasantiruido" />
        <CaseContactCTA />
      </div>
    </>
  );
}
