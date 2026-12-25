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
  VideoBucle,
} from "~/components/axium/case-producto/case-producto";
import { CaseStrip } from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/dialo.json";
import { useTranslation } from "~/hooks/useTranslation";
import { BotSwitch, type SwitchCopy } from "./BotSwitch";

/**
 * Dialo, Axium's own WhatsApp CRM, second version (2026-12-25). It follows one conversation: at night the bot
 * answers what it knows, hands over what a person has to decide, and in the morning Milagros closes the sale.
 * Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * It shows the system, not the landing (still being redesigned), so there is no live link. Screens captured on
 * 2026-12-25 from a local copy with an invented company; the three answers of the bot are what it really said about
 * the invented price list. The embroidery is a stock photograph (Unsplash, PJ Wallace).
 */

const IMG = "/images/proyects/dialo";
const CASE = `${IMG}/case`;

const CLIENT_COLORS = {
  "--client-petrol": "rgb(15 100 102)",
  "--client-night": "rgb(7 45 48)",
  "--client-peach": "rgb(255 180 138)",
  "--client-cream": "rgb(255 241 231)",
  "--client-note": "rgb(255 250 232)",
  "--client-ball":
    "radial-gradient(circle at 34% 26%, rgb(255 255 255), rgb(255 243 234) 46%, rgb(243 214 195))",
  "--client-ball-shadow":
    "0 1.5rem 2.5rem -1rem rgb(7 45 48 / 0.45), inset 0 -0.75rem 1.5rem rgb(190 120 84 / 0.22)",
  "--client-track-shadow":
    "inset 0 0.5rem 1.75rem rgb(7 45 48 / 0.32), inset 0 -1px 0 rgb(255 255 255 / 0.18)",
} as CSSProperties;

type Block = { title: string; body: string };
type Card = Block & { alt: string };

