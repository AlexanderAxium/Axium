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
  Aparece,
  CaseProducto,
  type CaseProductoProps,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { type PlateCopy, PlateSplit } from "./PlateSplit";
import { type TwinCopy, TwinPages } from "./TwinPages";

/**
 * Fenalsa (fenalsa.com), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Only the website was made: the logo, the colours and the photographs came from the client, and the page says so.
 * Everything on a screen is a capture of the live site taken on 2026-12-25. The plate is a stock photograph
 * (Unsplash, Ionut Vlad); the clean one is the same photograph, retouched with the glaze of its own rim.
 *
 * The cover (`fenalsa-hero.jpg`) stays by decision of Alexander. Its screen is a drawing of the home page, with
 * mistakes in the small text, so the home page is not shown again below as if it were a capture.
 */

const IMG = "/images/proyects/fenalsa";
const GROUND = "#05264F";

const CLIENT_COLORS = {
  // The two colours of the site: green for the kitchen, blue for cleaning
  "--client-green": "rgb(169 200 83)",
  "--client-blue": "rgb(7 63 134)",
  "--client-mist": "rgb(233 247 252)",
} as CSSProperties;

type Block = { title: string; body: string };

type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  plate: PlateCopy;
  twins: Block & { kitchen: TwinCopy; cleaning: TwinCopy };
  cards: Block & { kitchen: string[]; cleaning: string[]; label: string };
  brochures: Block & { kitchen: string; cleaning: string };
  team: Block & { alt: string };
  note: string;
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una web que cocina y limpia",
    heroeAlt: "La portada de fenalsa.com en una laptop",
    meta: {
      tipologia: ["Tipología", ["Página web"]],
      industria: ["Industria", "Alimentación colectiva y limpieza"],
      anio: ["Año", "2025"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo web", "WordPress con Elementor"],
      ],
      entregables: [
        "Entregables",
        ["fenalsa.com", "Cuatro páginas", "Formulario de cotización"],
      ],
      vivo: ["En vivo", "fenalsa.com", "https://www.fenalsa.com"],
    },
    challenge: {
      title: "El reto",
      body: "Desde Arequipa, Fenalsa cocina para comedores de empresas y universidades, y también limpia oficinas, hoteles y hospitales. Quien entra a su web suele buscar una sola de las dos cosas, y tenía que encontrarla sin pasar por la otra.",
    },
    plate: {
      title: "El mismo plato, dos negocios",
      kitchen: {
        title: "Cocina",
        body: "Menús para comedores, cafeterías y eventos.",
        alt: "Un plato amarillo recién servido, visto desde arriba",
      },
      cleaning: {
        title: "Limpieza",
        body: "Oficinas, hoteles y hospitales impecables.",
        alt: "El mismo plato, vacío y limpio",
      },
    },
    twins: {
      title: "Dos páginas gemelas",
      body: "Cocina y Limpieza están armadas igual. Cambian los servicios, las fotos y el color de los íconos.",
      kitchen: {
        title: "Cocina",
        body: "Del comedor diario al catering de un evento.",
        alt: "La página de alimentación colectiva de fenalsa.com en el celular",
      },
      cleaning: {
        title: "Limpieza",
        body: "De la oficina de todos los días a la desinfección.",
        alt: "La página de limpieza y desinfección de fenalsa.com en el celular",
      },
    },
    cards: {
      title: "Seis servicios, dos colores",
      body: "Celeste para limpieza y verde para cocina. Se distinguen antes de leerlos.",
      label: "Las seis tarjetas de servicios de fenalsa.com",
      cleaning: [
        "Tarjeta de Limpieza Integral",
        "Tarjeta de Servicios Especiales",
        "Tarjeta de Desinfección de Espacios",
      ],
      kitchen: [
        "Tarjeta de Cocina Gourmet",
        "Tarjeta de Alta Gastronomía en casa",
        "Tarjeta de Catering para Eventos",
      ],
    },
    brochures: {
      title: "Un brochure por negocio",
      body: "Cada cliente descarga solo el que necesita.",
      kitchen: "Brochure verde de Fenalsa, Concesionaria de alimentos",
      cleaning: "Brochure azul de Fenalsa, Servicios de limpieza general",
    },
    team: {
      title: "Su equipo da la cara",
      body: "La página Nosotros abre con las personas que trabajan ahí.",
      alt: "Tres personas del equipo de Fenalsa en su cocina, con la camisa de la empresa",
    },
    note: "El logotipo, los colores y las fotos ya eran de Fenalsa. Nuestro trabajo fue la web.",
    cta: {
      titulo: "¿Tu empresa vende dos cosas muy distintas?",
      texto: "Ordenamos la web para que cada cliente llegue directo a la suya.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "fenalsa.com está en línea, con los dos negocios bajo un mismo nombre.",
      cifras: [
        { valor: "4", texto: "páginas: inicio, nosotros, cocina y limpieza" },
        { valor: "2", texto: "negocios, cada uno con su color" },
        { valor: "6", texto: "servicios marcados según su negocio" },
      ],
    },
    nextTagline: "EPP para minería que se cotiza por WhatsApp",
  },
  en: {
    titulo: "A website that cooks and cleans",
    heroeAlt: "The home page of fenalsa.com on a laptop",
    meta: {
      tipologia: ["Typology", ["Website"]],
      industria: ["Industry", "Contract catering and cleaning"],
      anio: ["Year", "2025"],
      servicios: [
        "Services",
        ["UX/UI design", "Web development", "WordPress with Elementor"],
      ],
      entregables: [
        "Deliverables",
        ["fenalsa.com", "Four pages", "Quote request form"],
      ],
      vivo: ["Live", "fenalsa.com", "https://www.fenalsa.com"],
    },
    challenge: {
      title: "The challenge",
      body: "From Arequipa, Fenalsa cooks for company and university canteens, and also cleans offices, hotels and hospitals. Whoever visits its website is usually after only one of the two, and had to find it without going through the other.",
    },
    plate: {
      title: "The same plate, two businesses",
      kitchen: {
        title: "Kitchen",
        body: "Menus for canteens, cafés and events.",
        alt: "A yellow plate that has just been served, seen from above",
      },
      cleaning: {
        title: "Cleaning",
        body: "Spotless offices, hotels and hospitals.",
        alt: "The same plate, empty and clean",
      },
    },
    twins: {
      title: "Twin pages",
      body: "Kitchen and Cleaning are built the same way. The services, the photos and the colour of the icons change.",
      kitchen: {
        title: "Kitchen",
        body: "From the daily canteen to catering for an event.",
        alt: "The catering page of fenalsa.com on a phone",
      },
      cleaning: {
        title: "Cleaning",
        body: "From the everyday office to disinfection.",
        alt: "The cleaning and disinfection page of fenalsa.com on a phone",
      },
    },
    cards: {
      title: "Six services, two colours",
      body: "Light blue for cleaning and green for the kitchen. You can tell them apart before reading them.",
      label: "The six service cards of fenalsa.com",
      cleaning: [
        "Card for Limpieza Integral (full cleaning)",
        "Card for Servicios Especiales (special services)",
        "Card for Desinfección de Espacios (disinfection)",
      ],
      kitchen: [
        "Card for Cocina Gourmet (gourmet cooking)",
        "Card for Alta Gastronomía en casa (fine dining at home)",
        "Card for Catering para Eventos (event catering)",
      ],
    },
    brochures: {
      title: "One brochure per business",
      body: "Each client downloads only the one they need.",
      kitchen: "Green Fenalsa brochure, Concesionaria de alimentos (catering)",
      cleaning:
        "Blue Fenalsa brochure, Servicios de limpieza general (cleaning)",
    },
    team: {
      title: "The team shows its face",
      body: "The About page opens with the people who work there.",
      alt: "Three people of the Fenalsa team in their kitchen, wearing the company shirt",
    },
    note: "The logo, the colours and the photos already belonged to Fenalsa. Our work was the website.",
    cta: {
      titulo: "Does your company sell two very different things?",
      texto:
        "We organise the website so that each client goes straight to theirs.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto: "fenalsa.com is live, with both businesses under one name.",
      cifras: [
        { valor: "4", texto: "pages: home, about, kitchen and cleaning" },
        { valor: "2", texto: "businesses, each with its own colour" },
        { valor: "6", texto: "services marked by business" },
      ],
    },
    nextTagline: "Mining PPE quoted over WhatsApp",
  },
  pt: {
    titulo: "Um site que cozinha e limpa",
    heroeAlt: "A página inicial de fenalsa.com em um notebook",
    meta: {
      tipologia: ["Tipologia", ["Site"]],
      industria: ["Setor", "Alimentação coletiva e limpeza"],
      anio: ["Ano", "2025"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento web", "WordPress com Elementor"],
      ],
      entregables: [
        "Entregáveis",
        ["fenalsa.com", "Quatro páginas", "Formulário de orçamento"],
      ],
      vivo: ["No ar", "fenalsa.com", "https://www.fenalsa.com"],
    },
    challenge: {
      title: "O desafio",
      body: "De Arequipa, a Fenalsa cozinha para refeitórios de empresas e universidades, e também limpa escritórios, hotéis e hospitais. Quem entra no site costuma procurar só uma das duas coisas, e precisava encontrá-la sem passar pela outra.",
    },
    plate: {
      title: "O mesmo prato, dois negócios",
      kitchen: {
        title: "Cozinha",
        body: "Cardápios para refeitórios, cafeterias e eventos.",
        alt: "Um prato amarelo recém-servido, visto de cima",
      },
      cleaning: {
        title: "Limpeza",
        body: "Escritórios, hotéis e hospitais impecáveis.",
        alt: "O mesmo prato, vazio e limpo",
      },
    },
    twins: {
      title: "Duas páginas gêmeas",
      body: "Cozinha e Limpeza são montadas do mesmo jeito. Mudam os serviços, as fotos e a cor dos ícones.",
      kitchen: {
        title: "Cozinha",
        body: "Do refeitório diário ao catering de um evento.",
        alt: "A página de alimentação coletiva de fenalsa.com no celular",
      },
      cleaning: {
        title: "Limpeza",
        body: "Do escritório de todo dia à desinfecção.",
        alt: "A página de limpeza e desinfecção de fenalsa.com no celular",
      },
    },
    cards: {
      title: "Seis serviços, duas cores",
      body: "Azul-claro para limpeza e verde para cozinha. Dá para distinguir antes de ler.",
      label: "Os seis cartões de serviços de fenalsa.com",
      cleaning: [
        "Cartão de Limpieza Integral (limpeza completa)",
        "Cartão de Servicios Especiales (serviços especiais)",
        "Cartão de Desinfección de Espacios (desinfecção)",
      ],
      kitchen: [
        "Cartão de Cocina Gourmet (cozinha gourmet)",
        "Cartão de Alta Gastronomía en casa (alta gastronomia em casa)",
        "Cartão de Catering para Eventos (catering para eventos)",
      ],
    },
    brochures: {
      title: "Um folheto por negócio",
      body: "Cada cliente baixa só o que precisa.",
      kitchen:
        "Folheto verde da Fenalsa, Concesionaria de alimentos (alimentação)",
      cleaning:
        "Folheto azul da Fenalsa, Servicios de limpieza general (limpeza)",
    },
    team: {
      title: "A equipe mostra o rosto",
      body: "A página Nosotros abre com as pessoas que trabalham lá.",
      alt: "Três pessoas da equipe da Fenalsa na cozinha, com a camisa da empresa",
    },
    note: "O logotipo, as cores e as fotos já eram da Fenalsa. Nosso trabalho foi o site.",
    cta: {
      titulo: "A sua empresa vende duas coisas muito diferentes?",
      texto:
        "Organizamos o site para que cada cliente chegue direto à sua parte.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto: "fenalsa.com está no ar, com os dois negócios sob o mesmo nome.",
      cifras: [
        { valor: "4", texto: "páginas: início, sobre, cozinha e limpeza" },
        { valor: "2", texto: "negócios, cada um com a sua cor" },
        { valor: "6", texto: "serviços marcados conforme o negócio" },
      ],
    },
    nextTagline: "EPI para mineração cotado pelo WhatsApp",
  },
};

