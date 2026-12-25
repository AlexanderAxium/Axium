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
  CaseProducto,
  type CaseProductoProps,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseScene,
  SceneImage,
  SceneStep,
} from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import data from "~/data/cases/sistema-de-presupuesto-universitario.json";
import { useTranslation } from "~/hooks/useTranslation";
import { type YearCopy, YearLine } from "./YearLine";

/**
 * Budgeting and spending control system for a private university in Lima, second version (2026-12-25). It follows
 * the budget of one faculty: it is drafted, returned with a reason, approved, and then compared every month.
 * Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Confidential client: no name, logo, campuses, offices, people, link or real figures, and the system is named
 * by what it does (Alexander, 2026-12-24). Every screen comes from a local demo database with invented figures
 * that add up: the round trip of the budget was done in the system itself, step by step.
 */

const IMG = "/images/proyects/presupuesto-universitario/case";

const { base: PETROL, dark: SKY, deep: DEEP } = data.accent;
const CLIENT_COLORS = {
  "--client-petrol": PETROL,
  "--client-sky": SKY,
  "--client-deep": DEEP,
  "--client-mist": `color-mix(in srgb, ${SKY} 22%, white)`,
  "--client-alert": "rgb(255 138 101)",
} as CSSProperties;

const STEPS = ["draft", "presented", "returned", "justified", "approved"];

type Step = { title: string; body: string; alt: string };