type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  bot: SwitchCopy;
  chat: Block & { alt: string; points: Block[]; note: string };
  sale: Block & { alt: string; photoAlt: string; wonAlt: string };
  rules: Block & {
    source: string;
    says: string;
    /** `alt` of what it found and of what it answered. */
    cards: (Block & { sourceAlt: string; answerAlt: string })[];
  };
  day: Block & { cards: [Card, Card, Card, Card, Card] };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Un bot que sabe cuándo apagarse",
    heroeAlt:
      "Una laptop con el tablero de ventas de Dialo delante de dos globos de chat en relieve, uno durazno y otro crema, sobre una pared verde petróleo",
    meta: {
      tipologia: ["Tipología", ["Producto propio", "Software"]],
      industria: ["Industria", "Atención y ventas por WhatsApp"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Producto SaaS",
          "Diseño UX/UI",
          "Desarrollo",
          "IA aplicada",
          "Integración con WhatsApp",
          "Identidad de marca",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Bandeja compartida",
          "Bot con IA",
          "Tablero de ventas",
          "Campañas",
          "App instalable",
        ],
      ],
    },
    challenge: {
      title: "El reto",
      body: "Muchos negocios venden por un solo WhatsApp que pasa de mano en mano. Un bot ayuda, pero uno que inventa un precio o promete un descuento es peor que no tener ninguno. Dialo tenía que contestar rápido y saber en qué momento callarse.",
    },
    bot: {
      label: "Bot en esta conversación",
      moments: [
        {
          title: "De noche contesta el bot",
          body: "El taller ya cerró. El precio y el envío los sabe porque el negocio se los enseñó.",
          state: "21:47, bot encendido",
        },
        {
          title: "Hasta que le piden algo que no le toca",
          body: "Un descuento y una muestra los decide una persona. Lo dice y se apaga.",
          state: "21:52, bot encendido",
        },
        {
          title: "Por la mañana sigue Milagros",
          body: "Encuentra el pedido resumido y contesta sin volver a preguntar.",
          state: "09:04, bot apagado",
        },
      ],
      ask: "Necesito 200 polos bordados con mi logo. ¿Cuánto salen y llegan a Arequipa?",
      answer:
        "S/ 37 cada uno, con el bordado incluido. A Arequipa llegan en 3 a 5 días hábiles.",
      askMore:
        "¿Me hacen un descuento por los 200? Y me gustaría ver una muestra.",
      handOff:
        "Eso lo coordina una persona del equipo; le paso tu pedido ahora mismo.",
      noteTitle: "Nota interna del bot",
      note: "Pide un descuento por 200 polos y una muestra física antes de decidir. Está en Arequipa.",
      person:
        "Buenos días, soy Milagros. Por 200 sí podemos mejorarte el precio. ¿A qué dirección te mando la muestra?",
      reply: "Av. Ejército 512. Si llega esta semana, cerramos el pedido.",
    },
    chat: {
      title: "Milagros no empieza de cero",
      body: "El chat, las notas y la venta están en la misma pantalla.",
      alt: "La conversación en Dialo: las respuestas del bot, su nota al equipo, la respuesta de Milagros y, a un lado, el interruptor del bot apagado y el negocio de 200 polos por S/ 7,400",
      points: [
        {
          title: "El resumen",
          body: "Al pasar el chat, el bot deja escrito qué pide el cliente y desde dónde.",
        },
        {
          title: "Las notas del equipo",
          body: "Diego avisa que ese cliente ya compró en marzo. El cliente no lo ve.",
        },
        {
          title: "La venta abierta",
          body: "200 polos, S/\u00a07,400, con su etapa y su responsable.",
        },
      ],
      note: "Confecciones Alba es una empresa inventada para la demostración. Las pantallas son las reales de Dialo.",
    },
    sale: {
      title: "De la pregunta a la venta",
      body: "Cada venta es una tarjeta con su monto. Se arrastra de etapa en etapa y, si se pierde, pide el motivo.",
      alt: "El tablero de ventas de Dialo: la tarjeta de los 200 polos pasa de Propuesta a Ganado y el total de la columna sube",
      photoAlt:
        "Una máquina bordadora trabaja sobre tela oscura tensada en un aro verde",
      wonAlt:
        "La tarjeta del negocio ganado: 200 polos bordados, S/ 7,400, Milagros Torres",
    },
    rules: {
      title: "¿Cómo sabe cuándo callarse?",
      body: "Antes de contestar busca en lo que el negocio le escribió. Le hicimos tres preguntas; estas son sus respuestas, sin retocar.",
      source: "Lo que encontró",
      says: "Lo que respondió",
      cards: [
        {
          title: "¿Hacen envíos a Arequipa?",
          body: "Está escrito, así que contesta.",
          sourceAlt:
            "Encontró Envíos a provincias, con 63 % de coincidencia: enviamos a todo el Perú",
          answerAlt:
            "Respondió: Sí, enviamos a todo el Perú, incluyendo Arequipa, en 3 a 5 días hábiles",
        },
        {
          title: "¿Me hacen un descuento por 200 polos?",
          body: "Lo decide una persona, así que pasa el chat.",
          sourceAlt:
            "Encontró la lista de precios de los polos, con 57 % de coincidencia",
          answerAlt:
            "Respondió: Voy a pasar tu consulta a una persona del equipo que se encarga de los descuentos",
        },
        {
          title: "¿Tienen casacas de cuero?",
          body: "Nadie lo escribió, así que no lo inventa.",
          sourceAlt:
            "Encontró Chalecos y casacas, con 52 % de coincidencia; no menciona el cuero",
          answerAlt:
            "Respondió: No tengo información sobre casacas de cuero. Si deseas, puedo pasarte con un asesor",
        },
      ],
    },
    day: {
      title: "El resto del día",
      body: "Lo mismo, desde la computadora o el celular.",
      cards: [
        {
          title: "Inicio",
          body: "Qué chats y tareas esperan a alguien.",
          alt: "El Inicio de Dialo en el celular: 14 chats sin responder, 22 conversaciones abiertas y la primera respuesta en 5 minutos",
        },
        {
          title: "Plantillas",
          body: "WhatsApp solo deja escribir primero con un mensaje aprobado.",
          alt: "Dos plantillas aprobadas por Meta para una campaña, con su costo por mensaje",
        },
        {
          title: "Campañas",
          body: "Quien no dio permiso queda fuera del envío.",
          alt: "El resultado de una campaña: 471 enviados, 307 leídos, 53 respondieron y 20 fuera por no tener permiso",
        },
        {
          title: "Tareas",
          body: "Cada llamada pendiente, atada a su venta.",
          alt: "La lista de tareas vencidas, cada una con su responsable y su venta",
        },
        {
          title: "Reportes",
          body: "Cuánto tarda la primera respuesta y cuánto se vendió.",
          alt: "Los reportes de Dialo: primera respuesta, conversaciones nuevas, ventas ganadas y tasa de cierre",
        },
      ],
    },
    cta: {
      titulo: "¿Tu equipo vende por WhatsApp?",
      texto:
        "Te mostramos Dialo con tus propias preguntas, o construimos el sistema que te falta.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Dialo es un producto de Axium y está en producción, en la web y como app que se instala en el celular.",
      cifras: [
        { valor: "1", texto: "número de WhatsApp para todo el equipo" },
        {
          valor: "3",
          texto: "formas de enseñarle al bot: texto, página web o PDF",
        },
        { valor: "4", texto: "pasos antes de que salga una campaña" },
      ],
    },
    nextTagline: "La web de una empresa de alimentación y limpieza",
  },
  en: {
    titulo: "A bot that knows when to switch off",
    heroeAlt:
      "A laptop with Dialo's sales board in front of two chat bubbles in relief, one peach and one cream, against a petrol green wall",
    meta: {
      tipologia: ["Typology", ["Own product", "Software"]],
      industria: ["Industry", "Support and sales over WhatsApp"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        [
          "SaaS product",
          "UX/UI design",
          "Development",
          "Applied AI",
          "WhatsApp integration",
          "Brand identity",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "Shared inbox",
          "AI bot",
          "Sales board",
          "Campaigns",
          "Installable app",
        ],
      ],
    },
    challenge: {
      title: "The challenge",
      body: "Many businesses sell through a single WhatsApp that goes from hand to hand. A bot helps, but one that makes up a price or promises a discount is worse than none. Dialo had to answer fast and know when to keep quiet.",
    },
    bot: {
      label: "Bot in this conversation",
      moments: [
        {
          title: "At night the bot answers",
          body: "The workshop is closed. It knows the price and the shipping because the business taught it.",
          state: "21:47, bot on",
        },
        {
          title: "Until they ask for something that is not its call",
          body: "A discount and a sample are decided by a person. It says so and switches off.",
          state: "21:52, bot on",
        },
        {
          title: "In the morning Milagros takes over",
          body: "She finds the order summed up and answers without asking again.",
          state: "09:04, bot off",
        },
      ],
      ask: "I need 200 polo shirts with my logo embroidered. How much are they, and do you ship to Arequipa?",
      answer:
        "S/ 37 each, embroidery included. They reach Arequipa in 3 to 5 working days.",
      askMore:
        "Can I get a discount for the 200? I would also like to see a sample.",
      handOff:
        "Someone from the team takes care of that; I am passing on your order right now.",
      noteTitle: "Internal note from the bot",
      note: "Asks for a discount on 200 polo shirts and a physical sample before deciding. Based in Arequipa.",
      person:
        "Good morning, this is Milagros. For 200 we can improve the price. What address should I send the sample to?",
      reply: "Av. Ejército 512. If it gets here this week, we have a deal.",
    },
    chat: {
      title: "Milagros does not start from scratch",
      body: "The chat, the notes and the sale are on the same screen.",
      alt: "The conversation in Dialo: the answers of the bot, its note for the team, the reply from Milagros and, on the side, the bot switched off and the deal of 200 polo shirts for S/ 7,400",
      points: [
        {
          title: "The summary",
          body: "When it hands the chat over, the bot writes down what the client wants and from where.",
        },
        {
          title: "The team's notes",
          body: "Diego points out that this client already bought in March. The client cannot see it.",
        },
        {
          title: "The open deal",
          body: "200 polo shirts, S/\u00a07,400, with its stage and its owner.",
        },
      ],
      note: "Confecciones Alba is a company made up for the demo. The screens are the real ones of Dialo.",
    },
    sale: {
      title: "From the question to the sale",
      body: "Each deal is a card with its amount. You drag it from stage to stage and, if it is lost, it asks why.",
      alt: "Dialo's sales board: the card of the 200 polo shirts goes from Proposal to Won and the total of the column goes up",
      photoAlt:
        "An embroidery machine at work on dark cloth stretched in a green hoop",
      wonAlt:
        "The card of the deal won: 200 embroidered polo shirts, S/ 7,400, Milagros Torres",
    },
    rules: {
      title: "How does it know when to keep quiet?",
      body: "Before answering it looks in what the business wrote for it. We asked it three questions; these are its answers, untouched (in Spanish).",
      source: "What it found",
      says: "What it answered",
      cards: [
        {
          title: "Do you ship to Arequipa?",
          body: "It is written down, so it answers.",
          sourceAlt:
            "It found Shipping to the provinces, a 63% match: we ship to all of Peru",
          answerAlt:
            "It answered: Yes, we ship to all of Peru, including Arequipa, in 3 to 5 working days",
        },
        {
          title: "Can I get a discount for 200 polo shirts?",
          body: "A person decides, so it hands the chat over.",
          sourceAlt: "It found the price list of the polo shirts, a 57% match",
          answerAlt:
            "It answered: I will pass your question to the person on the team who handles discounts",
        },
        {
          title: "Do you have leather jackets?",
          body: "Nobody wrote it down, so it does not make it up.",
          sourceAlt:
            "It found Vests and jackets, a 52% match; it does not mention leather",
          answerAlt:
            "It answered: I have no information about leather jackets. If you like, I can pass you to an adviser",
        },
      ],
    },
    day: {
      title: "The rest of the day",
      body: "All the same, from the computer or the phone.",
      cards: [
        {
          title: "Home",
          body: "Which chats and tasks are waiting for someone.",
          alt: "Dialo's home on a phone: 14 chats without an answer, 22 open conversations and a first reply in 5 minutes",
        },
        {
          title: "Templates",
          body: "WhatsApp only lets you write first with an approved message.",
          alt: "Two templates approved by Meta for a campaign, with their cost per message",
        },
        {
          title: "Campaigns",
          body: "Anyone who did not opt in is left out.",
          alt: "The result of a campaign: 471 sent, 307 read, 53 replied and 20 left out for lack of permission",
        },
        {
          title: "Tasks",
          body: "Each pending call, tied to its deal.",
          alt: "The list of overdue tasks, each one with its owner and its deal",
        },
        {
          title: "Reports",
          body: "How long the first reply takes and how much was sold.",
          alt: "Dialo's reports: first reply, new conversations, deals won and closing rate",
        },
      ],
    },
    cta: {
      titulo: "Does your team sell over WhatsApp?",
      texto:
        "We can show you Dialo with your own questions, or build the system you are missing.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Dialo is an Axium product and it is in production, on the web and as an app you install on the phone.",
      cifras: [
        { valor: "1", texto: "WhatsApp number for the whole team" },
        {
          valor: "3",
          texto: "ways to teach the bot: text, website or PDF",
        },
        { valor: "4", texto: "steps before a campaign goes out" },
      ],
    },
    nextTagline: "The website of a catering and cleaning company",
  },
  pt: {
    titulo: "Um bot que sabe a hora de se desligar",
    heroeAlt:
      "Um notebook com o quadro de vendas do Dialo diante de dois balões de chat em relevo, um pêssego e outro creme, sobre uma parede verde petróleo",
    meta: {
      tipologia: ["Tipologia", ["Produto próprio", "Software"]],
      industria: ["Setor", "Atendimento e vendas pelo WhatsApp"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Produto SaaS",
          "Design UX/UI",
          "Desenvolvimento",
          "IA aplicada",
          "Integração com WhatsApp",
          "Identidade de marca",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Caixa de entrada compartilhada",
          "Bot com IA",
          "Quadro de vendas",
          "Campanhas",
          "App instalável",
        ],
      ],
    },
    challenge: {
      title: "O desafio",
      body: "Muitos negócios vendem por um único WhatsApp que passa de mão em mão. Um bot ajuda, mas um que inventa um preço ou promete um desconto é pior do que nenhum. O Dialo tinha que responder rápido e saber a hora de se calar.",
    },
    bot: {
      label: "Bot nesta conversa",
      moments: [
        {
          title: "De noite quem responde é o bot",
          body: "A oficina já fechou. O preço e o envio ele sabe porque o negócio ensinou.",
          state: "21:47, bot ligado",
        },
        {
          title: "Até pedirem algo que não cabe a ele",
          body: "Desconto e amostra quem decide é uma pessoa. Ele avisa e se desliga.",
          state: "21:52, bot ligado",
        },
        {
          title: "De manhã a Milagros continua",
          body: "Encontra o pedido resumido e responde sem perguntar de novo.",
          state: "09:04, bot desligado",
        },
      ],
      ask: "Preciso de 200 camisas polo bordadas com o meu logo. Quanto custam e entregam em Arequipa?",
      answer:
        "S/ 37 cada uma, com o bordado incluído. Em Arequipa chegam em 3 a 5 dias úteis.",
      askMore: "Fazem um desconto pelas 200? E gostaria de ver uma amostra.",
      handOff:
        "Isso quem coordena é uma pessoa da equipe; já estou passando o seu pedido.",
      noteTitle: "Nota interna do bot",
      note: "Pede desconto por 200 camisas polo e uma amostra física antes de decidir. Está em Arequipa.",
      person:
        "Bom dia, sou a Milagros. Por 200 podemos melhorar o preço. Para qual endereço envio a amostra?",
      reply: "Av. Ejército 512. Se chegar esta semana, fechamos o pedido.",
    },
    chat: {
      title: "A Milagros não começa do zero",
      body: "O chat, as notas e a venda estão na mesma tela.",
      alt: "A conversa no Dialo: as respostas do bot, a nota para a equipe, a resposta da Milagros e, ao lado, o bot desligado e o negócio de 200 camisas polo por S/ 7,400",
      points: [
        {
          title: "O resumo",
          body: "Ao passar o chat, o bot deixa escrito o que o cliente pede e de onde.",
        },
        {
          title: "As notas da equipe",
          body: "O Diego avisa que esse cliente já comprou em março. O cliente não vê.",
        },
        {
          title: "A venda aberta",
          body: "200 camisas polo, S/\u00a07,400, com a etapa e o responsável.",
        },
      ],
      note: "Confecciones Alba é uma empresa inventada para a demonstração. As telas são as reais do Dialo.",
    },
    sale: {
      title: "Da pergunta à venda",
      body: "Cada venda é um cartão com o seu valor. Arrasta-se de etapa em etapa e, se for perdida, pede o motivo.",
      alt: "O quadro de vendas do Dialo: o cartão das 200 camisas polo passa de Proposta a Ganho e o total da coluna sobe",
      photoAlt:
        "Uma máquina de bordar trabalha sobre tecido escuro esticado em um bastidor verde",
      wonAlt:
        "O cartão do negócio ganho: 200 camisas polo bordadas, S/ 7,400, Milagros Torres",
    },
    rules: {
      title: "Como ele sabe a hora de se calar?",
      body: "Antes de responder ele procura no que o negócio escreveu. Fizemos três perguntas; estas são as respostas dele, sem retoques (em espanhol).",
      source: "O que encontrou",
      says: "O que respondeu",
      cards: [
        {
          title: "Entregam em Arequipa?",
          body: "Está escrito, então responde.",
          sourceAlt:
            "Encontrou Envios às províncias, com 63% de coincidência: enviamos para todo o Peru",
          answerAlt:
            "Respondeu: Sim, enviamos para todo o Peru, incluindo Arequipa, em 3 a 5 dias úteis",
        },
        {
          title: "Fazem desconto por 200 camisas polo?",
          body: "Quem decide é uma pessoa, então passa o chat.",
          sourceAlt:
            "Encontrou a lista de preços das camisas polo, com 57% de coincidência",
          answerAlt:
            "Respondeu: Vou passar a sua consulta para a pessoa da equipe que cuida dos descontos",
        },
        {
          title: "Têm jaquetas de couro?",
          body: "Ninguém escreveu, então não inventa.",
          sourceAlt:
            "Encontrou Coletes e jaquetas, com 52% de coincidência; não menciona couro",
          answerAlt:
            "Respondeu: Não tenho informação sobre jaquetas de couro. Se quiser, posso passar você para um assessor",
        },
      ],
    },
    day: {
      title: "O resto do dia",
      body: "Tudo igual, no computador ou no celular.",
      cards: [
        {
          title: "Início",
          body: "Quais chats e tarefas esperam alguém.",
          alt: "O Início do Dialo no celular: 14 chats sem resposta, 22 conversas abertas e a primeira resposta em 5 minutos",
        },
        {
          title: "Modelos",
          body: "O WhatsApp só deixa escrever primeiro com uma mensagem aprovada.",
          alt: "Dois modelos aprovados pela Meta para uma campanha, com o custo por mensagem",
        },
        {
          title: "Campanhas",
          body: "Quem não deu permissão fica fora do envio.",
          alt: "O resultado de uma campanha: 471 enviadas, 307 lidas, 53 responderam e 20 de fora por falta de permissão",
        },
        {
          title: "Tarefas",
          body: "Cada ligação pendente, ligada à sua venda.",
          alt: "A lista de tarefas vencidas, cada uma com o responsável e a sua venda",
        },
        {
          title: "Relatórios",
          body: "Quanto demora a primeira resposta e quanto se vendeu.",
          alt: "Os relatórios do Dialo: primeira resposta, conversas novas, vendas ganhas e taxa de fechamento",
        },
      ],
    },
    cta: {
      titulo: "A sua equipe vende pelo WhatsApp?",
      texto:
        "Mostramos o Dialo com as suas próprias perguntas, ou construímos o sistema que falta.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O Dialo é um produto da Axium e está em produção, na web e como app que se instala no celular.",
      cifras: [
        { valor: "1", texto: "número de WhatsApp para toda a equipe" },
        {
          valor: "3",
          texto: "formas de ensinar o bot: texto, site ou PDF",
        },
        { valor: "4", texto: "passos antes de uma campanha sair" },
      ],
    },
    nextTagline: "O site de uma empresa de alimentação e limpeza",
  },
};

