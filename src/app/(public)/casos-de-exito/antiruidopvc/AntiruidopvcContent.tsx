"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/antiruidopvc.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Decibeles: WordPress site for PVC soundproof windows in Peru. The hero is a photo mockup (wooden rods as a
 * fading sound wave) with the real mobile site composed on the screen; the rest are product pictures and
 * installation photos from the client's own site.
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/antiruidopvc";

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
      "Web de ventanas, puertas y mamparas de PVC antirruido para todo el Perú",
    meta: [
      ["Estado", "En producción"],
      ["Entregables", "Web informativa, catálogo de productos y blog"],
      ["Industria", "Construcción y aislamiento acústico"],
      ["Plataforma", "WordPress con Elementor"],
    ],
    statement:
      "El cliente reconoce el tipo de ventana que necesita antes de pedir una cotización.",
    context:
      "Decibeles vende e instala ventanas, puertas y mamparas de PVC que bajan el ruido de la calle. Diseñamos una web que explica cada modelo con su imagen, su uso y un botón para pedir información.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Cinco modelos, uno por uno",
        text: "oscilobatiente, osciloparalela, batiente, corrediza y proyectante, cada una con su imagen y su explicación.",
      },
      {
        lead: "Una página por producto",
        text: "ventanas, puertas y mamparas tienen su propio espacio, con sus tipos y sus acabados.",
      },
      {
        lead: "El material por dentro",
        text: "el corte del perfil y los colores disponibles muestran por qué el PVC aísla.",
      },
      {
        lead: "Dudas resueltas",
        text: "resistencia, mantenimiento y uso en exteriores, respondidos en las preguntas frecuentes.",
      },
      {
        lead: "Obras y blog",
        text: "fotos de instalaciones propias y artículos para quien todavía está comparando.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "El aislamiento acústico no se ve en una foto y los nombres de los modelos confunden. Había que explicar qué cambia entre una ventana oscilobatiente y una corrediza sin llenar la página de términos técnicos.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "La web está en línea en antiruidopvc.pe, con versión móvil, una página por producto, preguntas frecuentes y blog. No publicamos cifras de visitas ni de ventas.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño web",
      "Catálogo de producto",
      "Versión móvil",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "Un celular con la web de Decibeles entre listones de madera que bajan de altura como una onda de sonido que se apaga",
    pieces: [
      {
        alt: "Los cinco modelos de ventana de Decibeles: oscilobatientes, osciloparalelas, batientes, corredizas y proyectantes",
        caption: "Los cinco modelos, con las imágenes de la web.",
        lead: "Cinco modelos que se distinguen de un vistazo, antes de leer una sola especificación.",
      },
      {
        alt: "Corte de un perfil de PVC blanco con triple vidrio y refuerzo interior rojo",
        caption: "El perfil por dentro: vidrios, cámaras y refuerzo.",
      },
      {
        alt: "Cinco esquinas de perfil de PVC en marrón, blanco, madera clara, gris oscuro y rojo",
        caption: "Los colores de perfil que ofrece la web.",
      },
      {
        alt: "Un celular con la página Tipos de Mamparas antirruido de Decibeles",
        caption: "La página de mamparas en el celular.",
      },
      {
        alt: "Cuatro instalaciones de Decibeles: puertas blancas a una terraza, una ventana con vista a la ciudad, una hoja abatible y una ventana oscura",
        caption: "Instalaciones hechas por Decibeles.",
      },
    ],
    nextTagline: "Web para un fabricante e instalador de ventanas en Lima",
  },
  en: {
    tagline:
      "Website for soundproof PVC windows, doors and sliding doors across Peru",
    meta: [
      ["Status", "Live"],
      ["Deliverables", "Informative website, product catalogue and blog"],
      ["Industry", "Construction and sound insulation"],
      ["Platform", "WordPress with Elementor"],
    ],
    statement:
      "Customers recognise the type of window they need before asking for a quote.",
    context:
      "Decibeles sells and installs PVC windows, doors and sliding doors that cut street noise. We designed a website that explains each model with its picture, its use and a button to ask for information.",
    highlightsTitle: ["What we", "did"],
    highlights: [
      {
        lead: "Five models, one by one",
        text: "tilt and turn, tilt and slide, casement, sliding and awning, each with its picture and its explanation.",
      },
      {
        lead: "One page per product",
        text: "windows, doors and sliding doors each have their own space, with their types and finishes.",
      },
      {
        lead: "Inside the material",
        text: "the profile cross-section and the available colours show why PVC insulates.",
      },
      {
        lead: "Questions answered",
        text: "strength, maintenance and outdoor use, covered in the frequently asked questions.",
      },
      {
        lead: "Installations and blog",
        text: "photos of their own work and articles for people who are still comparing.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "Sound insulation does not show in a photo, and the model names are confusing. We had to explain the difference between a tilt and turn window and a sliding one without filling the page with technical terms.",
    outcomesTitle: "What we delivered",
    outcomes:
      "The website is live at antiruidopvc.pe, with a mobile version, one page per product, frequently asked questions and a blog. We do not publish traffic or sales figures.",
    stackTitle: "Disciplines and technology",
    stack: [
      "Web design",
      "Product catalogue",
      "Mobile version",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "A phone with the Decibeles website among wooden rods that get shorter, like a sound wave fading out",
    pieces: [
      {
        alt: "The five Decibeles window models: tilt and turn, tilt and slide, casement, sliding and awning",
        caption: "The five models, with the pictures from the website.",
        lead: "Five models you can tell apart at a glance, before reading a single specification.",
      },
      {
        alt: "Cross-section of a white PVC profile with triple glazing and a red inner reinforcement",
        caption: "Inside the profile: glass panes, chambers and reinforcement.",
      },
      {
        alt: "Five PVC profile corners in brown, white, light wood, dark grey and red",
        caption: "The profile colours shown on the website.",
      },
      {
        alt: "A phone with the Decibeles page on types of soundproof sliding doors",
        caption: "The sliding doors page on a phone.",
      },
      {
        alt: "Four Decibeles installations: white doors to a terrace, a window with a city view, a tilted sash and a dark window",
        caption: "Installations by Decibeles.",
      },
    ],
    nextTagline: "Website for a window maker and installer in Lima",
  },
  pt: {
    tagline:
      "Site de janelas, portas e portas de correr de PVC antirruído para todo o Peru",
    meta: [
      ["Status", "Em produção"],
      ["Entregas", "Site informativo, catálogo de produtos e blog"],
      ["Setor", "Construção e isolamento acústico"],
      ["Plataforma", "WordPress com Elementor"],
    ],
    statement:
      "O cliente reconhece o tipo de janela de que precisa antes de pedir um orçamento.",
    context:
      "A Decibeles vende e instala janelas, portas e portas de correr de PVC que reduzem o ruído da rua. Criamos um site que explica cada modelo com sua imagem, seu uso e um botão para pedir informações.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Cinco modelos, um por um",
        text: "oscilobatente, osciloparalela, de abrir, de correr e projetante, cada uma com sua imagem e sua explicação.",
      },
      {
        lead: "Uma página por produto",
        text: "janelas, portas e portas de correr têm seu próprio espaço, com seus tipos e acabamentos.",
      },
      {
        lead: "O material por dentro",
        text: "o corte do perfil e as cores disponíveis mostram por que o PVC isola.",
      },
      {
        lead: "Dúvidas resolvidas",
        text: "resistência, manutenção e uso externo, respondidos nas perguntas frequentes.",
      },
      {
        lead: "Obras e blog",
        text: "fotos de instalações próprias e artigos para quem ainda está comparando.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "O isolamento acústico não aparece em uma foto e os nomes dos modelos confundem. Era preciso explicar o que muda entre uma janela oscilobatente e uma de correr sem encher a página de termos técnicos.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "O site está no ar em antiruidopvc.pe, com versão mobile, uma página por produto, perguntas frequentes e blog. Não publicamos números de visitas nem de vendas.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Web design",
      "Catálogo de produtos",
      "Versão mobile",
      "WordPress",
      "Elementor",
      "Blog",
      "WhatsApp",
    ],
    heroAlt:
      "Um celular com o site da Decibeles entre hastes de madeira que diminuem de altura, como uma onda sonora que se apaga",
    pieces: [
      {
        alt: "Os cinco modelos de janela da Decibeles: oscilobatente, osciloparalela, de abrir, de correr e projetante",
        caption: "Os cinco modelos, com as imagens do site.",
        lead: "Cinco modelos que se distinguem de relance, antes de ler uma única especificação.",
      },
      {
        alt: "Corte de um perfil de PVC branco com vidro triplo e reforço interno vermelho",
        caption: "O perfil por dentro: vidros, câmaras e reforço.",
      },
      {
        alt: "Cinco cantos de perfil de PVC em marrom, branco, madeira clara, cinza-escuro e vermelho",
        caption: "As cores de perfil que o site oferece.",
      },
      {
        alt: "Um celular com a página de tipos de portas de correr antirruído da Decibeles",
        caption: "A página de portas de correr no celular.",
      },
      {
        alt: "Quatro instalações da Decibeles: portas brancas para um terraço, uma janela com vista para a cidade, uma folha basculante e uma janela escura",
        caption: "Instalações feitas pela Decibeles.",
      },
    ],
    nextTagline: "Site para um fabricante e instalador de janelas em Lima",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/dc-modelos.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/dc-modelos-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/dc-perfil.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/dc-colores.jpg`,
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
          src: `${IMG}/dc-movil.jpg`,
          alt: c.pieces[3].alt,
          caption: c.pieces[3].caption,
        },
        {
          src: `${IMG}/dc-obras.jpg`,
          alt: c.pieces[4].alt,
          caption: c.pieces[4].caption,
        },
      ],
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function AntiruidopvcContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/dc-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="8% 50%"
        heroPositionMobile="30% 50%"
        logo={{ src: `${IMG}/dc-logo.png`, width: 900, height: 536 }}
        liveUrl={data.liveUrl}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "Ventanas Antiruido",
          tagline: c.nextTagline,
          href: "/casos-de-exito/ventanasantiruido",
          image:
            "/images/proyects/ventanasantiruido/ventanasantiruido-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="antiruidopvc" />
        <CaseContactCTA />
      </div>
    </>
  );
}