type Copy = {
  titulo: string;
  meta: CaseProductoProps["meta"];
  heroeAlt: string;
  challenge: { title: string; body: string };
  trip: { title: string; body: string; label: string; steps: Step[] };
  year: YearCopy;
  control: {
    title: string;
    body: string;
    close: Step;
    area: Step;
    campus: Step;
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "El presupuesto de una universidad, en un solo sistema",
    meta: {
      tipologia: ["Tipología", ["Software a medida"]],
      industria: ["Industria", "Educación superior"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Análisis del proceso",
          "Diseño UX/UI",
          "Desarrollo web",
          "Importación contable",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Formulación del presupuesto",
          "Flujo de aprobación",
          "Cierre mensual",
          "Alertas y reportes",
        ],
      ],
    },
    heroeAlt:
      "Una tablet con el inicio del sistema: resultado del año, ingresos y gastos por mes y los pendientes",
    challenge: {
      title: "El reto",
      body: "El presupuesto de una universidad se reparte entre sedes, facultades y oficinas, depende de cuántos alumnos entran y pasa por varias manos antes de aprobarse. Después, cada mes, hay que compararlo con lo que de verdad se gastó.",
    },
    trip: {
      title: "Un presupuesto, de ida y vuelta",
      body: "El de una facultad, desde el borrador hasta que queda aprobado. Cada paso guarda quién lo dio, cuándo y por qué.",
      label: "Las cinco etapas del presupuesto de una facultad",
      steps: [
        {
          title: "La facultad lo arma",
          body: "Cada gasto, junto a cómo va a cerrar este año",
          alt: "Los gastos de la Facultad de Empresariales: la tendencia de cierre de 2026 y el presupuesto 2027 de cada grupo",
        },
        {
          title: "Lo presenta",
          body: "Desde ese momento ya no se edita",
          alt: "El presupuesto 2027 de la facultad en estado Presentado, con S/ 7,028,300 de ingresos",
        },
        {
          title: "Planificación lo devuelve",
          body: "Siempre con el motivo escrito",
          alt: "La ventana para devolver el presupuesto, con el motivo: Falta sustentar el aumento en suministros",
        },
        {
          title: "La facultad lo sustenta",
          body: "Suministros sube 22.3 %: son dos laboratorios nuevos",
          alt: "La cuenta de suministros con S/ 236,000 para 2027, la justificación «Dos laboratorios nuevos» y la variación de 22.3 %",
        },
        {
          title: "Queda aprobado",
          body: "Y se cierra para que nadie lo cambie",
          alt: "El inicio de la facultad con el presupuesto 2027 en estado Aprobado",
        },
      ],
    },
    year: {
      title: "El año, contra lo planeado",
      body: "La línea es el presupuesto. Cada mes cuelga de ella si se gastó menos y la cruza si se gastó más.",
      line: "Presupuesto de cada mes: S/ 1,554,297",
      less: "Miles de soles por debajo de lo planeado",
      more: "Miles de soles por encima",
      alert: {
        text: "En setiembre el gasto cruza la línea y el sistema dice dónde mirar.",
        alt: "Alerta del sistema: el gasto académico de una facultad va 11 % por encima de lo esperado, S/ 127,287.29 de diferencia",
      },
      months: [
        "Ene",
        "Feb",
        "Mar",
        "Abr",
        "May",
        "Jun",
        "Jul",
        "Ago",
        "Set",
        "Oct",
        "Nov",
        "Dic",
      ],
      summary:
        "De enero a setiembre, siete meses gastaron menos de lo planeado, junio pasó por 15 mil soles y setiembre por 136 mil.",
    },
    control: {
      title: "Las cifras, por donde se las mire",
      body: "El gasto real entra una vez, desde el archivo de contabilidad, y se lee por mes, por área y por sede.",
      close: {
        title: "Cierre mensual",
        body: "Un mes solo se cierra cuando pasa cinco controles.",
        alt: "El cierre mensual: los doce meses con su estado y los cinco controles de noviembre cumplidos",
      },
      area: {
        title: "Por área",
        body: "Cada facultad y oficina, con lo que lleva gastado.",
        alt: "El reporte de gastos por dirección: facultades y oficinas con su monto gastado",
      },
      campus: {
        title: "Por sede",
        body: "Cada sede, con su parte de los gastos comunes.",
        alt: "El gasto de cada facultad separado por sede: central, norte y sur, con el total de las facultades",
      },
    },
    cta: {
      titulo: "¿Tu presupuesto vive en muchos archivos?",
      texto:
        "Hacemos el sistema a la medida de cómo tu institución aprueba y controla el gasto.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "El sistema está en producción. El nombre del cliente es confidencial, y las pantallas de esta página usan cifras y nombres inventados.",
      cifras: [
        {
          valor: "4",
          texto: "estados, del borrador al aprobado, con su historial",
        },
        { valor: "5", texto: "controles antes de cerrar cada mes" },
        { valor: "3", texto: "miradas al mismo gasto: mes, área y sede" },
      ],
    },
    nextTagline:
      "Tenis de mesa: más de 200 productos con stock en vivo sobre Vendiq",
  },
  en: {
    titulo: "A university budget, in one system",
    meta: {
      tipologia: ["Typology", ["Custom software"]],
      industria: ["Industry", "Higher education"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        [
          "Process analysis",
          "UX/UI design",
          "Web development",
          "Accounting import",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "Budget drafting",
          "Approval flow",
          "Monthly closing",
          "Alerts and reports",
        ],
      ],
    },
    heroeAlt:
      "A tablet with the home of the system: the result of the year, income and spending by month and the pending tasks",
    challenge: {
      title: "The challenge",
      body: "The budget of a university is split among campuses, faculties and offices, depends on how many students enroll and goes through several hands before it is approved. After that, every month, it has to be compared with what was really spent.",
    },
    trip: {
      title: "One budget, there and back",
      body: "The one of a faculty, from the draft until it is approved. Every step keeps who took it, when and why.",
      label: "The five stages of the budget of a faculty",
      steps: [
        {
          title: "The faculty drafts it",
          body: "Every expense, next to how this year will close",
          alt: "The expenses of the business faculty: the 2026 closing trend and the 2027 budget of each group",
        },
        {
          title: "It is submitted",
          body: "From then on it cannot be edited",
          alt: "The 2027 budget of the faculty, submitted, with S/ 7,028,300 of income",
        },
        {
          title: "Planning sends it back",
          body: "Always with the reason in writing",
          alt: "The window to return the budget, with the reason: the increase in supplies has to be justified",
        },
        {
          title: "The faculty justifies it",
          body: "Supplies go up 22.3%: two new laboratories",
          alt: "The supplies account with S/ 236,000 for 2027, the reason «two new laboratories» and the 22.3% change",
        },
        {
          title: "It is approved",
          body: "And closed, so that nobody changes it",
          alt: "The home of the faculty with the 2027 budget approved",
        },
      ],
    },
    year: {
      title: "The year, against the plan",
      body: "The line is the budget. Each month hangs from it if less was spent, and crosses it if more was.",
      line: "Budget of each month: S/ 1,554,297",
      less: "Thousands of soles under the plan",
      more: "Thousands of soles over it",
      alert: {
        text: "In September the spending crosses the line, and the system says where to look.",
        alt: "An alert of the system: the academic spending of a faculty is 11% over what was expected, S/ 127,287.29 of difference",
      },
      months: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      summary:
        "From January to September, seven months spent less than planned, June went over by 15 thousand soles and September by 136 thousand.",
    },
    control: {
      title: "The figures, from every side",
      body: "The real spending comes in once, from the accounting file, and is read by month, by area and by campus.",
      close: {
        title: "Monthly closing",
        body: "A month only closes when it passes five checks.",
        alt: "The monthly closing: the twelve months with their state and the five checks of November passed",
      },
      area: {
        title: "By area",
        body: "Every faculty and office, with what it has spent.",
        alt: "The report of spending by area: faculties and offices with the amount spent",
      },
      campus: {
        title: "By campus",
        body: "Every campus, with its share of the common expenses.",
        alt: "The spending of each faculty split by campus: central, north and south, with the total of the faculties",
      },
    },
    cta: {
      titulo: "Does your budget live in many files?",
      texto:
        "We build the system around how your institution approves and controls its spending.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "The system is in production. The name of the client is confidential, and the screens on this page use invented figures and names.",
      cifras: [
        {
          valor: "4",
          texto: "states, from draft to approved, with their history",
        },
        { valor: "5", texto: "checks before closing each month" },
        {
          valor: "3",
          texto: "views of the same spending: month, area and campus",
        },
      ],
    },
    nextTagline:
      "Table tennis: more than 200 products with live stock on Vendiq",
  },
  pt: {
    titulo: "O orçamento de uma universidade, em um só sistema",
    meta: {
      tipologia: ["Tipologia", ["Software sob medida"]],
      industria: ["Setor", "Educação superior"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Análise do processo",
          "Design UX/UI",
          "Desenvolvimento web",
          "Importação contábil",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Elaboração do orçamento",
          "Fluxo de aprovação",
          "Fechamento mensal",
          "Alertas e relatórios",
        ],
      ],
    },
    heroeAlt:
      "Um tablet com o início do sistema: resultado do ano, receitas e gastos por mês e as pendências",
    challenge: {
      title: "O desafio",
      body: "O orçamento de uma universidade se divide entre unidades, faculdades e escritórios, depende de quantos alunos entram e passa por várias mãos antes de ser aprovado. Depois, todo mês, é preciso compará-lo com o que de fato se gastou.",
    },
    trip: {
      title: "Um orçamento, de ida e volta",
      body: "O de uma faculdade, do rascunho até ficar aprovado. Cada passo guarda quem o deu, quando e por quê.",
      label: "As cinco etapas do orçamento de uma faculdade",
      steps: [
        {
          title: "A faculdade o monta",
          body: "Cada gasto, ao lado de como o ano vai fechar",
          alt: "Os gastos da faculdade de negócios: a tendência de fechamento de 2026 e o orçamento 2027 de cada grupo",
        },
        {
          title: "Ela o apresenta",
          body: "A partir daí já não se edita",
          alt: "O orçamento 2027 da faculdade no estado Apresentado, com S/ 7,028,300 de receitas",
        },
        {
          title: "O planejamento o devolve",
          body: "Sempre com o motivo por escrito",
          alt: "A janela para devolver o orçamento, com o motivo: falta justificar o aumento em suprimentos",
        },
        {
          title: "A faculdade o justifica",
          body: "Suprimentos sobe 22,3 %: são dois laboratórios novos",
          alt: "A conta de suprimentos com S/ 236,000 para 2027, a justificativa «dois laboratórios novos» e a variação de 22,3 %",
        },
        {
          title: "Fica aprovado",
          body: "E se fecha para que ninguém o mude",
          alt: "O início da faculdade com o orçamento 2027 no estado Aprovado",
        },
      ],
    },
    year: {
      title: "O ano, contra o planejado",
      body: "A linha é o orçamento. Cada mês pende dela se gastou menos e a cruza se gastou mais.",
      line: "Orçamento de cada mês: S/ 1,554,297",
      less: "Milhares de soles abaixo do planejado",
      more: "Milhares de soles acima",
      alert: {
        text: "Em setembro o gasto cruza a linha e o sistema diz onde olhar.",
        alt: "Alerta do sistema: o gasto acadêmico de uma faculdade está 11 % acima do esperado, S/ 127,287.29 de diferença",
      },
      months: [
        "Jan",
        "Fev",
        "Mar",
        "Abr",
        "Mai",
        "Jun",
        "Jul",
        "Ago",
        "Set",
        "Out",
        "Nov",
        "Dez",
      ],
      summary:
        "De janeiro a setembro, sete meses gastaram menos do que o planejado, junho passou por 15 mil soles e setembro por 136 mil.",
    },
    control: {
      title: "Os números, por todos os lados",
      body: "O gasto real entra uma vez, do arquivo da contabilidade, e se lê por mês, por área e por unidade.",
      close: {
        title: "Fechamento mensal",
        body: "Um mês só se fecha quando passa por cinco controles.",
        alt: "O fechamento mensal: os doze meses com o seu estado e os cinco controles de novembro cumpridos",
      },
      area: {
        title: "Por área",
        body: "Cada faculdade e escritório, com o que já gastou.",
        alt: "O relatório de gastos por direção: faculdades e escritórios com o valor gasto",
      },
      campus: {
        title: "Por unidade",
        body: "Cada unidade, com a sua parte dos gastos comuns.",
        alt: "O gasto de cada faculdade separado por unidade: central, norte e sul, com o total das faculdades",
      },
    },
    cta: {
      titulo: "O seu orçamento vive em muitos arquivos?",
      texto:
        "Fazemos o sistema sob medida para como a sua instituição aprova e controla os gastos.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O sistema está em produção. O nome do cliente é confidencial, e as telas desta página usam números e nomes inventados.",
      cifras: [
        {
          valor: "4",
          texto: "estados, do rascunho ao aprovado, com o seu histórico",
        },
        { valor: "5", texto: "controles antes de fechar cada mês" },
        {
          valor: "3",
          texto: "olhares sobre o mesmo gasto: mês, área e unidade",
        },
      ],
    },
    nextTagline:
      "Tênis de mesa: mais de 200 produtos com estoque ao vivo no Vendiq",
  },
};

