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
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { HeadToToe, type HeadToToeCopy } from "./HeadToToe";

/**
 * 3B Profactory (3bprofactory.com), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * The shop hides its prices on purpose: the buyer sends a list and 3B answers with a quote. The screens are captures
 * of the live shop taken on 2026-12-25, and the message is the text that the shop writes for that same list, word for
 * word. Nothing was sent. The cover is a mockup with the real home page on it.
 */

const IMG = "/images/proyects/3bprofactory";
const GROUND = "#0D1410";

const CLIENT_COLORS = {
  "--client-green": "rgb(33 174 75)",
  "--client-forest": "rgb(16 48 28)",
  "--client-grey": "rgb(227 233 230)",
} as CSSProperties;

/** Written by the shop, always in Spanish. */
const MESSAGE = [
  "Hola, quiero cotizar:",
  "• 24 × Casco Forte (Naranja)\n• 12 × Respirador de Silicona Media Cara (L)\n• 30 × Bota de Seguridad Forte Max",
  "¿Me confirman stock y precio?",
];

type Block = { title: string; body: string };
type Screen = Block & { alt: string };

type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  worker: HeadToToeCopy;
  quote: Block & { pick: Screen; list: Screen; send: Block };
  own: Block & { line: Screen; norms: Screen };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una tienda sin\u00a0precios",
    heroeAlt:
      "La portada de 3bprofactory.com en una laptop, junto a un casco y unos lentes de seguridad",
    meta: {
      tipologia: ["Tipología", ["Tienda en línea"]],
      industria: ["Industria", "Seguridad industrial"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Diseño UX/UI",
          "Desarrollo sobre Vendiq",
          "Carga del catálogo",
          "Fotos de producto",
        ],
      ],
      entregables: [
        "Entregables",
        ["3bprofactory.com", "Lista de cotización", "Fichas con normas"],
      ],
      vivo: ["En vivo", "3bprofactory.com", "https://3bprofactory.com"],
    },
    challenge: {
      title: "El reto",
      body: "3B Profactory equipa a minas y contratistas del sur del Perú. Vendía con un PDF y fotos sueltas por WhatsApp, y cada consulta empezaba de cero. En este rubro el precio depende de la cantidad, así que una tienda común no servía.",
    },
    worker: {
      title: "De la cabeza a los pies",
      body: "El catálogo se recorre como se viste un trabajador antes de entrar a la mina.",
      figure:
        "Un trabajador armado solo con productos de la tienda: casco, lentes, respirador, chaleco, guantes y botas",
      parts: {
        head: { name: "Cabeza", product: "Casco Forte" },
        eyes: { name: "Ojos", product: "Tittan Glass Claro" },
        breath: { name: "Respiración", product: "Respirador Media Cara" },
        body: { name: "Cuerpo", product: "Chaleco RFX 4 Bandas" },
        hands: { name: "Manos", product: "Resistor XT" },
        feet: { name: "Pies", product: "Bota Forte Max" },
      },
    },
    quote: {
      title: "En lugar de pagar, se cotiza",
      body: "El carrito es una lista. Se manda por WhatsApp y 3B responde con el stock y el precio en el mismo chat.",
      pick: {
        title: "Elegir",
        body: "Talla, color y cuántas unidades.",
        alt: "La ficha del Casco Forte en el celular, con el color y 24 unidades elegidas",
      },
      list: {
        title: "Juntar",
        body: "Todo el pedido en una lista.",
        alt: "La lista de cotización con casco, respirador y botas: 66 unidades",
      },
      send: {
        title: "Enviar",
        body: "El mensaje ya sale escrito.",
      },
    },
    own: {
      title: "Lo suyo va primero",
      body: "3B también fabrica: guantes, lentes y trajes con su propia marca. Esa línea abre la tienda, y cada ficha muestra las normas que cumple.",
      line: {
        title: "Línea 3B",
        body: "Diez productos de diseño propio.",
        alt: "La página de la Línea 3B, con los guantes Irongrip y Resistor XT sobre roca",
      },
      norms: {
        title: "Normas a la vista",
        body: "Lo primero que revisa el área de seguridad.",
        alt: "La ficha del guante Resistor XT con sus normas EN 388, ANSI 105 y ANSI 138",
      },
    },
    cta: {
      titulo: "¿Vendes a empresas y tu precio cambia con cada pedido?",
      texto:
        "Hacemos tiendas que cotizan, para que el cliente llegue al chat con su lista hecha.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "3bprofactory.com está en línea, y cada conversación empieza con una lista clara.",
      cifras: [
        { valor: "+70", texto: "productos, del casco a las botas" },
        { valor: "0", texto: "precios en la tienda: todo se cotiza" },
        { valor: "1", texto: "mensaje de WhatsApp con el pedido completo" },
      ],
    },
    nextTagline: "Snickers veganos que se ven por dentro antes de pedirlos",
  },
  en: {
    titulo: "A shop with no\u00a0prices",
    heroeAlt:
      "The home page of 3bprofactory.com on a laptop, next to a helmet and safety glasses",
    meta: {
      tipologia: ["Typology", ["Online shop"]],
      industria: ["Industry", "Industrial safety"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        [
          "UX/UI design",
          "Development on Vendiq",
          "Catalogue loading",
          "Product photos",
        ],
      ],
      entregables: [
        "Deliverables",
        ["3bprofactory.com", "Quote list", "Product pages with standards"],
      ],
      vivo: ["Live", "3bprofactory.com", "https://3bprofactory.com"],
    },
    challenge: {
      title: "The challenge",
      body: "3B Profactory equips mines and contractors in the south of Peru. It sold with a PDF and loose photos over WhatsApp, and every enquiry started from zero. In this trade the price depends on the quantity, so an ordinary shop was no use.",
    },
    worker: {
      title: "From head to toe",
      body: "You go through the catalogue the way a worker gets dressed before entering the mine.",
      figure:
        "A worker made only of products of the shop: helmet, glasses, respirator, vest, gloves and boots",
      parts: {
        head: { name: "Head", product: "Casco Forte" },
        eyes: { name: "Eyes", product: "Tittan Glass Claro" },
        breath: { name: "Breathing", product: "Respirador Media Cara" },
        body: { name: "Body", product: "Chaleco RFX 4 Bandas" },
        hands: { name: "Hands", product: "Resistor XT" },
        feet: { name: "Feet", product: "Bota Forte Max" },
      },
    },
    quote: {
      title: "You ask for a quote instead of paying",
      body: "The cart is a list. It goes out over WhatsApp, and 3B answers with stock and price in the same chat.",
      pick: {
        title: "Choose",
        body: "Size, colour and how many units.",
        alt: "The page of the Forte helmet on a phone, with the colour and 24 units chosen",
      },
      list: {
        title: "Gather",
        body: "The whole order in one list.",
        alt: "The quote list with helmet, respirator and boots: 66 units",
      },
      send: {
        title: "Send",
        body: "The message comes already written.",
      },
    },
    own: {
      title: "Their own line goes first",
      body: "3B also makes products: gloves, glasses and suits under its own brand. That line opens the shop, and every product page shows the standards it meets.",
      line: {
        title: "3B Line",
        body: "Ten products of its own design.",
        alt: "The page of the 3B Line, with the Irongrip and Resistor XT gloves on rock",
      },
      norms: {
        title: "Standards in sight",
        body: "The first thing a safety department checks.",
        alt: "The page of the Resistor XT glove with its standards EN 388, ANSI 105 and ANSI 138",
      },
    },
    cta: {
      titulo: "Do you sell to companies, with a price that changes every time?",
      texto:
        "We build shops that quote, so that the client reaches the chat with the list ready.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "3bprofactory.com is live, and every conversation starts with a clear list.",
      cifras: [
        { valor: "70+", texto: "products, from the helmet to the boots" },
        { valor: "0", texto: "prices in the shop: everything is quoted" },
        { valor: "1", texto: "WhatsApp message with the whole order" },
      ],
    },
    nextTagline: "Vegan snack bars you see from the inside before ordering",
  },
  pt: {
    titulo: "Uma loja sem\u00a0preços",
    heroeAlt:
      "A página inicial de 3bprofactory.com em um notebook, ao lado de um capacete e óculos de segurança",
    meta: {
      tipologia: ["Tipologia", ["Loja online"]],
      industria: ["Setor", "Segurança industrial"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Design UX/UI",
          "Desenvolvimento sobre Vendiq",
          "Carga do catálogo",
          "Fotos de produto",
        ],
      ],
      entregables: [
        "Entregáveis",
        ["3bprofactory.com", "Lista de orçamento", "Fichas com normas"],
      ],
      vivo: ["No ar", "3bprofactory.com", "https://3bprofactory.com"],
    },
    challenge: {
      title: "O desafio",
      body: "A 3B Profactory equipa minas e empreiteiras do sul do Peru. Vendia com um PDF e fotos soltas pelo WhatsApp, e cada consulta começava do zero. Nesse setor o preço depende da quantidade, então uma loja comum não servia.",
    },
    worker: {
      title: "Da cabeça aos pés",
      body: "O catálogo se percorre como um trabalhador se veste antes de entrar na mina.",
      figure:
        "Um trabalhador montado só com produtos da loja: capacete, óculos, respirador, colete, luvas e botas",
      parts: {
        head: { name: "Cabeça", product: "Casco Forte" },
        eyes: { name: "Olhos", product: "Tittan Glass Claro" },
        breath: { name: "Respiração", product: "Respirador Media Cara" },
        body: { name: "Corpo", product: "Chaleco RFX 4 Bandas" },
        hands: { name: "Mãos", product: "Resistor XT" },
        feet: { name: "Pés", product: "Bota Forte Max" },
      },
    },
    quote: {
      title: "Em vez de pagar, pede-se orçamento",
      body: "O carrinho é uma lista. Ela vai pelo WhatsApp, e a 3B responde com o estoque e o preço na mesma conversa.",
      pick: {
        title: "Escolher",
        body: "Tamanho, cor e quantas unidades.",
        alt: "A ficha do capacete Forte no celular, com a cor e 24 unidades escolhidas",
      },
      list: {
        title: "Juntar",
        body: "O pedido inteiro em uma lista.",
        alt: "A lista de orçamento com capacete, respirador e botas: 66 unidades",
      },
      send: {
        title: "Enviar",
        body: "A mensagem já sai escrita.",
      },
    },
    own: {
      title: "O que é deles vem primeiro",
      body: "A 3B também fabrica: luvas, óculos e macacões com marca própria. Essa linha abre a loja, e cada ficha mostra as normas que cumpre.",
      line: {
        title: "Linha 3B",
        body: "Dez produtos de design próprio.",
        alt: "A página da Linha 3B, com as luvas Irongrip e Resistor XT sobre rocha",
      },
      norms: {
        title: "Normas à vista",
        body: "A primeira coisa que a área de segurança confere.",
        alt: "A ficha da luva Resistor XT com as normas EN 388, ANSI 105 e ANSI 138",
      },
    },
    cta: {
      titulo: "Você vende para empresas e o preço muda a cada pedido?",
      texto:
        "Fazemos lojas que orçam, para que o cliente chegue à conversa com a lista pronta.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "3bprofactory.com está no ar, e cada conversa começa com uma lista clara.",
      cifras: [
        { valor: "+70", texto: "produtos, do capacete às botas" },
        { valor: "0", texto: "preços na loja: tudo é orçado" },
        { valor: "1", texto: "mensagem de WhatsApp com o pedido completo" },
      ],
    },
    nextTagline: "Barras veganas vistas por dentro antes de pedir",
  },
};

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mt-auto px-6">
      <div className="relative mx-auto aspect-5/8 max-w-80 overflow-hidden rounded-t-4xl bg-white shadow-piece">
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

