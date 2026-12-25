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
import { type BlocksCopy, BlocksOpen } from "./BlocksOpen";

/**
 * MainTech (maintech.com.pe), second version (2026-12-25). It follows the six blocks of the symbol: they open onto
 * the plant where the students work, go on a helmet and a notebook, and hold a site with two doors. Follows
 * GUIA-WORKS.md (skill portafolio-axium).
 *
 * The source file of the identity was lost: the logotype comes from the live site (vectorised, 0.985 overlap with
 * the original) and the colours are measured on it. The four screens of the site were captured on 2026-12-25. The
 * plant is a stock photograph (Unsplash, Dominik Vanyi), not a client's. Helmet, notebook and glass panel are
 * mockups with the real logotype, and the page says so.
 */

const IMG = "/images/proyects/maintech";

const CLIENT_COLORS = {
  "--client-indigo": "rgb(28 17 106)",
  "--client-cyan": "rgb(0 195 245)",
  "--client-pink": "rgb(255 65 106)",
  "--client-ink": "rgb(12 8 48)",
  // Gold of Solutions, taken from its own badge
  "--client-gold": "rgb(222 198 120)",
} as CSSProperties;

type Block = { title: string; body: string };
type Screen = Block & { alt: string };

type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  blocks: BlocksCopy;
  applied: Block & {
    note: string;
    helmet: string;
    notebook: string;
    type: string;
  };
  site: Block & {
    academy: Screen;
    solutions: Screen;
    courses: Screen;
    verify: Screen;
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Seis bloques y toda una marca",
    heroeAlt:
      "El logotipo de MainTech sobre un panel de vidrio, en la entrada de un aula",
    meta: {
      tipologia: ["Tipología", ["Marca", "Página web"]],
      industria: ["Industria", "Formación técnica y consultoría industrial"],
      anio: ["Año", "2024"],
      servicios: [
        "Servicios",
        [
          "Identidad de marca",
          "Sistema tipográfico",
          "Diseño UX/UI",
          "Desarrollo web",
          "SEO técnico",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Símbolo y logotipo",
          "Marca aplicada",
          "maintech.com.pe",
          "Verificación de certificados",
        ],
      ],
      vivo: ["En vivo", "maintech.com.pe", "https://maintech.com.pe"],
    },
    challenge: {
      title: "El reto",
      body: "MainTech forma, desde Arequipa, a quienes mantienen en marcha minas y plantas, y también asesora a las empresas donde trabajan. Llegó sin marca ni sitio, y necesitaba una sola cara para los dos negocios.",
    },
    blocks: {
      title: "El símbolo son seis bloques",
      body: "Rectos, encajados, como piezas de una máquina. Cada uno es una ventana a los lugares donde trabajan sus alumnos.",
      photoAlt:
        "Una planta de procesamiento de mineral de noche, con sus fajas transportadoras iluminadas",
      logoAlt: "Logotipo de MainTech, El futuro del mantenimiento tecnológico",
    },
    applied: {
      title: "Del casco al cuaderno",
      body: "El mismo símbolo funciona sobre plástico, tela o pantalla.",
      note: "El casco y el cuaderno son simulaciones con el logotipo real.",
      helmet: "Casco de seguridad blanco con el logotipo de MainTech",
      notebook:
        "Cuaderno azul de tapa dura con el logotipo de MainTech en blanco",
      type: "La letra de la marca: Orbitron para los titulares y Poppins para el texto",
    },
    site: {
      title: "Un sitio con dos puertas",
      body: "Al entrar se elige: aprender o contratar. La marca es la misma en los dos lados.",
      academy: {
        title: "Academy",
        body: "Cursos para quienes trabajan en minería e industria.",
        alt: "La portada de MainTech Academy: Confiabilidad y Datos aplicados",
      },
      solutions: {
        title: "Solutions",
        body: "Consultoría para plantas y flotas.",
        alt: "La portada de MainTech Solutions: Soluciones para Confiabilidad, Tecnología y Gestión de Activos",
      },
      courses: {
        title: "Catálogo",
        body: "Un buscador y las especialidades a la mano.",
        alt: "El catálogo de cursos de maintech.com.pe en el celular",
      },
      verify: {
        title: "Certificados",
        body: "Cada uno tiene un código, y cualquiera puede comprobarlo.",
        alt: "La página para verificar un certificado por su código en maintech.com.pe",
      },
    },
    cta: {
      titulo: "¿Tu empresa tiene dos negocios y una sola cara?",
      texto:
        "Diseñamos la marca y el sitio juntos, para que se entienda todo desde la entrada.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "maintech.com.pe está en línea, con la marca, los cursos y la consultoría en el mismo lugar.",
      cifras: [
        { valor: "6", texto: "bloques en el símbolo" },
        { valor: "2", texto: "negocios en un solo sitio" },
        { valor: "1", texto: "código para comprobar cada certificado" },
      ],
    },
    nextTagline: "WhatsApp en equipo, con un bot que sabe cuándo pasar el chat",
  },
  en: {
    titulo: "Six blocks and a whole brand",
    heroeAlt:
      "The MainTech logotype on a glass panel, at the entrance of a classroom",
    meta: {
      tipologia: ["Typology", ["Brand", "Website"]],
      industria: ["Industry", "Technical training and industrial consulting"],
      anio: ["Year", "2024"],
      servicios: [
        "Services",
        [
          "Brand identity",
          "Type system",
          "UX/UI design",
          "Web development",
          "Technical SEO",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "Symbol and logotype",
          "Applied brand",
          "maintech.com.pe",
          "Certificate check",
        ],
      ],
      vivo: ["Live", "maintech.com.pe", "https://maintech.com.pe"],
    },
    challenge: {
      title: "The challenge",
      body: "From Arequipa, MainTech trains the people who keep mines and plants running, and advises the companies they work for. It came with no brand and no website, and needed a single face for both businesses.",
    },
    blocks: {
      title: "The symbol is six blocks",
      body: "Straight, fitted together, like the parts of a machine. Each one is a window onto the places where its students work.",
      photoAlt:
        "A mineral processing plant at night, with its conveyor belts lit",
      logoAlt: "MainTech logotype, El futuro del mantenimiento tecnológico",
    },
    applied: {
      title: "From the helmet to the notebook",
      body: "The same symbol works on plastic, cloth or screen.",
      note: "The helmet and the notebook are mockups with the real logotype.",
      helmet: "White safety helmet with the MainTech logotype",
      notebook: "Blue hardcover notebook with the MainTech logotype in white",
      type: "The typefaces of the brand: Orbitron for headlines and Poppins for text",
    },
    site: {
      title: "One site with two doors",
      body: "On the way in you choose: learn or hire. The brand is the same on both sides.",
      academy: {
        title: "Academy",
        body: "Courses for people who work in mining and industry.",
        alt: "The MainTech Academy home page: Confiabilidad y Datos aplicados",
      },
      solutions: {
        title: "Solutions",
        body: "Consulting for plants and fleets.",
        alt: "The MainTech Solutions home page: reliability, technology and asset management",
      },
      courses: {
        title: "Catalogue",
        body: "A search box, and the specialities at hand.",
        alt: "The course catalogue of maintech.com.pe on a phone",
      },
      verify: {
        title: "Certificates",
        body: "Each one has a code, and anyone can check it.",
        alt: "The page to check a certificate by its code on maintech.com.pe",
      },
    },
    cta: {
      titulo: "Does your company have two businesses and one face?",
      texto:
        "We design the brand and the site together, so that everything is clear from the entrance.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "maintech.com.pe is live, with the brand, the courses and the consulting in the same place.",
      cifras: [
        { valor: "6", texto: "blocks in the symbol" },
        { valor: "2", texto: "businesses in one site" },
        { valor: "1", texto: "code to check each certificate" },
      ],
    },
    nextTagline: "Team WhatsApp, with a bot that knows when to hand off",
  },
  pt: {
    titulo: "Seis blocos e toda uma marca",
    heroeAlt:
      "O logotipo da MainTech sobre um painel de vidro, na entrada de uma sala de aula",
    meta: {
      tipologia: ["Tipologia", ["Marca", "Site"]],
      industria: ["Setor", "Formação técnica e consultoria industrial"],
      anio: ["Ano", "2024"],
      servicios: [
        "Serviços",
        [
          "Identidade de marca",
          "Sistema tipográfico",
          "Design UX/UI",
          "Desenvolvimento web",
          "SEO técnico",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Símbolo e logotipo",
          "Marca aplicada",
          "maintech.com.pe",
          "Verificação de certificados",
        ],
      ],
      vivo: ["No ar", "maintech.com.pe", "https://maintech.com.pe"],
    },
    challenge: {
      title: "O desafio",
      body: "De Arequipa, a MainTech forma quem mantém minas e plantas funcionando, e também assessora as empresas onde essas pessoas trabalham. Chegou sem marca nem site, e precisava de uma só cara para os dois negócios.",
    },
    blocks: {
      title: "O símbolo são seis blocos",
      body: "Retos, encaixados, como peças de uma máquina. Cada um é uma janela para os lugares onde trabalham os seus alunos.",
      photoAlt:
        "Uma planta de processamento de minério à noite, com as esteiras iluminadas",
      logoAlt: "Logotipo da MainTech, El futuro del mantenimiento tecnológico",
    },
    applied: {
      title: "Do capacete ao caderno",
      body: "O mesmo símbolo funciona sobre plástico, tecido ou tela.",
      note: "O capacete e o caderno são simulações com o logotipo real.",
      helmet: "Capacete de segurança branco com o logotipo da MainTech",
      notebook:
        "Caderno azul de capa dura com o logotipo da MainTech em branco",
      type: "As letras da marca: Orbitron para os títulos e Poppins para o texto",
    },
    site: {
      title: "Um site com duas portas",
      body: "Na entrada se escolhe: aprender ou contratar. A marca é a mesma dos dois lados.",
      academy: {
        title: "Academy",
        body: "Cursos para quem trabalha em mineração e indústria.",
        alt: "A página inicial da MainTech Academy: Confiabilidad y Datos aplicados",
      },
      solutions: {
        title: "Solutions",
        body: "Consultoria para plantas e frotas.",
        alt: "A página inicial da MainTech Solutions: confiabilidade, tecnologia e gestão de ativos",
      },
      courses: {
        title: "Catálogo",
        body: "Uma busca e as especialidades à mão.",
        alt: "O catálogo de cursos de maintech.com.pe no celular",
      },
      verify: {
        title: "Certificados",
        body: "Cada um tem um código, e qualquer pessoa pode conferi-lo.",
        alt: "A página para verificar um certificado pelo código em maintech.com.pe",
      },
    },
    cta: {
      titulo: "A sua empresa tem dois negócios e uma só cara?",
      texto:
        "Desenhamos a marca e o site juntos, para que tudo se entenda desde a entrada.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "maintech.com.pe está no ar, com a marca, os cursos e a consultoria no mesmo lugar.",
      cifras: [
        { valor: "6", texto: "blocos no símbolo" },
        { valor: "2", texto: "negócios em um só site" },
        { valor: "1", texto: "código para conferir cada certificado" },
      ],
    },
    nextTagline: "WhatsApp em equipe, com um bot que sabe a hora de passar",
  },
};

