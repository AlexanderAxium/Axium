"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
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
  VideoConSonido,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseStrip,
  SwapOnView,
} from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { SiteColumns } from "./SiteColumns";
import { type HourStep, TenOClock } from "./TenOClock";

/**
 * Bookit, second version of the page (2026-12-24). It follows one hour of a calendar, Saturday at 10:00, from
 * the phone of the client to the cash book. Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Where every picture comes from:
 *  - Interface: real captures of Bookit running locally with «Malva Estudio», an invented business with
 *    invented clients and figures (the same one of its 45-second video). Never a tenant of the real product.
 *  - People and places: stock photos (Unsplash), never generated and never presented as clients.
 *  - Client websites: moviflex.com.pe, blendet and jarumi on bookit.com.pe, and cappturafotografia.com,
 *    captured live on a phone on 2026-12-24 without retouching.
 *  - What the product does not promise is not promised here: no automatic reminders, no figures of the
 *    platform, no testimonials.
 * Sources, crops and scripts: .claude/skills/portafolio-axium/CASO-BOOKIT.md.
 */

const IMG = "/images/proyects/bookit";

/** The dark pine of the panels of bookit.com.pe. */
const DEEP = "#001B14";
/** The green that marks what is booked. Never for text on a light background: there, the forest one. */
const SPROUT = "#01C85C";
const FOREST = "#067A45";
/** Brand colours of Bookit. The two light ones come out of the pine and the sprout. */
const CLIENT_COLORS = {
  "--client-deep": DEEP,
  "--client-pine": "#012B21",
  "--client-sprout": SPROUT,
  "--client-forest": FOREST,
  "--client-mint": "color-mix(in srgb, var(--client-sprout) 16%, white)",
  "--client-mist": "color-mix(in srgb, var(--client-pine) 5%, white)",
} as CSSProperties;
const BRAND_GRADIENT =
  "bg-linear-to-br from-(--client-forest) to-(--client-sprout)";

type Text = { title: string; body: string; alt: string };
type StepKey = "booked" | "closed" | "calendar" | "paid";
type TileKey = "week" | "record" | "days" | "schedule";

