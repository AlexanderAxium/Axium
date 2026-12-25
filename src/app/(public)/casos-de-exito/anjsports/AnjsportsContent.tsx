"use client";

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
import { useTranslation } from "~/hooks/useTranslation";
import { type RallyCopy, TableRally } from "./TableRally";

/**
 * ANJ Sports (anjsports.com), third version (2026-12-25). It follows one rubber: the four versions it is sold in
 * are the four courts of a table, and each bounce of the ball shows the stock of one. Follows GUIA-WORKS.md
 * (skill portafolio-axium).
 *
 * Every screen is the live store: the variant panels and the five cards were captured on 2026-12-25, the two
 * videos on 2026-10-07 (the home page was the same on 2026-12-25). The player of the videos and the athletes are
 * those that ANJ publishes on its own site. "200+" products: the catalogue counted 240 on 2026-12-25 and 251 in
 * October, so the exact figure is not written anywhere.
 */

const IMG = "/images/proyects/anjsports";

const CYAN = "rgb(43 232 200)";
const CLIENT_COLORS = {
  "--client-black": "rgb(20 20 24)",
  "--client-red": "rgb(196 28 44)",
  "--client-cyan": CYAN,
  "--client-floor": "color-mix(in srgb, rgb(20 60 120) 9%, white)",
} as CSSProperties;

const BRANDS = [
  { key: "xiom", name: "XIOM", product: "Jekyll & Hyde C52.5", type: "rubber" },
  {
    key: "butterfly",
    name: "Butterfly",
    product: "Viscaria Super ALC",
    type: "blade",
  },
  { key: "victas", name: "VICTAS", product: "VO > 103", type: "rubber" },
  {
    key: "sanwei",
    name: "SANWEI",
    product: "Bravo Bee Carbon",
    type: "racket",
  },
  {
    key: "neubauer",
    name: "Dr. Neubauer",
    product: "ABS 3 Pro",
    type: "rubber",
  },
] as const;

type Block = { title: string; body: string };