/** The six cards of the site: a grid on the wide screen, a row to slide with the finger on a phone. */
function Cards({ c }: { c: Copy["cards"] }) {
  const cards = [
    ...c.cleaning.map((alt, i) => ({ alt, src: `card-cleaning-${i + 1}` })),
    ...c.kitchen.map((alt, i) => ({ alt, src: `card-kitchen-${i + 1}` })),
  ];
  return (
    <Band tone="light" className="bg-(--client-mist)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <section
        aria-label={c.label}
        className="-mx-(--sangria) mt-12 flex snap-x snap-mandatory scroll-px-(--sangria) gap-4 overflow-x-auto px-(--sangria) [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
      >
        {cards.map(({ src, alt }, i) => (
          <Aparece
            key={src}
            retraso={(i % 3) * 0.08}
            className="relative aspect-square w-72 shrink-0 snap-start overflow-hidden rounded-card md:w-auto"
          >
            <Image
              src={`${IMG}/case/${src}.webp`}
              alt={alt}
              fill
              quality={90}
              sizes="(min-width: 768px) 32vw, 18rem"
              className="object-cover"
            />
          </Aparece>
        ))}
      </section>
    </Band>
  );
}

export default function FenalsaContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={GROUND}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/fe-logo.png`,
          width: 1018,
          height: 461,
          alt: "Fenalsa",
        }}
        heroe={{
          src: `${IMG}/fenalsa-hero.jpg`,
          srcMovil: `${IMG}/fenalsa-hero.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <PlateSplit c={c.plate} img={`${IMG}/case`} />
          <Band tone="light" className="bg-white">
            <Heading
              tone="light"
              title={c.twins.title}
              body={c.twins.body}
              className="max-w-2xl"
            />
            <TwinPages
              kitchen={c.twins.kitchen}
              cleaning={c.twins.cleaning}
              img={`${IMG}/case`}
            />
          </Band>
          <Cards c={c.cards} />
          <Band>
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <Tile
                title={c.brochures.title}
                body={c.brochures.body}
                soft="text-ink/75"
                className="bg-white text-ink"
              >
                <div className="mt-auto grid grid-cols-2 gap-3 px-6 pb-6 md:gap-5 md:px-10 md:pb-10">
                  {(["kitchen", "cleaning"] as const).map((k) => (
                    <div
                      key={k}
                      className="relative aspect-3/4 overflow-hidden rounded-xl"
                    >
                      <Image
                        src={`${IMG}/case/brochure-${k}.webp`}
                        alt={c.brochures[k]}
                        fill
                        quality={90}
                        sizes="(min-width: 768px) 24vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </Tile>
              <Tile
                title={c.team.title}
                body={c.team.body}
                soft="text-white/80"
                className="bg-(--client-blue) text-white"
              >
                <div className="mt-auto px-6 pb-6 md:px-10 md:pb-10">
                  <Image
                    src={`${IMG}/case/team.webp`}
                    alt={c.team.alt}
                    width={1156}
                    height={1006}
                    quality={90}
                    sizes="(min-width: 768px) 46vw, 84vw"
                    className="h-auto w-full"
                  />
                </div>
              </Tile>
            </div>
            <p className="mt-6 text-copy-sm text-white/75">{c.note}</p>
          </Band>
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#073F86", dark: "#A9C853", deep: GROUND }}
        next={{
          name: "3B Profactory",
          tagline: c.nextTagline,
          href: "/casos-de-exito/3bprofactory",
          image: "/images/proyects/3bprofactory/3b-portada-tablet.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="fenalsa" />
        <CaseContactCTA />
      </div>
    </>
  );
}