function Control({ c }: { c: Copy["control"] }) {
  const tables = [
    {
      ...c.area,
      src: "by-area",
      tile: "bg-white ring-1 ring-ink/10 ring-inset",
      soft: "text-ink/75",
    },
    {
      ...c.campus,
      src: "by-campus-faculty",
      tile: "bg-(--client-petrol) text-white",
      soft: "text-white/80",
    },
  ];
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
          title={c.close.title}
          body={c.close.body}
          soft="text-ink/75"
          className="bg-(--client-mist) md:col-span-2"
        >
          <div className="mx-6 md:mx-10">
            <Image
              src={`${IMG}/close-month.webp`}
              alt={c.close.alt}
              width={2368}
              height={1219}
              quality={90}
              sizes="(min-width: 768px) 86vw, 10vw"
              className="h-auto w-full rounded-t-xl shadow-piece max-md:hidden"
            />
            <Image
              src={`${IMG}/close-month-phone.webp`}
              alt={c.close.alt}
              width={1200}
              height={2160}
              quality={90}
              sizes="(min-width: 768px) 10vw, 80vw"
              className="mx-auto h-auto w-full max-w-88 rounded-t-4xl shadow-piece md:hidden"
            />
          </div>
        </Tile>
        {tables.map(({ src, tile, soft, title, body, alt }) => (
          <Tile
            key={src}
            title={title}
            body={body}
            soft={soft}
            className={tile}
          >
            <div className="mt-auto px-6">
              <div className="relative mx-auto aspect-5/8 max-w-88 overflow-hidden rounded-t-4xl shadow-piece">
                <Image
                  src={`${IMG}/${src}.webp`}
                  alt={alt}
                  fill
                  quality={90}
                  sizes="22rem"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Tile>
        ))}
      </div>
    </Band>
  );
}