type Copy = {
  titulo: string;
  meta: CaseProductoProps["meta"];
  heroeAlt: string;
  challenge: { title: string; body: string };
  hour: {
    title: string;
    body: string;
    date: string;
    free: string;
    steps: Record<StepKey, Text & { state: string }>;
  };
  team: { title: string; body: string; tiles: Record<TileKey, Text> };
  sites: {
    title: string;
    body: string;
    label: string;
    /** In the order of SITES. */
    items: { trade: string; alt: string }[];
  };
  trades: {
    title: string;
    body: string;
    label: string;
    /** In the order of TRADES. */
    items: Text[];
  };
  brand: {
    title: string;
    body: string;
    play: string;
    alts: Record<"mark" | "video" | "type" | "palette", string>;
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const SITES = [
  {
    name: "Moviflex",
    domain: "moviflex.com.pe",
    file: "moviflex",
    height: 5200,
  },
  {
    name: "Blendet",
    domain: "blendet.bookit.com.pe",
    file: "blendet",
    height: 5200,
  },
  {
    name: "Jarumi Enríquez",
    domain: "jarumi.bookit.com.pe",
    file: "jarumi",
    height: 5200,
  },
  {
    name: "Capptura",
    domain: "cappturafotografia.com",
    file: "capptura",
    height: 3520,
  },
];
const TRADES = ["health", "beauty", "wellness", "fitness", "legal", "creative"];

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo:
      "Una plataforma para que cada negocio reciba reservas en su propia web",
    meta: {
      tipologia: ["Tipología", ["Web app", "Reservas online", "Agenda"]],
      industria: [
        "Industria",
        "Salud, belleza y servicios con cita · SaaS propio",
      ],
      anio: ["Año", "2025–2026"],
      servicios: [
        "Servicios",
        [
          "Logotipo e identidad",
          "Diseño de producto",
          "Web pública",
          "Desarrollo web",
          "Plataforma SaaS",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "bookit.com.pe",
          "Webs de los negocios",
          "Reservas y cobros",
          "Agenda del equipo",
          "Fichas de clientes",
        ],
      ],
      vivo: ["En vivo", "bookit.com.pe", "https://bookit.com.pe"],
    },
    heroeAlt:
      "Una estilista seca el cabello de una clienta en su salón y, junto a la ventana, la cita de las 9:00 en la agenda de Bookit",
    challenge: {
      title: "El reto",
      body: "Un consultorio o un salón recibe sus citas por WhatsApp, las anota en un cuaderno y cobra aparte. Los directorios de reservas traen clientes, pero cobran comisión por cita y ponen su marca delante de la del negocio. Bookit es nuestro producto para resolverlo: cada negocio recibe reservas en su propia web y la cita entra directo a la agenda del equipo.",
    },
    hour: {
      title: "El sábado a las 10:00",
      body: "Seguimos una sola hora, desde que alguien la reserva en el celular hasta que entra a la caja. Las pantallas son reales, de un negocio de demostración.",
      date: "Sábado 28 de noviembre",
      free: "Libre",
      steps: {
        booked: {
          title: "Mariana la reserva",
          body: "Elige servicio, profesional y hora en la web del negocio, sin llamar ni escribir.",
          state: "Reservado por Mariana",
          alt: "Una mujer mira su celular en su mesa de trabajo y, delante, la confirmación: manicure semipermanente con Camila Rojas, sábado 28 de noviembre a las 10:00",
        },
        closed: {
          title: "Esa hora deja de ofrecerse",
          body: "Quien entra después ya no ve las 10:00 con Camila.",
          state: "Ya no se ofrece a nadie más",
          alt: "La página de reserva del negocio: con Camila quedan las 09:00, 11:00, 13:00 y 14:00, y las 10:00 ya no aparecen",
        },
        calendar: {
          title: "La cita aparece en la agenda",
          body: "Nadie la copia de un chat a un cuaderno.",
          state: "En la agenda de Camila",
          alt: "La agenda del sábado con una columna por profesional: Mariana Quispe, de 10:00 a 11:00 con Camila Rojas",
        },
        paid: {
          title: "Se cobra y queda en la caja",
          body: "El sábado se registra el pago por Yape y el ingreso del mes sube solo.",
          state: "S/ 55 en la caja de noviembre",
          alt: "Una manicurista atiende a una clienta y, delante, el cobro de 55 soles por Yape o Plin y los ingresos del mes: 10,100 soles",
        },
      },
    },
    team: {
      title: "Lo que ve el equipo",
      body: "La misma cita alimenta la agenda, la ficha del cliente y las cuentas del mes.",
      tiles: {
        week: {
          title: "La semana completa",
          body: "Cada profesional tiene su color y cada cita, su estado.",
          alt: "Agenda de la semana del 23 al 29 de noviembre con las citas de todo el equipo",
        },
        record: {
          title: "La ficha de cada cliente",
          body: "Visitas, etiquetas, próxima cita y cuánto ha gastado.",
          alt: "Ficha de Andrea Salinas: frecuente, prefiere la mañana, siete visitas y 345 soles gastados",
        },
        days: {
          title: "Las cuentas del mes",
          body: "Ingresos en verde y gastos en rojo, día por día.",
          alt: "Movimientos de noviembre del negocio de demostración: 10,100 soles de ingresos y 1,780 de gastos",
        },
        schedule: {
          title: "Un horario por profesional",
          body: "Cada quien con sus días, sus descansos y su sede. La web solo ofrece las horas que de verdad están libres.",
          alt: "Horario de Camila Rojas, manicurista: lunes, martes y miércoles de 9:00 a 18:00",
        },
      },
    },
    sites: {
      title: "Cuatro negocios que ya reservan así",
      body: "Una clínica de terapia física, dos estudios de belleza y un estudio de fotografía reciben reservas en su propia web, con dominio propio o en su dirección de Bookit.",
      label: "Webs de clientes hechas con Bookit",
      items: [
        {
          trade: "Terapia física",
          alt: "La web de Moviflex en el celular, de arriba abajo",
        },
        {
          trade: "Estudio de belleza",
          alt: "La web de Blendet en el celular, de arriba abajo",
        },
        {
          trade: "Belleza",
          alt: "La web de Jarumi Enríquez en el celular, de arriba abajo",
        },
        {
          trade: "Fotografía",
          alt: "La web de Capptura en el celular, de arriba abajo",
        },
      ],
    },
    trades: {
      title: "Habla como cada negocio",
      body: "Seis rubros, y en cada uno el panel usa sus palabras. Donde una clínica lee «Pacientes», un gimnasio lee «Alumnos».",
      label: "Los seis rubros de Bookit",
      items: [
        {
          title: "Salud",
          body: "Pacientes, consultas y consultorios.",
          alt: "Un fisioterapeuta con su paciente y el menú del panel: Pacientes, Servicios, Profesionales, Consultorios",
        },
        {
          title: "Belleza",
          body: "Clientes, citas y sedes.",
          alt: "Una estilista riza el cabello de una clienta y el menú del panel: Clientes, Servicios, Profesionales, Sedes",
        },
        {
          title: "Bienestar",
          body: "Clientes, sesiones y terapeutas.",
          alt: "Una terapeuta da un masaje y el menú del panel: Clientes, Sesiones, Terapeutas, Sedes",
        },
        {
          title: "Fitness",
          body: "Alumnos, clases y entrenadores.",
          alt: "Dos personas estiran en una clase y el menú del panel: Alumnos, Clases, Entrenadores, Sedes",
        },
        {
          title: "Profesionales",
          body: "Clientes, reuniones y abogados.",
          alt: "Una abogada escucha en una reunión y el menú del panel: Clientes, Servicios, Abogados, Oficinas",
        },
        {
          title: "Creativos",
          body: "Clientes, citas y sedes.",
          alt: "Un fotógrafo en una sesión de estudio y el menú del panel: Clientes, Servicios, Profesionales, Sedes",
        },
      ],
    },
    brand: {
      title: "El punto del “it”",
      body: "El logotipo marca lo reservado con el punto verde del «it»: un día ocupado entre los libres. Alrededor, un sistema tranquilo de pino y brote, con Satoshi para el texto e Instrument Serif itálica para el acento. Con esa marca hicimos el video de 45 segundos de sus redes.",
      play: "Ver el video (45 s)",
      alts: {
        mark: "El «it» de Bookit entre los días de un mes: su punto verde es el día reservado",
        video:
          "Video de 45 segundos de Bookit: una reserva desde el celular, el horario que se cierra para las demás, la agenda con su recordatorio y la caja del mes",
        type: "Tipografía de Bookit: Satoshi con Instrument Serif itálica",
        palette:
          "Paleta de Bookit puesta como las citas de un día: brote, menta, dos pinos y blanco",
      },
    },
    cta: {
      titulo: "¿Tienes un producto en mente?",
      texto:
        "Lo diseñamos y lo construimos contigo, de la primera pantalla a producción, como hicimos con Bookit.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Bookit está en producción en bookit.com.pe: negocios de salud, belleza y fotografía reciben reservas en su propia web, con tres planes de precio fijo al mes.",
      cifras: [
        {
          valor: "0",
          texto: "comisión por reserva, en todos los planes",
        },
        {
          valor: "6",
          texto: "rubros, cada uno con las palabras de su negocio en el panel",
        },
        {
          valor: "4",
          texto: "webs de clientes en producción, dos con dominio propio",
        },
      ],
    },
    nextTagline:
      "Tienda online, punto de venta, inventario y facturación SUNAT en un solo sistema",
  },
  en: {
    titulo: "A platform for every business to take bookings on its own website",
    meta: {
      tipologia: ["Typology", ["Web app", "Online booking", "Calendar"]],
      industria: [
        "Industry",
        "Health, beauty and appointment-based services · Own SaaS",
      ],
      anio: ["Year", "2025–2026"],
      servicios: [
        "Services",
        [
          "Logo and identity",
          "Product design",
          "Public website",
          "Web development",
          "SaaS platform",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "bookit.com.pe",
          "Business websites",
          "Bookings and payments",
          "Team calendar",
          "Client records",
        ],
      ],
      vivo: ["Live", "bookit.com.pe", "https://bookit.com.pe"],
    },
    heroeAlt:
      "A stylist dries a client's hair at a salon and, by the window, the 9:00 appointment from Bookit's calendar",
    challenge: {
      title: "The challenge",
      body: "A clinic or a salon takes appointments over WhatsApp, writes them in a notebook and collects payment separately. Booking directories bring clients, but they charge a commission per appointment and put their brand ahead of the business's. Bookit is our own product to solve it: each business takes bookings on its own website and the appointment goes straight to the team's calendar.",
    },
    hour: {
      title: "Saturday at 10:00",
      body: "We follow a single hour, from the moment someone books it on a phone until it reaches the cash book. The screens are real, from a demo business, and they are in Spanish.",
      date: "Saturday, November 28",
      free: "Free",
      steps: {
        booked: {
          title: "Mariana books it",
          body: "Service, professional and time, chosen on the business's website. No calls, no messages.",
          state: "Booked by Mariana",
          alt: "A woman looks at her phone at her desk and, in front, the confirmation: semi-permanent manicure with Camila Rojas, Saturday, November 28 at 10:00",
        },
        closed: {
          title: "That hour is no longer offered",
          body: "Whoever comes next no longer sees 10:00 with Camila.",
          state: "No longer offered to anyone else",
          alt: "The business's booking page: Camila has 09:00, 11:00, 13:00 and 14:00 left, and 10:00 is gone",
        },
        calendar: {
          title: "The appointment shows up in the calendar",
          body: "Nobody copies it from a chat to a notebook.",
          state: "In Camila's calendar",
          alt: "Saturday's calendar with a column per professional: Mariana Quispe, from 10:00 to 11:00 with Camila Rojas",
        },
        paid: {
          title: "It is paid and goes into the cash book",
          body: "On Saturday the payment by Yape is recorded and the month's income goes up by itself.",
          state: "S/ 55 in November's cash book",
          alt: "A manicurist attends a client and, in front, the 55-sol payment by Yape or Plin and the month's income: 10,100 soles",
        },
      },
    },
    team: {
      title: "What the team sees",
      body: "The same appointment feeds the calendar, the client's record and the month's accounts.",
      tiles: {
        week: {
          title: "The whole week",
          body: "Each professional has a color and each appointment, a status.",
          alt: "Calendar of the week of November 23 to 29 with the appointments of the whole team",
        },
        record: {
          title: "A record for each client",
          body: "Visits, tags, next appointment and total spent.",
          alt: "Andrea Salinas's record: frequent, prefers mornings, seven visits and 345 soles spent",
        },
        days: {
          title: "The month's accounts",
          body: "Income in green and expenses in red, day by day.",
          alt: "The demo business's movements in November: 10,100 soles of income and 1,780 of expenses",
        },
        schedule: {
          title: "A schedule per professional",
          body: "Everyone with their own days, breaks and location. The website only offers the hours that are really free.",
          alt: "Schedule of Camila Rojas, manicurist: Monday, Tuesday and Wednesday from 9:00 to 18:00",
        },
      },
    },
    sites: {
      title: "Four businesses already book this way",
      body: "A physical therapy clinic, two beauty studios and a photography studio take bookings on their own website, on their own domain or on their Bookit address.",
      label: "Client websites built with Bookit",
      items: [
        {
          trade: "Physical therapy",
          alt: "Moviflex's website on a phone, from top to bottom",
        },
        {
          trade: "Beauty studio",
          alt: "Blendet's website on a phone, from top to bottom",
        },
        {
          trade: "Beauty",
          alt: "Jarumi Enríquez's website on a phone, from top to bottom",
        },
        {
          trade: "Photography",
          alt: "Capptura's website on a phone, from top to bottom",
        },
      ],
    },
    trades: {
      title: "It speaks like each business",
      body: "Six verticals, and in each one the dashboard uses its words. Where a clinic reads “Patients”, a gym reads “Students”.",
      label: "Bookit's six verticals",
      items: [
        {
          title: "Health",
          body: "Patients, consultations and offices.",
          alt: "A physiotherapist with a patient and the dashboard menu: Patients, Services, Professionals, Offices",
        },
        {
          title: "Beauty",
          body: "Clients, appointments and locations.",
          alt: "A stylist curls a client's hair and the dashboard menu: Clients, Services, Professionals, Locations",
        },
        {
          title: "Wellness",
          body: "Clients, sessions and therapists.",
          alt: "A therapist gives a massage and the dashboard menu: Clients, Sessions, Therapists, Locations",
        },
        {
          title: "Fitness",
          body: "Students, classes and trainers.",
          alt: "Two people stretch in a class and the dashboard menu: Students, Classes, Trainers, Locations",
        },
        {
          title: "Professionals",
          body: "Clients, meetings and lawyers.",
          alt: "A lawyer listens in a meeting and the dashboard menu: Clients, Services, Lawyers, Offices",
        },
        {
          title: "Creatives",
          body: "Clients, appointments and locations.",
          alt: "A photographer in a studio session and the dashboard menu: Clients, Services, Professionals, Locations",
        },
      ],
    },
    brand: {
      title: "The dot of the “it”",
      body: "The logo marks what's booked with the green dot of the “it”: one taken day among the free ones. Around it, a calm system of pine and sprout, with Satoshi for text and Instrument Serif italic for accents. With that brand we made the 45-second video for its social channels, in Spanish.",
      play: "Watch the video (45 s)",
      alts: {
        mark: "Bookit's “it” among the days of a month: its green dot is the booked day",
        video:
          "45-second Bookit video: a booking from a phone, the slot that closes for everyone else, the calendar with its reminder and the month's cash book",
        type: "Bookit typography: Satoshi with Instrument Serif italic",
        palette:
          "Bookit's palette laid out like the appointments of a day: sprout, mint, two pines and white",
      },
    },
    cta: {
      titulo: "Have a product in mind?",
      texto:
        "We design it and build it with you, from the first screen to production, as we did with Bookit.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Bookit is in production at bookit.com.pe: health, beauty and photography businesses take bookings on their own website, with three flat monthly plans.",
      cifras: [
        { valor: "0", texto: "commission per booking, on every plan" },
        {
          valor: "6",
          texto: "verticals, each with its own words in the dashboard",
        },
        {
          valor: "4",
          texto: "client websites in production, two on their own domain",
        },
      ],
    },
    nextTagline:
      "Online store, point of sale, inventory and SUNAT invoicing in one system",
  },
  pt: {
    titulo:
      "Uma plataforma para que cada negócio receba reservas no seu próprio site",
    meta: {
      tipologia: ["Tipologia", ["Web app", "Reservas online", "Agenda"]],
      industria: [
        "Indústria",
        "Saúde, beleza e serviços com agendamento · SaaS próprio",
      ],
      anio: ["Ano", "2025–2026"],
      servicios: [
        "Serviços",
        [
          "Logotipo e identidade",
          "Design de produto",
          "Site público",
          "Desenvolvimento web",
          "Plataforma SaaS",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "bookit.com.pe",
          "Sites dos negócios",
          "Reservas e cobranças",
          "Agenda da equipe",
          "Fichas de clientes",
        ],
      ],
      vivo: ["Ao vivo", "bookit.com.pe", "https://bookit.com.pe"],
    },
    heroeAlt:
      "Uma cabeleireira seca o cabelo de uma cliente no salão e, junto à janela, o horário das 9:00 na agenda do Bookit",
    challenge: {
      title: "O desafio",
      body: "Um consultório ou um salão recebe agendamentos pelo WhatsApp, anota-os num caderno e cobra à parte. Os diretórios de reservas trazem clientes, mas cobram comissão por agendamento e põem a sua marca à frente da do negócio. O Bookit é o nosso produto para resolver isso: cada negócio recebe reservas no seu próprio site e o atendimento entra direto na agenda da equipe.",
    },
    hour: {
      title: "Sábado às 10:00",
      body: "Seguimos uma única hora, desde que alguém a reserva pelo celular até entrar no caixa. As telas são reais, de um negócio de demonstração, e estão em espanhol.",
      date: "Sábado, 28 de novembro",
      free: "Livre",
      steps: {
        booked: {
          title: "Mariana reserva",
          body: "Escolhe serviço, profissional e horário no site do negócio, sem ligar nem escrever.",
          state: "Reservado por Mariana",
          alt: "Uma mulher olha o celular na mesa de trabalho e, à frente, a confirmação: manicure semipermanente com Camila Rojas, sábado 28 de novembro às 10:00",
        },
        closed: {
          title: "Essa hora deixa de ser oferecida",
          body: "Quem entra depois já não vê as 10:00 com a Camila.",
          state: "Já não é oferecido a mais ninguém",
          alt: "A página de reserva do negócio: com a Camila restam 09:00, 11:00, 13:00 e 14:00, e as 10:00 já não aparecem",
        },
        calendar: {
          title: "O atendimento aparece na agenda",
          body: "Ninguém o copia de um chat para um caderno.",
          state: "Na agenda da Camila",
          alt: "A agenda de sábado com uma coluna por profissional: Mariana Quispe, das 10:00 às 11:00 com Camila Rojas",
        },
        paid: {
          title: "É cobrado e fica no caixa",
          body: "No sábado registra-se o pagamento por Yape e a receita do mês sobe sozinha.",
          state: "S/ 55 no caixa de novembro",
          alt: "Uma manicure atende uma cliente e, à frente, a cobrança de 55 soles por Yape ou Plin e a receita do mês: 10.100 soles",
        },
      },
    },
    team: {
      title: "O que a equipe vê",
      body: "O mesmo atendimento alimenta a agenda, a ficha do cliente e as contas do mês.",
      tiles: {
        week: {
          title: "A semana inteira",
          body: "Cada profissional tem sua cor e cada atendimento, seu estado.",
          alt: "Agenda da semana de 23 a 29 de novembro com os atendimentos de toda a equipe",
        },
        record: {
          title: "A ficha de cada cliente",
          body: "Visitas, etiquetas, próximo horário e quanto já gastou.",
          alt: "Ficha de Andrea Salinas: frequente, prefere a manhã, sete visitas e 345 soles gastos",
        },
        days: {
          title: "As contas do mês",
          body: "Receitas em verde e despesas em vermelho, dia a dia.",
          alt: "Movimentos de novembro do negócio de demonstração: 10.100 soles de receitas e 1.780 de despesas",
        },
        schedule: {
          title: "Um horário por profissional",
          body: "Cada pessoa com seus dias, suas pausas e sua unidade. O site só oferece as horas que estão mesmo livres.",
          alt: "Horário de Camila Rojas, manicure: segunda, terça e quarta das 9:00 às 18:00",
        },
      },
    },
    sites: {
      title: "Quatro negócios que já reservam assim",
      body: "Uma clínica de fisioterapia, dois estúdios de beleza e um estúdio de fotografia recebem reservas no seu próprio site, com domínio próprio ou no seu endereço do Bookit.",
      label: "Sites de clientes feitos com o Bookit",
      items: [
        {
          trade: "Fisioterapia",
          alt: "O site da Moviflex no celular, de cima a baixo",
        },
        {
          trade: "Estúdio de beleza",
          alt: "O site da Blendet no celular, de cima a baixo",
        },
        {
          trade: "Beleza",
          alt: "O site de Jarumi Enríquez no celular, de cima a baixo",
        },
        {
          trade: "Fotografia",
          alt: "O site da Capptura no celular, de cima a baixo",
        },
      ],
    },
    trades: {
      title: "Fala como cada negócio",
      body: "Seis setores, e em cada um o painel usa as suas palavras. Onde uma clínica lê «Pacientes», uma academia lê «Alunos».",
      label: "Os seis setores do Bookit",
      items: [
        {
          title: "Saúde",
          body: "Pacientes, consultas e consultórios.",
          alt: "Um fisioterapeuta com seu paciente e o menu do painel: Pacientes, Serviços, Profissionais, Consultórios",
        },
        {
          title: "Beleza",
          body: "Clientes, atendimentos e unidades.",
          alt: "Uma cabeleireira cacheia o cabelo de uma cliente e o menu do painel: Clientes, Serviços, Profissionais, Unidades",
        },
        {
          title: "Bem-estar",
          body: "Clientes, sessões e terapeutas.",
          alt: "Uma terapeuta faz uma massagem e o menu do painel: Clientes, Sessões, Terapeutas, Unidades",
        },
        {
          title: "Fitness",
          body: "Alunos, aulas e treinadores.",
          alt: "Duas pessoas se alongam em uma aula e o menu do painel: Alunos, Aulas, Treinadores, Unidades",
        },
        {
          title: "Profissionais",
          body: "Clientes, reuniões e advogados.",
          alt: "Uma advogada escuta em uma reunião e o menu do painel: Clientes, Serviços, Advogados, Escritórios",
        },
        {
          title: "Criativos",
          body: "Clientes, atendimentos e unidades.",
          alt: "Um fotógrafo em uma sessão de estúdio e o menu do painel: Clientes, Serviços, Profissionais, Unidades",
        },
      ],
    },
    brand: {
      title: "O ponto do “it”",
      body: "O logotipo marca o que está reservado com o ponto verde do «it»: um dia ocupado entre os livres. Ao redor, um sistema tranquilo de pinho e broto, com Satoshi para o texto e Instrument Serif itálica para o destaque. Com essa marca fizemos o vídeo de 45 segundos das suas redes, em espanhol.",
      play: "Ver o vídeo (45 s)",
      alts: {
        mark: "O «it» do Bookit entre os dias de um mês: seu ponto verde é o dia reservado",
        video:
          "Vídeo de 45 segundos do Bookit: um agendamento pelo celular, o horário que se fecha para as demais, a agenda com o lembrete e o caixa do mês",
        type: "Tipografia do Bookit: Satoshi com Instrument Serif itálica",
        palette:
          "Paleta do Bookit disposta como os atendimentos de um dia: broto, menta, dois pinhos e branco",
      },
    },
    cta: {
      titulo: "Tem um produto em mente?",
      texto:
        "Nós o desenhamos e construímos com você, da primeira tela à produção, como fizemos com o Bookit.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O Bookit está em produção em bookit.com.pe: negócios de saúde, beleza e fotografia recebem reservas no seu próprio site, com três planos de preço fixo por mês.",
      cifras: [
        { valor: "0", texto: "comissão por reserva, em todos os planos" },
        {
          valor: "6",
          texto: "setores, cada um com as palavras do seu negócio no painel",
        },
        {
          valor: "4",
          texto: "sites de clientes em produção, dois com domínio próprio",
        },
      ],
    },
    nextTagline:
      "Loja online, ponto de venda, estoque e faturamento SUNAT em um só sistema",
  },
};

