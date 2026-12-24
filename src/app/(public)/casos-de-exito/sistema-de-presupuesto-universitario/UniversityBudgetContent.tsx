"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/sistema-de-presupuesto-universitario.json";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Budgeting and spending control system for a private university in Lima (confidential client). It is named by
 * what it does: the product has no public name (Alexander, 2026-12-24).
 * No live URL, no client name, logo, initials, campuses or people; the screens come from a demo database with
 * made up figures and generic names. Hero: tablet with the Month by month screen on petrol blue microcement
 * blocks, sibling of the cover; on phones the crop falls on the wall (heroPositionMobile).
 *
 * The accent (the client's brand) lives in the case JSON, not here: the design probe keeps hex out
 * of the components.
 */

const IMG = "/images/proyects/presupuesto-universitario";

type Piece = { alt: string; caption: string; lead?: string };

type Copy = {
  /** What the system does: it has no public name */
  name: string;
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
    name: "Sistema de presupuesto universitario",
    tagline:
      "Software especializado para formular, aprobar y controlar el presupuesto de una universidad privada de Lima",
    meta: [
      ["Estado", "En producción"],
      ["Entregables", "Formulación, aprobación, ejecución mensual y reportes"],
      ["Industria", "Educación superior"],
      ["Plataforma", "Sistema web con acceso por roles"],
    ],
    statement:
      "Cada unidad formula su presupuesto, Planificación lo revisa y lo aprueba, y cada mes el gasto real se compara con lo planificado: todo en un solo sistema.",
    context:
      "Es el sistema de presupuesto y control de gasto que diseñamos y construimos para una universidad privada de Lima. Sigue la forma en que una universidad piensa su presupuesto: por unidad, por sede y por dirección, con el gasto real del sistema contable.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "El presupuesto, por unidad",
        text: "cada facultad u oficina lo formula en pestañas, con la tendencia de cierre del año como referencia.",
      },
      {
        lead: "Presentar, observar, aprobar",
        text: "cada presupuesto pasa por estados y guarda quién lo presentó, quién lo devolvió y por qué.",
      },
      {
        lead: "El gasto real, cada mes",
        text: "se carga el archivo del sistema contable y el mes pasa cinco controles antes de cerrarse.",
      },
      {
        lead: "Alertas con criterio",
        text: "marcan lo que se aparta de lo esperado según el ritmo del año anterior y piden una explicación.",
      },
      {
        lead: "Reportes por dirección",
        text: "cada dirección suma sus oficinas; también por sede y por facultad, con descarga en Excel.",
      },
      {
        lead: "Permisos por rol",
        text: "cada persona ve y edita lo que le toca, y cada cambio queda en la auditoría.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "El presupuesto de una universidad no se parece al de una empresa: se reparte entre sedes, facultades y oficinas, depende de cuántos alumnos entran y pasa por varias manos antes de aprobarse. El sistema tenía que seguir esa lógica, no simplificarla.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "El sistema está en producción. No publicamos el nombre ni las cifras del cliente: las imágenes salen de una base de demostración con datos inventados y nombres genéricos.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Sistema a medida",
      "Diseño UX/UI",
      "Modelado de datos",
      "Importación contable",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
    ],
    heroAlt:
      "Una tablet con la pantalla Mes a mes del sistema apoyada sobre dos bloques de microcemento azul petróleo, con luz rasante desde la derecha",
    pieces: [
      {
        alt: "La aprobación del presupuesto en el sistema: los presentados, observados y aprobados, y la tabla con un presupuesto devuelto con el motivo de la observación y otro en borrador",
        caption:
          "Aprobación del presupuesto: cuántos hay en cada estado y un presupuesto devuelto con su motivo.",
        lead: "Cada unidad presenta su presupuesto y Planificación lo aprueba o lo devuelve, con el motivo a la vista.",
      },
      {
        alt: "El presupuesto de una facultad en el sistema: ingresos, gastos, las pestañas del formulario y la tendencia de cierre al lado de cada gasto",
        caption:
          "El presupuesto de una facultad, con la tendencia de cierre al lado de cada gasto.",
      },
      {
        alt: "El cierre mensual del sistema: los meses de 2025 con su estado, el total y los movimientos de noviembre, y cinco de cinco controles cumplidos con el botón para cerrar el mes",
        caption:
          "El cierre del mes: el año de un vistazo y los controles cumplidos antes de cerrarlo.",
      },
      {
        alt: "La tabla de ejecución por sede y facultad del sistema: alumnos, ingresos, becas, gastos y resultado neto por sede, con lo ejecutado a setiembre, la proyección a diciembre y el presupuesto del año",
        caption:
          "Ejecución por sede y facultad: alumnos, ingresos, becas, gastos y resultado neto en una sola tabla.",
        lead: "Lo ejecutado por sede, al lado de la proyección a diciembre y del presupuesto del año.",
      },
      {
        alt: "Filas de alertas del sistema: una alerta por gasto encima de lo esperado, una cerca del límite y una en rango",
        caption:
          "Alertas: una fila por estado, de la alerta a lo que va en rango.",
      },
      {
        alt: "El reporte de gastos por dirección, con facultades y oficinas, su presupuesto, lo gastado, el saldo y el porcentaje de ejecución",
        caption:
          "Gastos por dirección: cada dirección con sus oficinas y su porcentaje de ejecución.",
      },
    ],
    nextTagline:
      "El SaaS contable que empieza donde termina el facturador electrónico",
  },
  en: {
    name: "University budgeting system",
    tagline:
      "Specialized software to draft, approve and track the budget of a private university in Lima",
    meta: [
      ["Status", "In production"],
      ["Deliverables", "Drafting, approval, monthly tracking and reports"],
      ["Industry", "Higher education"],
      ["Platform", "Web system with role based access"],
    ],
    statement:
      "Each unit drafts its budget, Planning reviews and approves it, and every month actual spending is compared with the plan: all in one system.",
    context:
      "It is the budgeting and spending control system we designed and built for a private university in Lima. It follows the way a university thinks about its budget: by unit, by campus and by division, with actual spending from the accounting system.",
    highlightsTitle: ["What we", "built"],
    highlights: [
      {
        lead: "The budget, by unit",
        text: "each faculty or office drafts it in tabs, with the year's closing trend as a reference.",
      },
      {
        lead: "Submit, review, approve",
        text: "every budget moves through statuses and keeps who submitted it, who sent it back and why.",
      },
      {
        lead: "Actual spending, every month",
        text: "the accounting file is loaded and the month runs five checks before it closes.",
      },
      {
        lead: "Alerts with judgment",
        text: "they flag whatever drifts from what was expected, based on last year's pace, and ask for an explanation.",
      },
      {
        lead: "Reports by division",
        text: "each division adds up its offices; also by campus and by faculty, with an Excel download.",
      },
      {
        lead: "Role based permissions",
        text: "each person sees and edits what is theirs, and every change goes to the audit log.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "A university budget is not like a company budget: it is split across campuses, faculties and offices, depends on how many students enroll and goes through several hands before approval. The system had to follow that logic, not simplify it.",
    outcomesTitle: "What we delivered",
    outcomes:
      "The system is in production. We do not publish the client's name or figures: the images come from a demo database with made up data and generic names.",
    stackTitle: "Disciplines and technology",
    stack: [
      "Custom system",
      "UX/UI design",
      "Data modeling",
      "Accounting import",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
    ],
    heroAlt:
      "A tablet showing the system's Month by month screen resting on two petrol blue microcement blocks, under raking light from the right",
    pieces: [
      {
        alt: "Budget approval in the system: the submitted, returned and approved counts, and the table with one budget sent back with the reason and another still a draft",
        caption:
          "Budget approval: how many are in each status and a budget sent back with its reason.",
        lead: "Each unit submits its budget and Planning approves it or sends it back, with the reason in plain sight.",
      },
      {
        alt: "A faculty budget in the system: income, expenses, the form tabs and the closing trend next to each expense",
        caption:
          "A faculty budget, with the closing trend next to every expense.",
      },
      {
        alt: "The monthly close: the months of 2025 with their status, November's total and entries, and five of five checks passed with the button to close the month",
        caption:
          "The monthly close: the year at a glance and the checks passed before closing it.",
      },
      {
        alt: "The execution table by campus and faculty: students, income, scholarships, expenses and net result per campus, with spending to September, the December projection and the year's budget",
        caption:
          "Execution by campus and faculty: students, income, scholarships, expenses and net result in one table.",
        lead: "What was spent by campus, next to the December projection and the year's budget.",
      },
      {
        alt: "Alert rows: an expense above what was expected, one near the limit and one on track",
        caption: "Alerts: one row per status, from an alert to on track.",
      },
      {
        alt: "The spending by division report with faculties and offices, their budget, spending, balance and execution rate",
        caption:
          "Spending by division: each division with its offices and execution rate.",
      },
    ],
    nextTagline:
      "The accounting SaaS that starts where the e-invoicing system ends",
  },
  pt: {
    name: "Sistema de orçamento universitário",
    tagline:
      "Software especializado para elaborar, aprovar e controlar o orçamento de uma universidade privada de Lima",
    meta: [
      ["Status", "Em produção"],
      ["Entregas", "Elaboração, aprovação, execução mensal e relatórios"],
      ["Setor", "Ensino superior"],
      ["Plataforma", "Sistema web com acesso por perfil"],
    ],
    statement:
      "Cada unidade elabora seu orçamento, o Planejamento revisa e aprova, e todo mês o gasto real é comparado com o planejado: tudo em um só sistema.",
    context:
      "É o sistema de orçamento e controle de gastos que desenhamos e construímos para uma universidade privada de Lima. Segue o jeito como uma universidade pensa o orçamento: por unidade, por sede e por diretoria, com o gasto real do sistema contábil.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "O orçamento, por unidade",
        text: "cada faculdade ou escritório o elabora em abas, com a tendência de fechamento do ano como referência.",
      },
      {
        lead: "Enviar, observar, aprovar",
        text: "cada orçamento passa por status e guarda quem o enviou, quem o devolveu e por quê.",
      },
      {
        lead: "O gasto real, todo mês",
        text: "o arquivo do sistema contábil é carregado e o mês passa por cinco controles antes de fechar.",
      },
      {
        lead: "Alertas com critério",
        text: "marcam o que se afasta do esperado pelo ritmo do ano anterior e pedem uma explicação.",
      },
      {
        lead: "Relatórios por diretoria",
        text: "cada diretoria soma seus escritórios; também por sede e por faculdade, com download em Excel.",
      },
      {
        lead: "Permissões por perfil",
        text: "cada pessoa vê e edita o que lhe cabe, e cada mudança fica na auditoria.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "O orçamento de uma universidade não se parece com o de uma empresa: divide-se entre sedes, faculdades e escritórios, depende de quantos alunos entram e passa por várias mãos antes de ser aprovado. O sistema tinha que seguir essa lógica, não simplificá-la.",
    outcomesTitle: "O que entregamos",
    outcomes:
      "O sistema está em produção. Não publicamos o nome nem os números do cliente: as imagens saem de uma base de demonstração com dados inventados e nomes genéricos.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Sistema sob medida",
      "Design UX/UI",
      "Modelagem de dados",
      "Importação contábil",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Better Auth",
    ],
    heroAlt:
      "Um tablet com a tela Mês a mês do sistema apoiado sobre dois blocos de microcimento azul petróleo, com luz rasante vinda da direita",
    pieces: [
      {
        alt: "A aprovação do orçamento no sistema: os enviados, observados e aprovados, e a tabela com um orçamento devolvido com o motivo da observação e outro em rascunho",
        caption:
          "Aprovação do orçamento: quantos há em cada status e um orçamento devolvido com o motivo.",
        lead: "Cada unidade envia seu orçamento e o Planejamento aprova ou devolve, com o motivo à vista.",
      },
      {
        alt: "O orçamento de uma faculdade no sistema: receitas, gastos, as abas do formulário e a tendência de fechamento ao lado de cada gasto",
        caption:
          "O orçamento de uma faculdade, com a tendência de fechamento ao lado de cada gasto.",
      },
      {
        alt: "O fechamento mensal do sistema: os meses de 2025 com seu status, o total e os lançamentos de novembro, e cinco de cinco controles cumpridos com o botão para fechar o mês",
        caption:
          "O fechamento do mês: o ano de relance e os controles cumpridos antes de fechá-lo.",
      },
      {
        alt: "A tabela de execução por sede e faculdade do sistema: alunos, receitas, bolsas, gastos e resultado líquido por sede, com o executado até setembro, a projeção para dezembro e o orçamento do ano",
        caption:
          "Execução por sede e faculdade: alunos, receitas, bolsas, gastos e resultado líquido em uma só tabela.",
        lead: "O executado por sede, ao lado da projeção para dezembro e do orçamento do ano.",
      },
      {
        alt: "Linhas de alertas do sistema: um gasto acima do esperado, um perto do limite e um dentro do esperado",
        caption:
          "Alertas: uma linha por status, do alerta ao que está dentro do esperado.",
      },
      {
        alt: "O relatório de gastos por diretoria, com faculdades e escritórios, orçamento, gasto, saldo e percentual de execução",
        caption:
          "Gastos por diretoria: cada diretoria com seus escritórios e o percentual de execução.",
      },
    ],
    nextTagline: "O SaaS contábil que começa onde o emissor eletrônico termina",
  },
};