export default function UniversityBudgetContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={DEEP}
        titulo={c.titulo}
        heroe={{
          src: `${IMG}/hero-tablet.jpg`,
          srcMovil: `${IMG}/hero-tablet-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <div
            data-nav-theme="dark"
            className="bg-(--client-petrol) max-lg:py-20 pin:py-0"
          >
            <CaseScene
              label={c.trip.label}
              title={c.trip.title}
              body={c.trip.body}
            >
              {c.trip.steps.map((step, i) => (
                <SceneStep
                  key={step.title}
                  n={i + 1}
                  title={step.title}
                  body={step.body}
                >
                  <SceneImage
                    src={`${IMG}/budget-${STEPS[i]}.webp`}
                    alt={step.alt}
                    sizes="(min-width: 1024px) 32rem, 82vw"
                  />
                </SceneStep>
              ))}
            </CaseScene>
          </div>
          <YearLine c={c.year} alert={`${IMG}/alert.webp`} />
          <Control c={c.control} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={data.accent}
        next={{
          name: "ANJ Sports",
          tagline: c.nextTagline,
          href: "/casos-de-exito/anjsports",
          image: "/images/proyects/anjsports/anj-portada-celulares.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="sistema-de-presupuesto-universitario" />
        <CaseContactCTA />
      </div>
    </>
  );
}