/** The pictures of the hour are half the content on a computer and all of it on a phone. */
const HALF = "(min-width: 1536px) 44rem, (min-width: 1024px) 46vw, 92vw";

function Photo({ src, className }: { src: string; className: string }) {
  return (
    <Image
      src={`${IMG}/${src}`}
      alt=""
      fill
      quality={90}
      sizes="(min-width: 1024px) 80vw, 170vw"
      className={`object-cover ${className}`}
    />
  );
}

function hourSteps(s: Copy["hour"]["steps"]): HourStep[] {
  return [
    {
      id: "booked",
      ...s.booked,
      frame: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[1/1]",
      picture: (
        <>
          <Photo src="photo-client.jpg" className="object-[64%_50%]" />
          <Image
            src={`${IMG}/ui-confirmed.webp`}
            alt={s.booked.alt}
            width={990}
            height={684}
            quality={90}
            sizes="(min-width: 1024px) 24rem, 60vw"
            className="absolute bottom-[5%] left-[5%] h-auto w-[64%] rounded-2xl shadow-piece sm:w-[48%] lg:w-[56%]"
          />
        </>
      ),
    },
    {
      id: "closed",
      ...s.closed,
      frame: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[1/1]",
      picture: (
        <div
          className={`absolute inset-0 grid place-items-center ${BRAND_GRADIENT}`}
        >
          <SwapOnView
            before={`${IMG}/ui-slots-before.webp`}
            after={`${IMG}/ui-slots-after.webp`}
            alt={s.closed.alt}
            sizes={HALF}
            className="relative aspect-[1360/1680] w-[84%] overflow-hidden rounded-2xl shadow-piece sm:w-[52%] lg:w-[66%]"
          />
        </div>
      ),
    },
    {
      id: "calendar",
      ...s.calendar,
      frame: "aspect-[1/1] sm:aspect-[4/3]",
      picture: (
        <div className="absolute inset-0 grid place-items-center bg-(--client-mint)">
          {/* On a phone only the column of Camila fits at a readable size */}
          <SwapOnView
            before={`${IMG}/ui-agenda-before.webp`}
            after={`${IMG}/ui-agenda-after.webp`}
            alt={s.calendar.alt}
            sizes="(min-width: 1024px) 46vw, 170vw"
            className="relative aspect-[1080/1030] w-[88%] overflow-hidden rounded-2xl shadow-piece sm:aspect-[2000/1030] sm:w-[92%]"
            crop="object-right"
          />
        </div>
      ),
    },
    {
      id: "paid",
      ...s.paid,
      frame: "aspect-[2/3] sm:aspect-[4/3]",
      picture: (
        <>
          <Photo
            src="photo-nails.jpg"
            className="object-[66%_50%] sm:object-[80%_50%]"
          />
          <div className="absolute bottom-[4%] left-[5%] w-[76%] space-y-3 sm:bottom-[6%] sm:left-[4%] sm:w-[44%] lg:w-[54%] xl:w-[44%]">
            <Image
              src={`${IMG}/ui-charge.webp`}
              alt={s.paid.alt}
              width={1122}
              height={864}
              quality={90}
              sizes="(min-width: 1024px) 20rem, 72vw"
              className="h-auto w-full rounded-2xl shadow-piece"
            />
            <SwapOnView
              before={`${IMG}/ui-cash-before.webp`}
              after={`${IMG}/ui-cash-after.webp`}
              alt=""
              sizes="(min-width: 1024px) 20rem, 72vw"
              className="relative aspect-[780/240] w-full overflow-hidden rounded-2xl shadow-piece"
            />
          </div>
        </>
      ),
    },
  ];
}