/** The brand outside the screen: helmet, notebook and letters, in one row that swaps to one column on a phone. */
function Applied({ c }: { c: Copy["applied"] }) {
  const pieces = [
    { src: "mt-casco-banco.jpg", alt: c.helmet },
    { src: "mt-manual.jpg", alt: c.notebook },
    { src: "mt-tipografia.jpg", alt: c.type },
  ];
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
        {pieces.map(({ src, alt }, i) => (
          <Aparece
            key={src}
            retraso={i * 0.08}
            className="relative aspect-square overflow-hidden rounded-card md:aspect-4/5"
          >
            <Image
              src={`${IMG}/${src}`}
              alt={alt}
              fill
              quality={90}
              sizes="(min-width: 768px) 32vw, 92vw"
              className={`object-cover ${i === 2 ? "object-left" : ""}`}
            />
          </Aparece>
        ))}
      </div>
      <p className="mt-6 text-copy-sm text-white/75">{c.note}</p>
    </Band>
  );
}

/** The two doors take a full row each on the wide screen; under them, two pages on the phone. */
function Site({ c }: { c: Copy["site"] }) {
  const doors = [
    {
      ...c.academy,
      key: "academy",
      tile: "bg-(--client-indigo) text-white",
      soft: "text-white/80",
    },
    {
      ...c.solutions,
      key: "solutions",
      tile: "bg-(--client-gold)",
      soft: "text-ink/80",
    },
  ];
  const pages = [
    {
      ...c.courses,
      key: "courses",
      tile: "bg-(--client-pink)",
      soft: "text-ink/85",
    },
    {
      ...c.verify,
      key: "verify",
      tile: "bg-(--client-cyan)",
      soft: "text-ink/80",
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
        {doors.map(({ key, tile, soft, title, body, alt }) => (
          <Tile
            key={key}
            title={title}
            body={body}
            soft={soft}
            className={tile}
          >
            <div className="mt-auto pl-6 max-md:hidden md:pl-10">
              <div className="relative aspect-4/3 overflow-hidden rounded-tl-xl shadow-piece">
                <Image
                  src={`${IMG}/case/${key}.webp`}
                  alt={alt}
                  fill
                  quality={90}
                  sizes="(min-width: 768px) 60vw, 10vw"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
            <Phone src={`${key}-phone`} alt={alt} className="md:hidden" />
          </Tile>
        ))}
        {pages.map(({ key, tile, soft, title, body, alt }) => (
          <Tile
            key={key}
            title={title}
            body={body}
            soft={soft}
            className={tile}
          >
            <Phone src={`${key}-phone`} alt={alt} />
          </Tile>
        ))}
      </div>
    </Band>
  );
}

function Phone({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`mt-auto px-6 ${className}`}>
      <div className="relative mx-auto aspect-5/8 max-w-80 overflow-hidden rounded-t-4xl shadow-piece">
        <Image
          src={`${IMG}/case/${src}.webp`}
          alt={alt}
          fill
          quality={90}
          sizes="20rem"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export default function MaintechContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo="#0C0830"
        titulo={c.titulo}
        logo={{
          src: `${IMG}/case/logo-white.webp`,
          width: 1584,
          height: 324,
          alt: "MainTech",
        }}
        heroe={{
          src: `${IMG}/mt-rotulo.jpg`,
          srcMovil: `${IMG}/mt-rotulo-movil.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <BlocksOpen
            c={c.blocks}
            photo={`${IMG}/case/plant-night.jpg`}
            logo={`${IMG}/case/logo-white.webp`}
          />
          <Applied c={c.applied} />
          <Site c={c.site} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#1C116A", dark: "#00C3F5", deep: "#0C0830" }}
        next={{
          name: "Dialo",
          tagline: c.nextTagline,
          href: "/casos-de-exito/dialo",
          image: "/images/proyects/dialo/dialo-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="maintech" />
        <CaseContactCTA />
      </div>
    </>
  );
}