type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  rally: RallyCopy;
  colour: Block & { alt: string };
  brands: Block & {
    card: string;
    types: Record<(typeof BRANDS)[number]["type"], string>;
    /** What the chip of each card says, in the order of BRANDS. */
    stock: string[];
  };
  athletes: Block & { alt: string };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "La tienda donde cada goma lleva su propio stock",
    heroeAlt:
      "Un celular sobre una mesa de tenis de mesa, junto a la pelota y la paleta, con la portada de anjsports.com",
    meta: {
      tipologia: ["Tipología", ["Tienda online", "A medida", "Vendiq"]],
      industria: ["Industria", "Tenis de mesa · distribución y venta"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Diseño UX/UI",
          "Desarrollo web",
          "Tienda online a medida",
          "Integración con Vendiq",
          "Catálogo y variantes",
          "Checkout y pagos",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "anjsports.com",
          "Catálogo con filtros",
          "Fichas con variantes",
          "Carrito y checkout",
        ],
      ],
      vivo: ["En vivo", "anjsports.com", "https://anjsports.com"],
    },
    challenge: {
      title: "El reto",
      body: "Una goma de tenis de mesa no es un solo producto: se vende en dos colores y en varios grosores, y cada combinación tiene su propio stock. ANJ distribuye cinco marcas desde 2010 y necesitaba una tienda que llevara esa cuenta sin perder su cara deportiva.",
    },
    rally: {
      title: "Cada combinación, su propio stock",
      body: "Dos colores por dos grosores: los cuatro cuadros de la mesa. La pelota pregunta y la tienda responde. Toca un cuadro para probar.",
      versions: [
        { color: "Negra", thickness: "MAX" },
        { color: "Roja", thickness: "MAX" },
        { color: "Negra", thickness: "2.0" },
        { color: "Roja", thickness: "2.0" },
      ],
      units: "unidades",
      soldOut: "agotada",
      product: "XIOM Omega VII Asia",
      note: "Ficha real de anjsports.com, el 25 de diciembre de 2026",
      panelAlt:
        "La ficha de la goma XIOM Omega VII Asia en anjsports.com con la opción elegida, su precio y su stock:",
    },
    colour: {
      title: "Cambia de color con la marca",
      body: "La tienda es negra para que el color lo ponga cada marca: cian cuando entra XIOM, magenta cuando entra Butterfly.",
      alt: "La portada de anjsports.com en una ventana y en un celular, animada: el carrusel pasa del magenta de Butterfly al cian de XIOM y el fondo cambia de color con él",
    },
    brands: {
      title: "Cinco marcas en una sola tienda",
      body: "El stock se ve desde el catálogo: en verde si hay, en naranja si quedan las últimas.",
      card: "Tarjeta del catálogo de anjsports.com:",
      types: { rubber: "Goma", blade: "Madera", racket: "Raqueta armada" },
      stock: [
        "18 unidades disponibles",
        "últimas 1 unidad",
        "últimas 2 unidades",
        "7 unidades disponibles",
        "7 unidades disponibles",
      ],
    },
    athletes: {
      title: "Los jugadores, en la portada",
      body: "ANJ patrocina a jugadores que compiten, y la tienda los lleva en su página de inicio.",
      alt: "La sección de deportistas de anjsports.com, animada: el carrusel de jugadores patrocinados avanza con las flechas",
    },
    cta: {
      titulo: "¿Tu producto tiene más de una versión?",
      texto:
        "Hacemos la tienda a la medida de cómo se vende lo tuyo, con el stock de cada versión en vivo.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "anjsports.com está en línea. El catálogo, el stock y los pedidos se manejan en Vendiq, y el cliente paga sin salir de la tienda.",
      cifras: [
        { valor: "200+", texto: "productos en el catálogo" },
        { valor: "5", texto: "marcas de tenis de mesa" },
        { valor: "4", texto: "pasos para pagar, sin salir de anjsports.com" },
      ],
    },
    nextTagline: "Una marca entera y el sitio donde vive",
  },
  en: {
    titulo: "The store where every rubber keeps its own stock",
    heroeAlt:
      "A phone on a table tennis table, next to the ball and the paddle, showing the anjsports.com home page",
    meta: {
      tipologia: ["Typology", ["Online store", "Custom-built", "Vendiq"]],
      industria: ["Industry", "Table tennis · distribution and retail"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        [
          "UX/UI design",
          "Web development",
          "Custom online store",
          "Vendiq integration",
          "Catalogue and variants",
          "Checkout and payments",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "anjsports.com",
          "Filterable catalogue",
          "Product pages with variants",
          "Cart and checkout",
        ],
      ],
      vivo: ["Live", "anjsports.com", "https://anjsports.com"],
    },
    challenge: {
      title: "The challenge",
      body: "A table tennis rubber is not one product: it is sold in two colours and several thicknesses, and every combination has its own stock. ANJ has distributed five brands since 2010 and needed a store that kept that count without losing its sporting look.",
    },
    rally: {
      title: "Every combination, its own stock",
      body: "Two colours by two thicknesses: the four courts of the table. The ball asks and the store answers. Touch a court to try it.",
      versions: [
        { color: "Black", thickness: "MAX" },
        { color: "Red", thickness: "MAX" },
        { color: "Black", thickness: "2.0" },
        { color: "Red", thickness: "2.0" },
      ],
      units: "units",
      soldOut: "sold out",
      product: "XIOM Omega VII Asia",
      note: "Real product page of anjsports.com, on 25 December 2026",
      panelAlt:
        "The page of the XIOM Omega VII Asia rubber on anjsports.com with the chosen option, its price and its stock:",
    },
    colour: {
      title: "It changes colour with the brand",
      body: "The store is black so that each brand brings the colour: cyan when XIOM comes in, magenta when Butterfly does.",
      alt: "The anjsports.com home page in a browser window and on a phone, animated: the carousel goes from Butterfly magenta to XIOM cyan and the background changes colour with it",
    },
    brands: {
      title: "Five brands in one store",
      body: "Stock shows from the catalogue: green when there is, orange when the last ones are left.",
      card: "Card of the anjsports.com catalogue:",
      types: { rubber: "Rubber", blade: "Blade", racket: "Ready-made racket" },
      stock: [
        "18 units available",
        "last unit",
        "last 2 units",
        "7 units available",
        "7 units available",
      ],
    },
    athletes: {
      title: "The players, on the home page",
      body: "ANJ sponsors players who compete, and the store carries them on its home page.",
      alt: "The athletes section of anjsports.com, animated: the carousel of sponsored players moves on with the arrows",
    },
    cta: {
      titulo: "Does your product come in more than one version?",
      texto:
        "We build the store around how you sell, with live stock for every version.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "anjsports.com is live. The catalogue, the stock and the orders are run in Vendiq, and customers pay without leaving the store.",
      cifras: [
        { valor: "200+", texto: "products in the catalogue" },
        { valor: "5", texto: "table tennis brands" },
        { valor: "4", texto: "steps to pay, without leaving anjsports.com" },
      ],
    },
    nextTagline: "A whole brand and the site where it lives",
  },
  pt: {
    titulo: "A loja onde cada borracha tem o seu próprio estoque",
    heroeAlt:
      "Um celular sobre uma mesa de tênis de mesa, ao lado da bola e da raquete, com a capa de anjsports.com",
    meta: {
      tipologia: ["Tipologia", ["Loja online", "Sob medida", "Vendiq"]],
      industria: ["Setor", "Tênis de mesa · distribuição e venda"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Design UX/UI",
          "Desenvolvimento web",
          "Loja online sob medida",
          "Integração com o Vendiq",
          "Catálogo e variantes",
          "Checkout e pagamentos",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "anjsports.com",
          "Catálogo com filtros",
          "Páginas com variantes",
          "Carrinho e checkout",
        ],
      ],
      vivo: ["No ar", "anjsports.com", "https://anjsports.com"],
    },
    challenge: {
      title: "O desafio",
      body: "Uma borracha de tênis de mesa não é um só produto: é vendida em duas cores e em várias espessuras, e cada combinação tem o seu próprio estoque. A ANJ distribui cinco marcas desde 2010 e precisava de uma loja que levasse essa conta sem perder a sua cara esportiva.",
    },
    rally: {
      title: "Cada combinação, o seu próprio estoque",
      body: "Duas cores por duas espessuras: os quatro quadros da mesa. A bola pergunta e a loja responde. Toque em um quadro para testar.",
      versions: [
        { color: "Preta", thickness: "MAX" },
        { color: "Vermelha", thickness: "MAX" },
        { color: "Preta", thickness: "2.0" },
        { color: "Vermelha", thickness: "2.0" },
      ],
      units: "unidades",
      soldOut: "esgotada",
      product: "XIOM Omega VII Asia",
      note: "Página real de anjsports.com, em 25 de dezembro de 2026",
      panelAlt:
        "A página da borracha XIOM Omega VII Asia em anjsports.com com a opção escolhida, o preço e o estoque:",
    },
    colour: {
      title: "Muda de cor com a marca",
      body: "A loja é preta para que cada marca traga a cor: ciano quando entra a XIOM, magenta quando entra a Butterfly.",
      alt: "A capa de anjsports.com em uma janela e em um celular, animada: o carrossel passa do magenta da Butterfly ao ciano da XIOM e o fundo muda de cor com ele",
    },
    brands: {
      title: "Cinco marcas em uma só loja",
      body: "O estoque aparece desde o catálogo: em verde se há, em laranja se restam os últimos.",
      card: "Cartão do catálogo de anjsports.com:",
      types: {
        rubber: "Borracha",
        blade: "Madeira",
        racket: "Raquete montada",
      },
      stock: [
        "18 unidades disponíveis",
        "última unidade",
        "últimas 2 unidades",
        "7 unidades disponíveis",
        "7 unidades disponíveis",
      ],
    },
    athletes: {
      title: "Os jogadores, na página inicial",
      body: "A ANJ patrocina jogadores que competem, e a loja os leva na sua página inicial.",
      alt: "A seção de atletas de anjsports.com, animada: o carrossel de jogadores patrocinados avança com as setas",
    },
    cta: {
      titulo: "O seu produto tem mais de uma versão?",
      texto:
        "Fazemos a loja sob medida para como você vende, com o estoque de cada versão ao vivo.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "anjsports.com está no ar. O catálogo, o estoque e os pedidos são geridos no Vendiq, e o cliente paga sem sair da loja.",
      cifras: [
        { valor: "200+", texto: "produtos no catálogo" },
        { valor: "5", texto: "marcas de tênis de mesa" },
        { valor: "4", texto: "passos para pagar, sem sair de anjsports.com" },
      ],
    },
    nextTagline: "Uma marca inteira e o site onde ela vive",
  },
};