/** What Milagros finds: the real screen, and three things to look at in it. */
function Chat({ c }: { c: Copy["chat"] }) {
  return (
    <Band tone="light" className="bg-(--client-cream)">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:pr-8">
          <Heading tone="light" title={c.title} body={c.body} />
          <ul className="mt-10 md:mt-14">
            {c.points.map(({ title, body }, i) => (
              <li key={title} className="border-t border-ink/15 py-5">
                <Aparece retraso={i * 0.06}>
                  <h3 className="text-copy font-medium">{title}</h3>
                  <p className="mt-1 text-copy text-ink/75">{body}</p>
                </Aparece>
              </li>
            ))}
          </ul>
        </div>
        <Aparece className="lg:col-span-7">
          <div className="relative aspect-4/5 overflow-hidden rounded-card shadow-piece md:hidden">
            <Image
              src={`${CASE}/thread-phone.webp`}
              alt={c.alt}
              fill
              quality={90}
              sizes="92vw"
              className="object-cover object-top"
            />
          </div>
          <Image
            src={`${CASE}/thread.webp`}
            alt={c.alt}
            width={1763}
            height={1915}
            quality={90}
            sizes="(min-width: 1024px) 56vw, 92vw"
            className="h-auto w-full rounded-card shadow-piece max-md:hidden"
          />
          <p className="mt-5 text-copy-sm text-ink/70">{c.note}</p>
        </Aparece>
      </div>
    </Band>
  );
}

