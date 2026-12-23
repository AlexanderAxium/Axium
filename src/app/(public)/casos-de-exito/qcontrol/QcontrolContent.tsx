"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/qcontrol.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Q-Control: personal finance web app by Qinti Tec (landing, three-step flow without an account, summary). Hero and the summary pair are photo mockups (lilac leather wallet, hard raking light) with the real app composed on the screen; the other pieces are crops of the live app with sample data. Steps 1 to 3 have missing accents in their titles (Cuentanos, Cuales, Que gastaste, gastaras, limite): those lines are kept out of every piece until the product fixes them.
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/qcontrol";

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
      "App de finanzas personales para saber en qué se va el dinero, sin crear cuenta",
    meta: [
      ["Estado", "En producción"],
      ["Entregables", "Landing, registro en tres pasos y resumen financiero"],
      ["Industria", "Finanzas personales"],
      ["Plataforma", "App web instalable (Next.js)"],
    ],
    statement:
      "En unos minutos y sin crear cuenta, una persona ve cuánto le queda al mes y cuándo llega a su meta.",
    context:
      "Q-Control es la app de finanzas personales de Qinti Tec. La diseñamos y construimos para que una persona ordene su dinero en tres pasos desde el celular y cree una cuenta solo al final, si quiere guardar su plan.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Empezar sin cuenta",
        text: "la landing promete cinco minutos sin registro, y el flujo pide la cuenta recién al final, para guardar el plan.",
      },
      {
        lead: "De dónde viene el dinero",
        text: "ingreso del mes, saldo actual y las cuentas que usa, del BCP a Yape o efectivo.",
      },
      {
        lead: "Lo que se paga sí o sí",
        text: "alquiler, luz o internet se agregan con un toque, y la app dice cuánto queda.",
      },
      {
        lead: "El gasto del día",
        text: "cada gasto va con su categoría y su cuenta, y si el ritmo de la semana pasa el límite, la app avisa.",
      },
      {
        lead: "Un resumen que se entiende",
        text: "disponible del mes, ahorro posible, meses para la meta y en qué se fue el dinero.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Llevar un presupuesto suele empezar con un formulario largo y una cuenta. Q-Control tenía que dar una respuesta útil en minutos a quien nunca hizo uno, solo con lo que esa persona sabe de memoria.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "La app está en línea en q-control.lumiolearn.com desde abril de 2026, en el celular y en la computadora. No publicamos cifras de uso: las pantallas llevan datos de ejemplo cargados para estas imágenes.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño UX/UI",
      "Desarrollo de producto",
      "Next.js",
      "TypeScript",
      "tRPC",
      "App instalable (PWA)",
    ],
    heroAlt:
      "Un celular con la sección ¿Cómo funciona? de Q-Control sobre una billetera de cuero lila abierta, con luz dura y sombra larga",
    pieces: [
      {
        alt: "Dos pasos del registro de Q-Control: la elección de cuentas (BCP, Interbank, Yape, Plin y efectivo) y los gastos fijos en botones con el total y lo que queda, con datos de ejemplo",
        caption:
          "Paso 1, las cuentas que usa; paso 2, los gastos fijos y lo que queda. Datos de ejemplo.",
        lead: "Primero de dónde viene el dinero y después lo que se paga sí o sí: dos pasos, con botones en vez de formularios.",
      },
      {
        alt: "El paso 3 de Q-Control: las categorías de gasto, la cuenta BCP o Yape y la lista Gastos de hoy con comida, transporte y supermercado, con datos de ejemplo",
        caption: "Paso 3: el gasto del día, con su categoría y su cuenta.",
      },
      {
        alt: "El desglose por categoría del resumen de Q-Control (supermercado, comida y transporte con monto, porcentaje y barra de color) y el cierre Con tu plan tendrás con el botón Crear cuenta y guardar mi plan, con datos de ejemplo",
        caption:
          "En qué se fue el dinero y, al final, la cuenta solo para guardar el plan.",
      },
      {
        alt: "Un celular sobre una billetera de cuero lila muestra el resumen de Q-Control, Tu situación financiera, con disponible del mes, ahorro por mes y meses a la meta, con datos de ejemplo",
        caption:
          "El resumen: disponible del mes, ahorro posible y meses para la meta.",
      },
      {
        alt: "Las preguntas frecuentes de la landing de Q-Control en el celular: si hace falta crear una cuenta, si es gratis y si los datos están seguros",
        caption: "Las dudas antes de empezar, respondidas en la misma página.",
      },
    ],
    nextTagline:
      "La web de una fintech que atiende a personas y a empresas financieras",
  },
  en: {
    tagline:
      "A personal finance app to see where the money goes, no account needed",
    meta: [
      ["Status", "Live"],
      ["Deliverables", "Landing page, three-step flow and financial summary"],
      ["Industry", "Personal finance"],
      ["Platform", "Installable web app (Next.js)"],
    ],
    statement:
      "In a few minutes and without an account, a person sees what is left each month and when they will reach their goal.",
    context:
      "Q-Control is the personal finance app of Qinti Tec. We designed and built it so a person can sort their money in three steps from their phone, and create an account only at the end, if they want to save their plan.",
    highlightsTitle: ["What we", "did"],
    highlights: [
      {
        lead: "Start without an account",
        text: "the landing page promises five minutes without signing up, and the flow only asks for an account at the end, to save the plan.",
      },
      {
        lead: "Where the money comes from",
        text: "monthly income, current balance and the accounts in use, from BCP to Yape or cash.",
      },
      {
        lead: "What has to be paid",
        text: "rent, power or internet are added in one tap, and the app shows what is left.",
      },
      {
        lead: "The day's spending",
        text: "each expense goes with its category and account, and if the week's pace goes over the limit, the app warns.",
      },
      {
        lead: "A summary that reads at a glance",
        text: "money available this month, possible savings, months to the goal and where the money went.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "Keeping a budget usually starts with a long form and an account. Q-Control had to give a useful answer in minutes to someone who never kept one, using only what that person knows by heart.",
    outcomesTitle: "What we delivered",
    outcomes:
      "The app has been live at q-control.lumiolearn.com since April 2026, on phone and computer. We do not publish usage figures: the screens show sample data entered for these images.",
    stackTitle: "Disciplines and technology",
    stack: [
      "UX/UI design",
      "Product development",
      "Next.js",
      "TypeScript",
      "tRPC",
      "Installable app (PWA)",
    ],
    heroAlt:
      "A phone showing the Q-Control How it works section on an open lilac leather wallet, under hard light with a long shadow",
    pieces: [
      {
        alt: "Two steps of the Q-Control flow: choosing accounts (BCP, Interbank, Yape, Plin and cash) and fixed expenses as buttons with the total and what is left, with sample data",
        caption:
          "Step 1, the accounts in use; step 2, fixed expenses and what is left. Sample data.",
        lead: "First where the money comes from, then what has to be paid no matter what: two steps, with buttons instead of forms.",
      },
      {
        alt: "Step 3 of Q-Control: spending categories, the BCP or Yape account and the Today's expenses list with food, transport and groceries, with sample data",
        caption: "Step 3: the day's spending, with its category and account.",
      },
      {
        alt: "The Q-Control summary breakdown by category (groceries, food and transport with amount, percentage and a coloured bar) and the closing With your plan you get block with the Create account and save my plan button, with sample data",
        caption:
          "Where the money went and, at the end, an account only to save the plan.",
      },
      {
        alt: "A phone on a lilac leather wallet shows the Q-Control summary, Your financial situation, with monthly available money, savings per month and months to the goal, with sample data",
        caption:
          "The summary: money available this month, possible savings and months to the goal.",
      },
      {
        alt: "The FAQ of the Q-Control landing on mobile: whether an account is needed, whether it is free and whether the data is safe",
        caption:
          "The questions people have before starting, answered on the same page.",
      },
    ],
    nextTagline:
      "The website of a fintech that serves people and financial companies",
  },
  pt: {
    tagline:
      "App de finanças pessoais para saber para onde vai o dinheiro, sem criar conta",
    meta: [
      ["Status", "Em produção"],
      ["Entregas", "Landing, cadastro em três passos e resumo financeiro"],
      ["Setor", "Finanças pessoais"],
      ["Plataforma", "App web instalável (Next.js)"],
    ],
    statement:
      "Em poucos minutos e sem criar conta, a pessoa vê quanto sobra no mês e quando chega à sua meta.",
    context:
      "Q-Control é o app de finanças pessoais da Qinti Tec. Desenhamos e construímos o app para que a pessoa organize seu dinheiro em três passos pelo celular e crie uma conta só no fim, se quiser salvar o plano.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Começar sem conta",
        text: "a landing promete cinco minutos sem cadastro, e o fluxo só pede a conta no fim, para salvar o plano.",
      },
      {
        lead: "De onde vem o dinheiro",
        text: "renda do mês, saldo atual e as contas que usa, do BCP ao Yape ou dinheiro.",
      },
      {
        lead: "O que se paga de qualquer jeito",
        text: "aluguel, luz ou internet entram com um toque, e o app mostra quanto sobra.",
      },
      {
        lead: "O gasto do dia",
        text: "cada gasto vai com sua categoria e sua conta, e se o ritmo da semana passa do limite, o app avisa.",
      },
      {
        lead: "Um resumo que se entende",
        text: "disponível do mês, economia possível, meses até a meta e para onde foi o dinheiro.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Manter um orçamento costuma começar com um formulário longo e uma conta. O Q-Control precisava dar uma resposta útil em minutos a quem nunca fez um, só com o que essa pessoa sabe de cor.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "O app está no ar em q-control.lumiolearn.com desde abril de 2026, no celular e no computador. Não publicamos números de uso: as telas mostram dados de exemplo inseridos para estas imagens.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Design UX/UI",
      "Desenvolvimento de produto",
      "Next.js",
      "TypeScript",
      "tRPC",
      "App instalável (PWA)",
    ],
    heroAlt:
      "Um celular com a seção Como funciona do Q-Control sobre uma carteira de couro lilás aberta, com luz dura e sombra longa",
    pieces: [
      {
        alt: "Dois passos do cadastro do Q-Control: a escolha de contas (BCP, Interbank, Yape, Plin e dinheiro) e os gastos fixos em botões com o total e o que sobra, com dados de exemplo",
        caption:
          "Passo 1, as contas que usa; passo 2, os gastos fixos e o que sobra. Dados de exemplo.",
        lead: "Primeiro de onde vem o dinheiro e depois o que se paga de qualquer jeito: dois passos, com botões em vez de formulários.",
      },
      {
        alt: "O passo 3 do Q-Control: as categorias de gasto, a conta BCP ou Yape e a lista Gastos de hoje com comida, transporte e supermercado, com dados de exemplo",
        caption: "Passo 3: o gasto do dia, com categoria e conta.",
      },
      {
        alt: "O detalhamento por categoria do resumo do Q-Control (supermercado, comida e transporte com valor, porcentagem e barra colorida) e o fechamento Com seu plano você terá com o botão Criar conta e salvar meu plano, com dados de exemplo",
        caption:
          "Para onde foi o dinheiro e, no fim, a conta só para salvar o plano.",
      },
      {
        alt: "Um celular sobre uma carteira de couro lilás mostra o resumo do Q-Control, Sua situação financeira, com disponível do mês, economia por mês e meses até a meta, com dados de exemplo",
        caption:
          "O resumo: disponível do mês, economia possível e meses até a meta.",
      },
      {
        alt: "As perguntas frequentes da landing do Q-Control no celular: se é preciso criar uma conta, se é grátis e se os dados estão seguros",
        caption: "As dúvidas antes de começar, respondidas na mesma página.",
      },
    ],
    nextTagline:
      "O site de uma fintech que atende pessoas e empresas financeiras",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/qc-pasos.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/qc-pasos-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/qc-hoy.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/qc-desglose.jpg`,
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
          src: `${IMG}/qc-resumen.jpg`,
          alt: c.pieces[3].alt,
          caption: c.pieces[3].caption,
        },
        {
          src: `${IMG}/qc-preguntas.jpg`,
          alt: c.pieces[4].alt,
          caption: c.pieces[4].caption,
        },
      ],
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function QcontrolContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={data.title}
        tagline={c.tagline}
        heroImage={`${IMG}/qc-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="86% 50%"
        heroPositionMobile="59% 50%"
        logo={{ src: `${IMG}/qc-logo.png`, width: 524, height: 144 }}
        liveUrl={data.liveUrl}
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "Qintitec",
          tagline: c.nextTagline,
          href: "/casos-de-exito/qintitec",
          image: "/images/proyects/qintitec/qintitec-cover-plumage.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="qcontrol" />
        <CaseContactCTA />
      </div>
    </>
  );
}