export default function AnjsportsContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        // The black of anjsports.com: the store is black and leaves the colour to each brand
        fondo="#08080B"
        titulo={c.titulo}
        logo={{
          src: `${IMG}/anj-logo-blanco.png`,
          width: 1500,
          height: 360,
          alt: "ANJ Sports",
        }}
        heroe={{
          src: `${IMG}/anj-heroe-mesa.jpg`,
          srcMovil: `${IMG}/anj-heroe-mesa-movil.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <TableRally c={c.rally} img={`${IMG}/case`} />
          <Band>
            <Heading {...c.colour} className="max-w-2xl" />
            <Aparece className="relative mt-12 aspect-4/5 overflow-hidden rounded-card md:mt-16 md:aspect-video">
              <VideoBucle
                src={`${IMG}/anj-web.mp4`}
                poster={`${IMG}/anj-web.jpg`}
                alt={c.colour.alt}
                media="(min-width: 768px)"
                className="max-md:hidden"
              />
              <VideoBucle
                src={`${IMG}/anj-web-movil.mp4`}
                poster={`${IMG}/anj-web-movil.jpg`}
                alt={c.colour.alt}
                media="(max-width: 767px)"
                className="md:hidden"
              />
            </Aparece>
          </Band>
          <Band tone="light" className="overflow-clip bg-white">
            <Heading
              tone="light"
              title={c.brands.title}
              body={c.brands.body}
              className="mb-12 max-w-2xl md:mb-16"
            />
            <CaseStrip
              tone="light"
              label={c.brands.title}
              items={BRANDS.map((b, i) => ({
                src: `${IMG}/case/brand-${b.key}.webp`,
                alt: `${c.brands.card} ${b.name} ${b.product}, ${c.brands.stock[i]}`,
                title: b.name,
                body: c.brands.types[b.type],
              }))}
            />
          </Band>
          <Band>
            <Heading {...c.athletes} className="max-w-2xl" />
            <Aparece className="relative mt-12 aspect-square overflow-hidden md:aspect-[1440/734] rounded-card md:mt-16">
              <VideoBucle
                src={`${IMG}/anj-deportistas.mp4`}
                poster={`${IMG}/anj-deportistas.jpg`}
                alt={c.athletes.alt}
              />
            </Aparece>
          </Band>
        </div>
      </CaseProducto>
      <CaseMasProyectos
        // The neon cyan of XIOM: exact on the dark ground, taken to the shade on white (5.24:1)
        accent={{ base: "#0B7A6A", dark: "#2BE8C8", deep: "#04211D" }}
        next={{
          name: "MainTech",
          tagline: c.nextTagline,
          href: "/casos-de-exito/maintech",
          image: "/images/proyects/maintech/mt-portada-panel-v2.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="anjsports" />
        <CaseContactCTA />
      </div>
    </>
  );
}