/** The deal reaches «Won», and the order is on the machine. */
function Sale({ c }: { c: Copy["sale"] }) {
  return (
    <>
      <Band className="bg-(--client-night)">
        <Heading title={c.title} body={c.body} className="max-w-2xl" />
        <Aparece className="mt-12 md:mt-16">
          {/* On the phone, the two last columns: with the three the text cannot be read */}
          <div className="relative aspect-6/5 overflow-hidden rounded-card md:aspect-[900/506]">
            <VideoBucle
              src={`${CASE}/board.mp4`}
              poster={`${CASE}/board-poster.webp`}
              alt={c.alt}
              className="object-right"
            />
          </div>
        </Aparece>
      </Band>
      <div
        data-nav-theme="dark"
        className="relative aspect-4/5 overflow-hidden sm:aspect-video lg:aspect-21/9"
      >
        <Image
          src={`${CASE}/embroidery.jpg`}
          alt={c.photoAlt}
          fill
          quality={90}
          sizes="(min-width: 640px) 100vw, 180vw"
          className="object-cover object-[38%_24%]"
        />
        <div className="container-section absolute inset-x-0 bottom-0 pb-6 md:pb-12">
          <div className="content-section">
            <Aparece className="w-68">
              <Image
                src={`${CASE}/won.webp`}
                alt={c.wonAlt}
                width={544}
                height={232}
                quality={90}
                sizes="17rem"
                className="h-auto w-full rounded-xl shadow-piece"
              />
            </Aparece>
          </div>
        </div>
      </div>
    </>
  );
}