function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.pieces[0].lead,
      image: {
        src: `${IMG}/cu-aprobacion.jpg`,
        alt: c.pieces[0].alt,
        caption: c.pieces[0].caption,
        mobileSrc: `${IMG}/cu-aprobacion-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/cu-presupuesto.jpg`,
          alt: c.pieces[1].alt,
          caption: c.pieces[1].caption,
        },
        {
          src: `${IMG}/cu-cierre.jpg`,
          alt: c.pieces[2].alt,
          caption: c.pieces[2].caption,
        },
      ],
    },
    { kind: "text", title: c.challengeTitle, body: c.challenge },
    {
      kind: "wide",
      lead: c.pieces[3].lead,
      image: {
        src: `${IMG}/cu-ejecucion.jpg`,
        alt: c.pieces[3].alt,
        caption: c.pieces[3].caption,
        mobileSrc: `${IMG}/cu-ejecucion-movil.jpg`,
      },
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    {
      kind: "pair",
      images: [
        {
          src: `${IMG}/cu-alertas.jpg`,
          alt: c.pieces[4].alt,
          caption: c.pieces[4].caption,
        },
        {
          src: `${IMG}/cu-direccion.jpg`,
          alt: c.pieces[5].alt,
          caption: c.pieces[5].caption,
        },
      ],
    },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

export default function UniversityBudgetContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        accent={data.accent}
        name={c.name}
        tagline={c.tagline}
        heroImage={`${IMG}/cu-hero.jpg`}
        heroAlt={c.heroAlt}
        heroPosition="80% 50%"
        heroPositionMobile="34% 50%"
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "Fintrace",
          tagline: c.nextTagline,
          href: "/casos-de-exito/fintrace",
          image: "/images/proyects/fintrace/fintrace-portada-hoja.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="sistema-de-presupuesto-universitario" />
        <CaseContactCTA />
      </div>
    </>
  );
}