/** A card of the panel: what it is, on top, and the capture running off its bottom edge. */
function Tile({
  title,
  body,
  className,
  soft,
  children,
}: Omit<Text, "alt"> & {
  className: string;
  /** Colour of the second line. */
  soft: string;
  children: ReactNode;
}) {
  return (
    <Aparece className={`h-full ${className}`}>
      {children}
      <div className="order-first p-6 md:p-10">
        <h3 className="text-step-title">{title}</h3>
        <p className={`mt-3 max-w-sm text-copy ${soft}`}>{body}</p>
      </div>
    </Aparece>
  );
}

function Team({ c }: { c: Copy }) {
  const t = c.team.tiles;
  const card = "flex flex-col overflow-hidden rounded-card";
  return (
    <Band tone="light" className="bg-(--client-mist)">
      <Heading
        tone="light"
        title={c.team.title}
        body={c.team.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-12">
        <Tile
          {...t.week}
          soft="text-ink/75"
          className={`${card} bg-(--client-mint) md:col-span-2 lg:col-span-12`}
        >
          {/* Seven days do not fit on a phone: there, the first three */}
          <Image
            src={`${IMG}/ui-week.webp`}
            alt={t.week.alt}
            width={2400}
            height={1261}
            quality={90}
            sizes="(min-width: 1536px) 82rem, 90vw"
            className="ml-10 h-auto w-[calc(100%-2.5rem)] rounded-tl-xl max-md:hidden"
          />
          <Image
            src={`${IMG}/ui-week-phone.webp`}
            alt={t.week.alt}
            width={1533}
            height={1455}
            quality={90}
            sizes="120vw"
            className="ml-6 h-auto w-104 max-w-none rounded-tl-xl md:hidden"
          />
        </Tile>
        <Tile
          {...t.record}
          soft="text-white/75"
          className={`${card} bg-(--client-pine) text-white lg:col-span-4 lg:row-span-2`}
        >
          <div className="relative mx-6 min-h-120 grow overflow-hidden rounded-t-xl md:mx-10">
            <Image
              src={`${IMG}/ui-record.webp`}
              alt={t.record.alt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 26rem, 90vw"
              className="object-cover object-top"
            />
          </div>
        </Tile>
        <Tile
          {...t.days}
          soft="text-ink/75"
          className={`${card} bg-white md:max-lg:order-last md:max-lg:col-span-2 lg:col-span-8`}
        >
          <Image
            src={`${IMG}/ui-days.webp`}
            alt={t.days.alt}
            width={2400}
            height={628}
            quality={90}
            sizes="(min-width: 1024px) 60vw, 90vw"
            className="mt-auto h-auto w-full px-10 pb-10 max-md:hidden"
          />
          <Image
            src={`${IMG}/ui-totals.webp`}
            alt={t.days.alt}
            width={1086}
            height={885}
            quality={90}
            sizes="90vw"
            className="h-auto w-full px-6 pb-6 md:hidden"
          />
        </Tile>
        <Tile
          {...t.schedule}
          soft="text-(--client-deep)/85"
          className={`${card} bg-(--client-sprout) text-(--client-deep) lg:col-span-8 lg:flex-row`}
        >
          <div className="relative mx-6 min-h-96 grow overflow-hidden rounded-t-xl md:mx-10 lg:mt-10 lg:mr-10 lg:ml-auto lg:min-h-80 lg:max-w-104">
            <Image
              src={`${IMG}/ui-schedule.webp`}
              alt={t.schedule.alt}
              fill
              quality={90}
              sizes="(min-width: 768px) 26rem, 90vw"
              className="object-cover object-top-left"
            />
          </div>
        </Tile>
      </div>
    </Band>
  );
}

function Sites({ c }: { c: Copy }) {
  return (
    <Band className="overflow-x-clip">
      <Heading
        title={c.sites.title}
        body={c.sites.body}
        className="max-w-2xl"
      />
      <Aparece className="mt-12 md:mt-16">
        <SiteColumns
          label={c.sites.label}
          sites={SITES.map(({ file, ...site }, i) => ({
            ...site,
            src: `${IMG}/web-${file}.webp`,
            trade: c.sites.items[i]?.trade ?? "",
            alt: c.sites.items[i]?.alt ?? site.name,
          }))}
        />
      </Aparece>
    </Band>
  );
}

function Trades({ c }: { c: Copy }) {
  return (
    <Band tone="light" className="overflow-hidden bg-white">
      <Heading
        tone="light"
        title={c.trades.title}
        body={c.trades.body}
        className="max-w-2xl"
      />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          tone="light"
          label={c.trades.label}
          items={c.trades.items.map((item, i) => ({
            ...item,
            src: `${IMG}/trade-${TRADES[i]}.webp`,
          }))}
        />
      </div>
    </Band>
  );
}

function Brand({ c }: { c: Copy }) {
  const { alts } = c.brand;
  const piece = (src: string, alt: string, sizes: string) => (
    <Image
      src={`${IMG}/${src}`}
      alt={alt}
      fill
      quality={90}
      sizes={sizes}
      className="object-cover"
    />
  );
  const cell = "relative overflow-hidden rounded-card";
  // The square of each row sets its height; the wide piece fills the rest
  const wide = `${cell} aspect-[7/5] md:aspect-auto md:h-full`;
  const square = `${cell} aspect-square`;
  const wideSizes = "(min-width: 768px) 56vw, 92vw";
  const squareSizes = "(min-width: 768px) 40vw, 92vw";
  return (
    <Band className="bg-(--client-pine)">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-5">
          <h2 className="titulo-seccion">{c.brand.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-white/80">{c.brand.body}</p>
        </Aparece>
      </div>
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-12 md:gap-6">
        <Aparece className="md:col-span-7">
          <div className={wide}>
            {piece("brand-dots.webp", alts.mark, wideSizes)}
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="md:col-span-5">
          <div className={square}>
            <VideoConSonido
              src={`${IMG}/bk-video-45s.mp4`}
              poster={`${IMG}/bk-video-45s-v2.jpg`}
              alt={alts.video}
              reproducir={c.brand.play}
              subtitulos={`${IMG}/bk-video-45s.vtt`}
            />
          </div>
        </Aparece>
        <Aparece className="md:col-span-5">
          <div className={square}>
            {piece("bv-tipografia.jpg", alts.type, squareSizes)}
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="md:col-span-7">
          <div className={wide}>
            {piece("brand-palette.webp", alts.palette, wideSizes)}
          </div>
        </Aparece>
      </div>
    </Band>
  );
}

export default function BookitContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={DEEP}
        titulo={c.titulo}
        logo={{
          src: "/images/highlights/logos/bookit-v2.png",
          width: 1600,
          height: 399,
          alt: "Bookit",
        }}
        heroe={{
          src: `${IMG}/photo-salon.jpg`,
          srcMovil: `${IMG}/photo-salon-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <TenOClock
            title={c.hour.title}
            body={c.hour.body}
            date={c.hour.date}
            free={c.hour.free}
            steps={hourSteps(c.hour.steps)}
          />
          <Team c={c} />
          <Sites c={c} />
          <Trades c={c} />
          <Brand c={c} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        // The first two are text colours, on light and on pine: both pass 4.5:1
        accent={{ base: FOREST, dark: SPROUT, deep: DEEP }}
        next={{
          name: "Vendiq",
          tagline: c.nextTagline,
          href: "/casos-de-exito/vendiq",
          image: "/images/proyects/vendiq/vendiq-portada-laptop.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="bookit" />
        <CaseContactCTA />
      </div>
    </>
  );
}