/** Three questions to the bot: the text it found and what it said. */
function Rules({ c }: { c: Copy["rules"] }) {
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-6">
        {c.cards.map(({ title, body, sourceAlt, answerAlt }, i) => (
          <Aparece
            key={title}
            retraso={i * 0.08}
            className="flex flex-col rounded-card bg-(--client-cream) p-5 md:p-7"
          >
            <h3 className="text-step-title">“{title}”</h3>
            <p className="mt-3 text-copy text-ink/75">{body}</p>
            <div className="mt-auto pt-8">
              <p className="text-caption text-ink/70">{c.source}</p>
              <Image
                src={`${CASE}/source-${i + 1}.webp`}
                alt={sourceAlt}
                width={PIECES[i]?.[0]}
                height={PIECES[i]?.[1]}
                quality={90}
                sizes="(min-width: 1024px) 28vw, 84vw"
                className="mt-2 h-auto w-full rounded-lg"
              />
              <p className="mt-5 text-caption text-ink/70">{c.says}</p>
              <Image
                src={`${CASE}/answer-${i + 1}.webp`}
                alt={answerAlt}
                width={PIECES[i]?.[0]}
                height={PIECES[i]?.[2]}
                quality={90}
                sizes="(min-width: 1024px) 28vw, 84vw"
                className="mt-2 h-auto w-full rounded-lg"
              />
            </div>
          </Aparece>
        ))}
      </div>
    </Band>
  );
}

