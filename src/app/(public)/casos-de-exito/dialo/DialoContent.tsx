"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/dialo.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Dialo: Axium's own WhatsApp CRM for teams. The case shows the internal system, not the landing (still being
 * redesigned), so there is no live URL for now. Screens come from a demo company with made up data.
 * Hero: laptop with the sales board and two chat bubbles, sibling of the cover.
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/dialo";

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
  pieces: [Piece, Piece, Piece, Piece, Piece, Piece];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    tagline:
      "El CRM de WhatsApp de Axium, para equipos que atienden y venden por chat",
    meta: [
      ["Estado", "En producción"],
      [
        "Entregables",
        "Bandeja compartida, bot con IA, campañas, ventas y reportes",
      ],
      ["Industria", "Software propio"],
      ["Plataforma", "Web y app instalable (PWA)"],
    ],
    statement:
      "Un número de WhatsApp, todo el equipo atendiendo y un bot que contesta lo que sabe y pasa el resto a una persona.",
    context:
      "Dialo es un producto propio de Axium, hecho en Lima. Lo diseñamos y construimos de punta a punta: la bandeja compartida, el bot con IA que responde con lo que el negocio le enseña, las campañas, el tablero de ventas y los reportes.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Una bandeja para todo el equipo",
        text: "el número del negocio, con chats asignados, sin responder, etiquetas y notas internas que el cliente no ve.",
      },
      {
        lead: "Un bot que no inventa",
        text: "contesta solo con la base de conocimiento del negocio: textos, su página web o un PDF.",
      },
      {
        lead: "El paso a una persona",
        text: "cuando no sabe o el cliente quiere comprar, se apaga, pasa el chat y deja un resumen para el equipo.",
      },
      {
        lead: "Campañas con permiso",
        text: "solo con plantillas aprobadas por Meta y solo a quien aceptó recibir mensajes y no se dio de baja.",
      },
      {
        lead: "Ventas por etapa",
        text: "cada negocio con monto, responsable y fecha, y se arrastra de una etapa a otra en el tablero.",
      },
      {
        lead: "Reportes de atención",
        text: "primera respuesta por persona y por bot, conversaciones nuevas, ventas ganadas y de qué anuncio llegó cada contacto.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Un bot que contesta mal es peor que no tener bot. Tenía que responder rápido sin inventar precios ni prometer descuentos, y saber en qué momento dejarle la conversación a una persona sin que el cliente tenga que repetir nada.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "Dialo está en producción como producto propio de Axium, en la web y como app instalable en el celular. No publicamos cifras de uso: las imágenes son de una empresa de demostración con datos inventados.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Producto SaaS",
      "Diseño UX/UI",
      "IA aplicada",
      "Integraciones",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "PostgreSQL",
      "pgvector",
      "API de WhatsApp Business",
      "OpenAI",
    ],
    heroAlt:
      "Una laptop con el tablero de ventas de Dialo delante de dos globos de chat en relieve, uno durazno y otro crema, sobre una pared verde petróleo",
    pieces: [
      {
        alt: "El panel de conversaciones de Dialo con la lista de chats, un hilo con notas internas y la ficha del cliente, junto a un celular con el mismo hilo",
        caption:
          "La bandeja compartida: el hilo, la ficha del cliente y su negocio abierto, en el panel y en el celular.",
        lead: "Del bot a la persona en el mismo hilo: la nota de paso, la respuesta y el dato del compañero, sin salir del chat.",
      },
      {
        alt: "La configuración del bot de Dialo: bot encendido, tono cercano y el paso a una persona cuando no sepa la respuesta",
        caption: "Bot e IA: cómo habla y cuándo le pasa el chat a una persona.",
      },
      {
        alt: "El tablero de ventas de Dialo con una tarjeta en pleno arrastre de la columna Propuesta a Negociación",
        caption:
          "Ventas: un negocio pasa de Propuesta a Negociación arrastrándolo.",
      },
      {
        alt: "Las plantillas aprobadas por Meta para una campaña de Dialo y el resultado: enviados, entregados, leídos, respondieron, fallidos y fuera por no tener permiso",
        caption:
          "Una campaña con plantilla aprobada por Meta y su resultado, envío por envío.",
      },
      {
        alt: "Un celular con el Inicio de Dialo: chats sin responder, conversaciones abiertas, contactos nuevos y primera respuesta",
        caption:
          "Inicio en la app instalada: lo que el negocio tiene que atender hoy.",
      },
      {
        alt: "Los reportes de Dialo con la primera respuesta por día y una tabla que la separa por persona y por bot",
        caption:
          "Reportes: primera respuesta, conversaciones nuevas, ventas ganadas y tasa de cierre de los últimos 30 días.",
        lead: "Cuánto tarda el negocio en responder, medido por persona y por bot.",
      },
    ],
    nextTagline: "Tienda online, local y comprobantes SUNAT con el mismo stock",
  },
  en: {
    tagline: "Axium's WhatsApp CRM, for teams that support and sell over chat",
    meta: [
      ["Status", "In production"],
      ["Deliverables", "Shared inbox, AI bot, campaigns, sales and reports"],
      ["Industry", "Own product"],
      ["Platform", "Web and installable app (PWA)"],
    ],
    statement:
      "One WhatsApp number, the whole team answering, and a bot that replies to what it knows and hands the rest to a person.",
    context:
      "Dialo is an Axium product, made in Lima. We designed and built it end to end: the shared inbox, the AI bot that answers with what the business teaches it, campaigns, the sales board and the reports.",
    highlightsTitle: ["What we", "built"],
    highlights: [
      {
        lead: "One inbox for the whole team",
        text: "the business number, with assigned and unanswered chats, labels and internal notes the customer never sees.",
      },
      {
        lead: "A bot that does not make things up",
        text: "it answers only from the business knowledge base: texts, its web page or a PDF.",
      },
      {
        lead: "The handoff to a person",
        text: "when it does not know or the customer wants to buy, it switches off, passes the chat and leaves a summary for the team.",
      },
      {
        lead: "Campaigns with consent",
        text: "only with Meta approved templates and only to people who opted in and did not unsubscribe.",
      },
      {
        lead: "Sales by stage",
        text: "every deal with an amount, an owner and a date, dragged from one stage to the next on the board.",
      },
      {
        lead: "Support reports",
        text: "first response per person and per bot, new conversations, won deals and which ad each contact came from.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "A bot that answers badly is worse than no bot. It had to reply fast without inventing prices or promising discounts, and know when to hand the conversation to a person without the customer having to repeat anything.",
    outcomesTitle: "What we delivered",
    outcomes:
      "Dialo is in production as an Axium product, on the web and as an app you can install on your phone. We do not publish usage figures: the images come from a demo company with made up data.",
    stackTitle: "Disciplines and technology",
    stack: [
      "SaaS product",
      "UX/UI design",
      "Applied AI",
      "Integrations",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "PostgreSQL",
      "pgvector",
      "WhatsApp Business API",
      "OpenAI",
    ],
    heroAlt:
      "A laptop showing Dialo's sales board in front of two raised chat bubbles, one peach and one cream, on a petrol green wall",
    pieces: [
      {
        alt: "Dialo's conversations panel with the chat list, a thread with internal notes and the customer card, next to a phone with the same thread",
        caption:
          "The shared inbox: the thread, the customer card and the open deal, on the desktop and on the phone.",
        lead: "From the bot to a person in the same thread: the handoff note, the reply and a teammate's tip, without leaving the chat.",
      },
      {
        alt: "Dialo's bot settings: bot on, friendly tone and the handoff to a person when it does not know the answer",
        caption:
          "Bot and AI: how it talks and when it hands the chat to a person.",
      },
      {
        alt: "Dialo's sales board with a card being dragged from the Proposal column to Negotiation",
        caption:
          "Sales: a deal moves from Proposal to Negotiation by dragging it.",
      },
      {
        alt: "Meta approved templates for a Dialo campaign and the result: sent, delivered, read, replied, failed and left out for lack of consent",
        caption:
          "A campaign with a Meta approved template and its result, send by send.",
      },
      {
        alt: "A phone with Dialo's Home: unanswered chats, open conversations, new contacts and first response",
        caption:
          "Home in the installed app: what the business has to handle today.",
      },
      {
        alt: "Dialo's reports with first response by day and a table that splits it per person and per bot",
        caption:
          "Reports: first response, new conversations, won deals and close rate for the last 30 days.",
        lead: "How long the business takes to reply, measured per person and per bot.",
      },
    ],
    nextTagline: "Online store, shop counter and invoicing on one stock",
  },
  pt: {
    tagline:
      "O CRM de WhatsApp da Axium, para equipes que atendem e vendem pelo chat",
    meta: [
      ["Status", "Em produção"],
      [
        "Entregas",
        "Caixa compartilhada, bot com IA, campanhas, vendas e relatórios",
      ],
      ["Setor", "Produto próprio"],
      ["Plataforma", "Web e app instalável (PWA)"],
    ],
    statement:
      "Um número de WhatsApp, a equipe toda atendendo e um bot que responde o que sabe e passa o resto para uma pessoa.",
    context:
      "Dialo é um produto próprio da Axium, feito em Lima. Nós o desenhamos e construímos de ponta a ponta: a caixa de entrada compartilhada, o bot com IA que responde com o que a empresa ensina, as campanhas, o quadro de vendas e os relatórios.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Uma caixa para a equipe toda",
        text: "o número da empresa, com conversas atribuídas, sem resposta, etiquetas e notas internas que o cliente não vê.",
      },
      {
        lead: "Um bot que não inventa",
        text: "responde só com a base de conhecimento da empresa: textos, a página web ou um PDF.",
      },
      {
        lead: "A passagem para uma pessoa",
        text: "quando não sabe ou o cliente quer comprar, ele se desliga, passa a conversa e deixa um resumo para a equipe.",
      },
      {
        lead: "Campanhas com permissão",
        text: "só com modelos aprovados pela Meta e só para quem aceitou receber mensagens e não pediu para sair.",
      },
      {
        lead: "Vendas por etapa",
        text: "cada negócio com valor, responsável e data, arrastado de uma etapa para outra no quadro.",
      },
      {
        lead: "Relatórios de atendimento",
        text: "primeira resposta por pessoa e por bot, conversas novas, vendas ganhas e de qual anúncio veio cada contato.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Um bot que responde mal é pior do que não ter bot. Ele precisava responder rápido sem inventar preços nem prometer descontos, e saber o momento de passar a conversa para uma pessoa sem que o cliente precise repetir nada.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "Dialo está em produção como produto próprio da Axium, na web e como app instalável no celular. Não publicamos números de uso: as imagens são de uma empresa de demonstração com dados inventados.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Produto SaaS",
      "Design UX/UI",
      "IA aplicada",
      "Integrações",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "PostgreSQL",
      "pgvector",
      "API do WhatsApp Business",
      "OpenAI",
    ],
    heroAlt:
      "Um laptop com o quadro de vendas do Dialo diante de dois balões de conversa em relevo, um pêssego e outro creme, sobre uma parede verde-petróleo",
    pieces: [
      {
        alt: "O painel de conversas do Dialo com a lista de chats, uma conversa com notas internas e a ficha do cliente, ao lado de um celular com a mesma conversa",
        caption:
          "A caixa compartilhada: a conversa, a ficha do cliente e o negócio aberto, no painel e no celular.",
        lead: "Do bot para a pessoa na mesma conversa: a nota de passagem, a resposta e a dica do colega, sem sair do chat.",
      },
      {
        alt: "A configuração do bot do Dialo: bot ligado, tom próximo e a passagem para uma pessoa quando não souber a resposta",
        caption:
          "Bot e IA: como ele fala e quando passa a conversa para uma pessoa.",
      },
      {
        alt: "O quadro de vendas do Dialo com um cartão sendo arrastado da coluna Proposta para Negociação",
        caption:
          "Vendas: um negócio passa de Proposta para Negociação arrastando.",
      },
      {
        alt: "Os modelos aprovados pela Meta para uma campanha do Dialo e o resultado: enviados, entregues, lidos, responderam, falharam e ficaram fora por falta de permissão",
        caption:
          "Uma campanha com modelo aprovado pela Meta e seu resultado, envio por envio.",
      },
      {
        alt: "Um celular com o Início do Dialo: conversas sem resposta, conversas abertas, contatos novos e primeira resposta",
        caption:
          "Início no app instalado: o que a empresa precisa atender hoje.",
      },
      {
        alt: "Os relatórios do Dialo com a primeira resposta por dia e uma tabela que a separa por pessoa e por bot",
        caption:
          "Relatórios: primeira resposta, conversas novas, vendas ganhas e taxa de fechamento dos últimos 30 dias.",
        lead: "Quanto tempo a empresa leva para responder, medido por pessoa e por bot.",
      },
    ],
    nextTagline: "Loja online, balcão e notas fiscais com o mesmo estoque",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/dl-bandeja.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/dl-bandeja-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/dl-bot.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/dl-embudo.jpg`,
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
          src: `${IMG}/dl-campana.jpg`,
          alt: c.pieces[3].alt,
          caption: c.pieces[3].caption,
        },
        {
          src: `${IMG}/dl-celular.jpg`,
          alt: c.pieces[4].alt,
          caption: c.pieces[4].caption,
        },
      ],
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    {
      kind: "wide",
      lead: c.pieces[5].lead,
      image: {
        src: `${IMG}/dl-reportes.jpg`,
        alt: c.pieces[5].alt,
        caption: c.pieces[5].caption,
        mobileSrc: `${IMG}/dl-reportes-movil.jpg`,
      },
    },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function DialoContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/dl-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="82% 50%"
        heroPositionMobile="40% 50%"
        logo={{ src: `${IMG}/dl-logo.png`, width: 1126, height: 288 }}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "Vendiq",
          tagline: c.nextTagline,
          href: "/casos-de-exito/vendiq",
          image: "/images/proyects/vendiq/vendiq-portada-laptop.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="dialo" />
        <CaseContactCTA />
      </div>
    </>
  );
}