/** Choose, gather, send: the way of an order, and the message that the shop writes at the end. */
function Quote({ c }: { c: Copy["quote"] }) {
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-3">
        <Tile
          title={c.pick.title}
          body={c.pick.body}
          soft="text-ink/75"
          className="bg-(--client-grey)"
        >
          <Phone src="phone-product" alt={c.pick.alt} />
        </Tile>
        <Tile
          title={c.list.title}
          body={c.list.body}
          soft="text-white/80"
          className="bg-(--client-forest) text-white"
        >
          <Phone src="phone-list" alt={c.list.alt} />
        </Tile>
        <Tile
          title={c.send.title}
          body={c.send.body}
          soft="text-ink/85"
          className="bg-(--client-green)"
        >
          <blockquote
            lang="es"
            className="m-6 space-y-4 lg:my-auto whitespace-pre-line rounded-2xl rounded-br-sm bg-white p-6 text-card-copy md:mx-10"
          >
            {MESSAGE.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>
        </Tile>
      </div>
    </Band>
  );
}

/** The house brand: its page as wide as the row, and the standards of a glove next to the text. */
function OwnLine({ c }: { c: Copy["own"] }) {
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Tile
            title={c.line.title}
            body={c.line.body}
            soft="text-white/80"
            className="bg-(--client-forest) text-white"
          >
            <div className="mt-auto pl-6 max-md:hidden md:pl-10">
              <div className="relative aspect-3/2 overflow-hidden rounded-tl-xl shadow-piece">
                <Image
                  src={`${IMG}/case/line-3b.webp`}
                  alt={c.line.alt}
                  fill
                  quality={90}
                  sizes="(min-width: 1024px) 56vw, 92vw"
                  className="object-cover object-left-top"
                />
              </div>
            </div>
            <div className="mt-auto md:hidden">
              <Phone src="line-3b-phone" alt={c.line.alt} />
            </div>
          </Tile>
        </div>
        <div className="lg:col-span-2">
          <Tile
            title={c.norms.title}
            body={c.norms.body}
            soft="text-ink/75"
            className="bg-white text-ink"
          >
            <div className="my-auto px-6 pb-8 md:px-10 md:pb-10">
              <Image
                src={`${IMG}/case/norms.webp`}
                alt={c.norms.alt}
                width={1360}
                height={820}
                quality={90}
                sizes="(min-width: 1024px) 34vw, 86vw"
                className="h-auto w-full"
              />
            </div>
          </Tile>
        </div>
      </div>
    </Band>
  );
}

export default function TresbprofactoryContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={GROUND}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/case/logo-white.svg`,
          width: 638,
          height: 351,
          alt: "3B Profactory",
        }}
        heroe={{
          src: `${IMG}/3b-portada-laptop.jpg`,
          srcMovil: `${IMG}/case/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <HeadToToe c={c.worker} img={`${IMG}/case`} />
          <Quote c={c.quote} />
          <OwnLine c={c.own} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#10301C", dark: "#21AE4B", deep: GROUND }}
        next={{
          name: "Dakota Fit",
          tagline: c.nextTagline,
          href: "/casos-de-exito/dakotafit",
          image: "/images/proyects/dakotafit/dakotafit-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="3bprofactory" />
        <CaseContactCTA />
      </div>
    </>
  );
}