/** Size of the captures of each question: width, height of the source and height of the answer. */
const PIECES = [
  [954, 288, 312],
  [1032, 288, 252],
  [954, 288, 192],
] as const;
const DAY = ["home", "template", "campaign", "tasks", "reports"];

export default function DialoContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={data.accent.deep}
        titulo={c.titulo}
        logo={{
          src: `${CASE}/logo-white.webp`,
          width: 1196,
          height: 305,
          alt: "Dialo",
        }}
        heroe={{
          src: `${IMG}/dl-hero.jpg`,
          srcMovil: `${IMG}/dialo-portada.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <BotSwitch c={c.bot} />
          <Chat c={c.chat} />
          <Sale c={c.sale} />
          <Rules c={c.rules} />
          <Band>
            <Heading
              title={c.day.title}
              body={c.day.body}
              className="max-w-2xl"
            />
            <div className="mt-12 md:mt-16">
              <CaseStrip
                label={c.day.title}
                items={c.day.cards.map((card, i) => ({
                  ...card,
                  src: `${CASE}/strip-${DAY[i]}.webp`,
                }))}
              />
            </div>
          </Band>
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={data.accent}
        next={{
          name: "Fenalsa",
          tagline: c.nextTagline,
          href: "/casos-de-exito/fenalsa",
          image: "/images/proyects/fenalsa/fenalsa-hero.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="dialo" />
        <CaseContactCTA />
      </div>
    </>
  );
}
