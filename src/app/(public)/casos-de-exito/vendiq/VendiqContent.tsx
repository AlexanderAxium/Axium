"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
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
  VideoBucle,
  VideoConSonido,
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
import { useTranslation } from "~/hooks/useTranslation";
import { OnePair, type PairStep } from "./OnePair";

/**
 * Vendiq, third version of the page (2026-12-25). It follows one size of one shoe while it sells online and in
 * the store out of the same stock. Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Where every picture comes from:
 *  - Interface: real captures of Vendiq running locally with «Pulso», an invented store with invented customers
 *    and figures (the sample store of vendiq.pe). The sales, the receipt and the stock history add up between
 *    them. Never a tenant of the real product.
 *  - The counter: a stock photo (Unsplash) with the real till on its tablet. Nobody in it was retouched.
 *  - Client stores: captured live on 2026-12-24, untouched.
 *  - What depends on the plan is said with its plan; payment methods, carriers and prices are not promised here.
 * Sources, crops and scripts: .claude/skills/portafolio-axium/CASO-VENDIQ.md.
 */

const IMG = "/images/proyects/vendiq";

/** The «night» of vendiq.pe. */
const NIGHT = "#0B0D12";
const BLUE = "#1F5BFF";
const BLUE_ON_NIGHT = `color-mix(in srgb, ${BLUE} 50%, white)`;
/** Brand colours of Vendiq, with the names of its palette. */
const CLIENT_COLORS = {
  "--client-night": NIGHT,
  "--client-paper": "#F4F6F9",
  "--client-ice": "#E7EEFC",
  "--client-blue": BLUE,
  /** The background of its panel: a capture on this colour shows no edge. */
  "--client-panel": "color-mix(in srgb, var(--client-ice) 20%, white)",
} as CSSProperties;

type Text = { title: string; body: string; alt: string };
type StepKey = "web" | "store" | "receipt" | "shipping";
type TileKey = "sales" | "channels" | "till" | "stock";

type Copy = {
  titulo: string;
  meta: CaseProductoProps["meta"];
  heroeAlt: string;
  challenge: { title: string; body: string };
  pair: {
    title: string;
    body: string;
    start: string;
    steps: Record<StepKey, Text & { state: string }>;
  };
  ledger: Text;
  panel: { title: string; body: string; tiles: Record<TileKey, Text> };
  stores: {
    title: string;
    body: string;
    label: string;
    /** «Open aurore.com.pe», the name of each link. */
    open: string;
    /** In the order of STORES. */
    items: { trade: string; alt: string }[];
  };
  ai: Text;
  brand: {
    title: string;
    body: string;
    play: string;
    alts: Record<"mark" | "type" | "video" | "palette", string>;
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

/** Wide fronts and narrow ones, like the shops of a street: the narrow ones are seen on a phone. */
const STORES = [
  { name: "Aurore", domain: "aurore.com.pe", file: "aurore", wide: true },
  { name: "Dakota Fit", domain: "dakota.fit", file: "dakota", wide: false },
  {
    name: "Daesur Motors",
    domain: "daesurmotors.com",
    file: "daesur",
    wide: true,
  },
  {
    name: "3B Profactory",
    domain: "3bprofactory.com",
    file: "3b",
    wide: false,
  },
  { name: "ANJ Sports", domain: "anjsports.com", file: "anj", wide: true },
  {
    name: "Capibarelo",
    domain: "capibarelo.vendiq.pe",
    file: "capibarelo",
    wide: false,
  },
];

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo:
      "Una plataforma para vender en la web y en el local, con un solo catálogo",
    meta: {
      tipologia: ["Tipología", ["Web app", "Tienda online", "Punto de venta"]],
      industria: ["Industria", "Comercio · SaaS propio"],
      anio: ["Año", "2026"],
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
          "vendiq.pe",
          "Panel del comercio",
          "Tiendas de los clientes",
          "Punto de venta",
          "Facturación SUNAT",
          "Editor visual con IA",
        ],
      ],
      vivo: ["En vivo", "vendiq.pe", "https://vendiq.pe"],
    },
    heroeAlt:
      "La tienda online de Pulso, con las zapatillas Pulso Run en la portada, y delante la caja del local con una venta lista para cobrar, sobre un cielo de amanecer",
    challenge: {
      title: "El reto",
      body: "Un comercio pequeño vende con herramientas sueltas: una web, una caja, una hoja de cálculo para el stock, otro programa para las boletas y el chat para los pedidos. Cada venta se anota varias veces y el stock nunca coincide.",
    },
    pair: {
      title: "Dos ventas, un solo stock",
      body: "Quedan 18 pares de la talla 42. Uno se vende en la web y otro en el local con veinte minutos de diferencia, y nadie anota nada. Las pantallas son reales, de Pulso, una tienda de ejemplo.",
      start: "pares de la talla 42",
      steps: {
        web: {
          title: "Uno se vende en la web",
          body: "Lucía elige la talla 42 desde el celular y compra.",
          state: "Vendido en la web, 4:18 p. m.",
          alt: "La ficha de las zapatillas Pulso Run en el celular, a S/ 349, con la talla 42 elegida y los botones Comprar y Agregar al carrito",
        },
        store: {
          title: "Otro se vende en el local",
          body: "La vendedora busca el modelo y cobra en la tablet. El par sale del mismo stock que usa la web.",
          state: "Vendido en la caja, 4:39 p. m.",
          alt: "En el mostrador de una tienda de ropa, una mano toca Cobrar en la caja de Vendiq, abierta en una tablet, frente a una clienta que sonríe",
        },
        receipt: {
          title: "La boleta queda unida al pedido",
          body: "Del pedido #1482 se pasa a su boleta, aceptada por SUNAT, y a su cobro.",
          state: "Boleta B001-231 aceptada",
          alt: "Documentos relacionados del pedido #1482: la boleta B001-231, aceptada por SUNAT, y el cobro de S/ 359",
        },
        shipping: {
          title: "El envío se cobra según el distrito",
          body: "Miraflores entra en Lima Moderna: S/ 10 y de uno a dos días. Las zonas y las tarifas las arma cada comercio.",
          state: "Envío a Miraflores, S/ 10",
          alt: "Dos zonas de envío: Lima Moderna, con cinco distritos a S/ 10, y Lima Sur, con tres distritos a S/ 12",
        },
      },
    },
    ledger: {
      title: "Y todo queda escrito",
      body: "Cada par que entra o sale deja su línea: qué pasó, quién lo hizo y cuántos quedan.",
      alt: "Historial de stock de las Pulso Run talla 42: entran 20 pares y salen cuatro ventas, hasta un saldo de 16",
    },
    panel: {
      title: "La web y el local, en un mismo panel",
      body: "El catálogo y los pedidos vienen en todos los planes. La caja, las boletas de SUNAT y los envíos por distrito, desde Business; varios almacenes, en Business Pro.",
      tiles: {
        sales: {
          title: "Cuánto se vendió, sin sumar a mano",
          body: "Ventas del mes, pedidos, ticket promedio y margen.",
          alt: "Ventas de los últimos 30 días: S/ 29,234.46 en 147 pedidos, con las ventas netas de cada día en barras",
        },
        channels: {
          title: "De dónde vino cada venta",
          body: "Cuánto entró por la web, cuánto por la caja y qué se vende más.",
          alt: "Ventas por canal: 84 pedidos de la tienda online y 63 del punto de venta. Lo más vendido: las zapatillas Pulso Run, con 65 unidades",
        },
        till: {
          title: "La caja cabe en un celular",
          body: "Se busca por nombre o con el lector, y cada talla dice cuántas quedan.",
          alt: "El punto de venta en el celular: al buscar Pulso Run salen las tallas 40 a 43 con su stock y su precio",
        },
        stock: {
          title: "Cada talla, en cada local",
          body: "Dos locales y un almacén en la misma tabla; en naranja, lo que está por acabarse.",
          alt: "Stock de cada producto y talla de Pulso en el local de Miraflores, el almacén central y el local de San Isidro",
        },
      },
    },
    stores: {
      title: "Tiendas que ya venden con Vendiq",
      body: "Seis comercios, de una perfumería a un taller mecánico. Cada uno tiene su marca, su catálogo y su forma de vender.",
      label: "Tiendas de clientes hechas con Vendiq",
      open: "Abrir",
      items: [
        {
          trade: "Perfumería de nicho",
          alt: "La portada de Aurore, una perfumería de casas de autor",
        },
        {
          trade: "Snacks saludables",
          alt: "La portada de Dakota Fit en el celular",
        },
        {
          trade: "Taller y aceites de motor",
          alt: "La portada de Daesur Motors, con sus aceites y su taller",
        },
        {
          trade: "Equipos de protección",
          alt: "La portada de 3B Profactory en el celular",
        },
        {
          trade: "Tenis de mesa",
          alt: "La portada de ANJ Sports, con su equipo de tenis de mesa",
        },
        {
          trade: "Perfumes",
          alt: "La portada de Capibarelo en el celular",
        },
      ],
    },
    ai: {
      title: "La primera versión de la tienda, escrita con IA",
      body: "El comercio cuenta qué vende y el editor propone una sección, o la página entera, con sus productos y sus colores. Viene desde el plan Business y usa la clave de Gemini del propio comercio.",
      alt: "El editor de Vendiq, animado: alguien escribe «Vendo zapatillas y ropa de running…» y el asistente arma la vista previa de la tienda paso a paso",
    },
    brand: {
      title: "Una marca clara, con pausas de noche",
      body: "La V son dos cintas azules que se cruzan. La acompañan un solo azul, Literata en los titulares, Satoshi en el texto y Geist Mono en los datos.",
      play: "Ver el video (45 s)",
      alts: {
        mark: "La V de Vendiq, dos cintas azules, sobre un cielo de amanecer",
        type: "Tipografía de Vendiq: Literata en los titulares, Satoshi en el texto y Geist Mono en los datos",
        video:
          "Video de 45 segundos de Vendiq: la venta web y la de caja descuentan el mismo stock, la boleta sale sola y el envío se cobra por distrito",
        palette:
          "La paleta de Vendiq en una pared de cajas de zapatillas: noche, papel, acento, hielo, lienzo y tinta",
      },
    },
    cta: {
      titulo: "¿Tienes un producto en mente?",
      texto:
        "Lo diseñamos y lo construimos contigo, de la primera pantalla a producción, como hicimos con Vendiq.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Vendiq está en producción en vendiq.pe, con tres planes de precio fijo al mes y sin comisión por venta.",
      cifras: [
        {
          valor: "0%",
          texto: "de comisión de Vendiq por venta, en todos los planes",
        },
        {
          valor: "9",
          texto: "tiendas de clientes en producción, cada una con su marca",
        },
        {
          valor: "1",
          texto:
            "catálogo para la tienda online, la caja, el stock y las boletas",
        },
      ],
    },
    nextTagline:
      "Una sola plataforma para todo lo que pasa en un centro deportivo",
  },
  en: {
    titulo: "A platform to sell online and in store, from a single catalog",
    meta: {
      tipologia: ["Typology", ["Web app", "Online store", "Point of sale"]],
      industria: ["Industry", "Retail · In-house SaaS"],
      anio: ["Year", "2026"],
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
          "vendiq.pe",
          "Merchant dashboard",
          "Client stores",
          "Point of sale",
          "SUNAT invoicing",
          "AI visual editor",
        ],
      ],
      vivo: ["Live", "vendiq.pe", "https://vendiq.pe"],
    },
    heroeAlt:
      "Pulso's online store, with the Pulso Run shoes on its homepage, and in front of it the till of the shop with a sale ready to charge, over a sky at dawn",
    challenge: {
      title: "Challenge",
      body: "A small merchant sells with scattered tools: a website, a till, a spreadsheet for stock, another program for receipts and chat for orders. Every sale is entered several times and the stock never matches.",
    },
    pair: {
      title: "Two sales, one stock",
      body: "There are 18 pairs left in size 42. One sells online and another in the shop twenty minutes later, and nobody writes anything down. The screens are real, from Pulso, a sample store (in Spanish).",
      start: "pairs in size 42",
      steps: {
        web: {
          title: "One sells online",
          body: "Lucía picks size 42 on her phone and buys.",
          state: "Sold online, 4:18 pm",
          alt: "The Pulso Run product page on a phone, at S/ 349, with size 42 chosen and the Buy and Add to cart buttons",
        },
        store: {
          title: "Another sells in the shop",
          body: "The shop assistant looks up the shoe and charges on the tablet. The pair comes out of the same stock the website uses.",
          state: "Sold at the till, 4:39 pm",
          alt: "At the counter of a clothing shop, a hand taps Charge on the Vendiq till, open on a tablet, in front of a smiling customer",
        },
        receipt: {
          title: "The receipt stays with the order",
          body: "Order #1482 leads to its receipt, accepted by SUNAT, the Peruvian tax office, and to its payment.",
          state: "Receipt B001-231 accepted",
          alt: "Documents of order #1482: receipt B001-231, accepted by SUNAT, and the payment of S/ 359",
        },
        shipping: {
          title: "Shipping is charged by district",
          body: "Miraflores belongs to the Lima Moderna zone: S/ 10, one to two days. Each merchant sets its own zones and rates.",
          state: "Shipping to Miraflores, S/ 10",
          alt: "Two shipping zones: Lima Moderna, with five districts at S/ 10, and Lima Sur, with three districts at S/ 12",
        },
      },
    },
    ledger: {
      title: "And everything is on record",
      body: "Every pair that comes in or goes out leaves a line: what happened, who did it and how many are left.",
      alt: "Stock history of the Pulso Run in size 42: 20 pairs come in and four sales go out, down to a balance of 16",
    },
    panel: {
      title: "The website and the shop, on one dashboard",
      body: "The catalog and the orders come with every plan. The till, SUNAT receipts and shipping by district start at Business; several warehouses, at Business Pro.",
      tiles: {
        sales: {
          title: "What was sold, with no adding up",
          body: "Sales of the month, orders, average ticket and margin.",
          alt: "Sales of the last 30 days: S/ 29,234.46 in 147 orders, with the net sales of each day as bars",
        },
        channels: {
          title: "Where each sale came from",
          body: "How much came in online, how much at the till and what sells best.",
          alt: "Sales by channel: 84 orders from the online store and 63 from the point of sale. Best seller: the Pulso Run shoes, with 65 units",
        },
        till: {
          title: "The till fits in a phone",
          body: "Search by name or scan the code, and each size says how many are left.",
          alt: "The point of sale on a phone: a search for Pulso Run lists sizes 40 to 43 with their stock and price",
        },
        stock: {
          title: "Every size, in every location",
          body: "Two shops and a warehouse in the same table; in orange, what is about to run out.",
          alt: "Stock of every product and size of Pulso in the Miraflores shop, the central warehouse and the San Isidro shop",
        },
      },
    },
    stores: {
      title: "Stores already selling with Vendiq",
      body: "Six merchants, from a perfumery to a car workshop. Each has its own brand, its own catalog and its own way of selling.",
      label: "Client stores built with Vendiq",
      open: "Open",
      items: [
        {
          trade: "Niche perfumery",
          alt: "The homepage of Aurore, a perfumery of independent houses",
        },
        {
          trade: "Healthy snacks",
          alt: "The homepage of Dakota Fit on a phone",
        },
        {
          trade: "Workshop and motor oil",
          alt: "The homepage of Daesur Motors, with its oils and its workshop",
        },
        {
          trade: "Safety equipment",
          alt: "The homepage of 3B Profactory on a phone",
        },
        {
          trade: "Table tennis",
          alt: "The homepage of ANJ Sports, with its table tennis gear",
        },
        {
          trade: "Perfume",
          alt: "The homepage of Capibarelo on a phone",
        },
      ],
    },
    ai: {
      title: "The first version of the store, written with AI",
      body: "The merchant says what they sell and the editor proposes a section, or the whole page, with their products and colours. It starts at the Business plan and uses the merchant's own Gemini key.",
      alt: "The Vendiq editor, animated: someone types “I sell running shoes and apparel…” and the assistant builds the preview of the store step by step",
    },
    brand: {
      title: "A light brand, with pauses of night",
      body: "The V is two blue ribbons that cross. With it go a single blue, Literata for headlines, Satoshi for text and Geist Mono for data.",
      play: "Watch the video (45 s)",
      alts: {
        mark: "The Vendiq V, two blue ribbons, over a sky at dawn",
        type: "Vendiq typography: Literata for headlines, Satoshi for text and Geist Mono for data",
        video:
          "45-second Vendiq video: the online sale and the counter sale draw on the same stock, the receipt is issued on its own and shipping is charged by district",
        palette:
          "The Vendiq palette as a wall of shoe boxes: night, paper, accent, ice, canvas and ink",
      },
    },
    cta: {
      titulo: "Have a product in mind?",
      texto:
        "We design and build it with you, from the first screen to production, just like we did with Vendiq.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Vendiq is in production at vendiq.pe, with three fixed monthly plans and no commission per sale.",
      cifras: [
        {
          valor: "0%",
          texto: "Vendiq commission per sale, on every plan",
        },
        {
          valor: "9",
          texto: "client stores in production, each under its own brand",
        },
        {
          valor: "1",
          texto:
            "catalog for the online store, the till, the stock and the receipts",
        },
      ],
    },
    nextTagline: "One platform for everything that happens at a sports center",
  },
  pt: {
    titulo: "Uma plataforma para vender na web e na loja, com um só catálogo",
    meta: {
      tipologia: ["Tipologia", ["Web app", "Loja online", "Ponto de venda"]],
      industria: ["Setor", "Comércio · SaaS próprio"],
      anio: ["Ano", "2026"],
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
          "vendiq.pe",
          "Painel do comerciante",
          "Lojas dos clientes",
          "Ponto de venda",
          "Faturamento SUNAT",
          "Editor visual com IA",
        ],
      ],
      vivo: ["Ao vivo", "vendiq.pe", "https://vendiq.pe"],
    },
    heroeAlt:
      "A loja online da Pulso, com os tênis Pulso Run na capa, e na frente o caixa da loja com uma venda pronta para cobrar, sobre um céu de amanhecer",
    challenge: {
      title: "O desafio",
      body: "Um pequeno comércio vende com ferramentas soltas: um site, um caixa, uma planilha para o estoque, outro programa para as notas e o chat para os pedidos. Cada venda é anotada várias vezes e o estoque nunca bate.",
    },
    pair: {
      title: "Duas vendas, um só estoque",
      body: "Restam 18 pares do número 42. Um é vendido na web e outro na loja, com vinte minutos de diferença, e ninguém anota nada. As telas são reais, da Pulso, uma loja de exemplo (em espanhol).",
      start: "pares do número 42",
      steps: {
        web: {
          title: "Um é vendido na web",
          body: "Lucía escolhe o 42 pelo celular e compra.",
          state: "Vendido na web, 16h18",
          alt: "A página dos tênis Pulso Run no celular, a S/ 349, com o número 42 escolhido e os botões Comprar e Adicionar ao carrinho",
        },
        store: {
          title: "Outro é vendido na loja",
          body: "A vendedora busca o modelo e cobra no tablet. O par sai do mesmo estoque que a web usa.",
          state: "Vendido no caixa, 16h39",
          alt: "No balcão de uma loja de roupas, uma mão toca em Cobrar no caixa do Vendiq, aberto em um tablet, diante de uma cliente que sorri",
        },
        receipt: {
          title: "A nota fica ligada ao pedido",
          body: "Do pedido #1482 se chega à sua nota, aceita pela SUNAT, a receita do Peru, e ao seu pagamento.",
          state: "Nota B001-231 aceita",
          alt: "Documentos do pedido #1482: a nota B001-231, aceita pela SUNAT, e o pagamento de S/ 359",
        },
        shipping: {
          title: "A entrega é cobrada pelo distrito",
          body: "Miraflores fica na zona Lima Moderna: S/ 10 e de um a dois dias. Cada comerciante monta as suas zonas e tarifas.",
          state: "Entrega em Miraflores, S/ 10",
          alt: "Duas zonas de entrega: Lima Moderna, com cinco distritos a S/ 10, e Lima Sur, com três distritos a S/ 12",
        },
      },
    },
    ledger: {
      title: "E tudo fica registrado",
      body: "Cada par que entra ou sai deixa a sua linha: o que aconteceu, quem fez e quantos restam.",
      alt: "Histórico de estoque dos Pulso Run número 42: entram 20 pares e saem quatro vendas, até um saldo de 16",
    },
    panel: {
      title: "A web e a loja, em um mesmo painel",
      body: "O catálogo e os pedidos vêm em todos os planos. O caixa, as notas da SUNAT e a entrega por distrito, a partir do Business; vários armazéns, no Business Pro.",
      tiles: {
        sales: {
          title: "Quanto se vendeu, sem somar à mão",
          body: "Vendas do mês, pedidos, ticket médio e margem.",
          alt: "Vendas dos últimos 30 dias: S/ 29,234.46 em 147 pedidos, com as vendas líquidas de cada dia em barras",
        },
        channels: {
          title: "De onde veio cada venda",
          body: "Quanto entrou pela web, quanto pelo caixa e o que mais se vende.",
          alt: "Vendas por canal: 84 pedidos da loja online e 63 do ponto de venda. O mais vendido: os tênis Pulso Run, com 65 unidades",
        },
        till: {
          title: "O caixa cabe em um celular",
          body: "Busca-se pelo nome ou com o leitor, e cada número diz quantos restam.",
          alt: "O ponto de venda no celular: ao buscar Pulso Run aparecem os números 40 a 43 com o estoque e o preço",
        },
        stock: {
          title: "Cada número, em cada loja",
          body: "Duas lojas e um armazém na mesma tabela; em laranja, o que está para acabar.",
          alt: "Estoque de cada produto e número da Pulso na loja de Miraflores, no armazém central e na loja de San Isidro",
        },
      },
    },
    stores: {
      title: "Lojas que já vendem com o Vendiq",
      body: "Seis comércios, de uma perfumaria a uma oficina mecânica. Cada um tem a sua marca, o seu catálogo e o seu jeito de vender.",
      label: "Lojas de clientes feitas com o Vendiq",
      open: "Abrir",
      items: [
        {
          trade: "Perfumaria de nicho",
          alt: "A capa da Aurore, uma perfumaria de casas autorais",
        },
        {
          trade: "Snacks saudáveis",
          alt: "A capa da Dakota Fit no celular",
        },
        {
          trade: "Oficina e óleos de motor",
          alt: "A capa da Daesur Motors, com os seus óleos e a sua oficina",
        },
        {
          trade: "Equipamentos de proteção",
          alt: "A capa da 3B Profactory no celular",
        },
        {
          trade: "Tênis de mesa",
          alt: "A capa da ANJ Sports, com o seu equipamento de tênis de mesa",
        },
        {
          trade: "Perfumes",
          alt: "A capa da Capibarelo no celular",
        },
      ],
    },
    ai: {
      title: "A primeira versão da loja, escrita com IA",
      body: "O comerciante conta o que vende e o editor propõe uma seção, ou a página inteira, com os seus produtos e as suas cores. Vem a partir do plano Business e usa a chave do Gemini do próprio comerciante.",
      alt: "O editor do Vendiq, animado: alguém escreve «Vendo tênis e roupas de corrida…» e o assistente monta a prévia da loja passo a passo",
    },
    brand: {
      title: "Uma marca clara, com pausas de noite",
      body: "O V são duas fitas azuis que se cruzam. Com ele vão um só azul, Literata nos títulos, Satoshi no texto e Geist Mono nos dados.",
      play: "Ver o vídeo (45 s)",
      alts: {
        mark: "O V do Vendiq, duas fitas azuis, sobre um céu de amanhecer",
        type: "Tipografia do Vendiq: Literata nos títulos, Satoshi no texto e Geist Mono nos dados",
        video:
          "Vídeo de 45 segundos do Vendiq: a venda online e a do caixa baixam o mesmo estoque, a nota sai sozinha e a entrega é cobrada por distrito",
        palette:
          "A paleta do Vendiq em uma parede de caixas de tênis: noite, papel, acento, gelo, tela e tinta",
      },
    },
    cta: {
      titulo: "Tem um produto em mente?",
      texto:
        "Nós o desenhamos e o construímos com você, da primeira tela à produção, como fizemos com o Vendiq.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O Vendiq está em produção em vendiq.pe, com três planos de preço fixo por mês e sem comissão por venda.",
      cifras: [
        {
          valor: "0%",
          texto: "de comissão do Vendiq por venda, em todos os planos",
        },
        {
          valor: "9",
          texto: "lojas de clientes em produção, cada uma com a sua marca",
        },
        {
          valor: "1",
          texto: "catálogo para a loja online, o caixa, o estoque e as notas",
        },
      ],
    },
    nextTagline:
      "Uma só plataforma para tudo o que acontece em um centro esportivo",
  },
};

/** A capture of 390 px of width inside a phone. */
function Phone({
  src,
  alt,
  className,
}: { src: string; alt: string; className: string }) {
  return (
    <div
      className={`overflow-hidden rounded-4xl border-6 border-(--client-night) bg-white shadow-piece ${className}`}
    >
      <Image
        src={`${IMG}/${src}`}
        alt={alt}
        width={900}
        height={1948}
        quality={90}
        sizes="(min-width: 1024px) 20rem, 76vw"
        className="h-auto w-full"
      />
    </div>
  );
}

function pairSteps(s: Copy["pair"]["steps"]): PairStep[] {
  return [
    {
      id: "web",
      ...s.web,
      frame: "aspect-[3/5] bg-(--client-ice) sm:aspect-[4/5] lg:aspect-[3/5]",
      picture: (
        <Phone
          src="ui-product.webp"
          alt={s.web.alt}
          className="absolute top-1/2 left-1/2 w-[76%] -translate-1/2 sm:w-[54%] lg:w-[76%]"
        />
      ),
    },
    {
      id: "store",
      ...s.store,
      frame: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]",
      picture: (
        <Image
          src={`${IMG}/photo-counter.jpg`}
          alt={s.store.alt}
          fill
          quality={90}
          sizes="(min-width: 1024px) 56vw, 150vw"
          className="object-cover"
        />
      ),
    },
    {
      id: "receipt",
      ...s.receipt,
      frame:
        "grid aspect-square place-items-center bg-(--client-blue) sm:aspect-[4/3] lg:aspect-square",
      picture: (
        <Image
          src={`${IMG}/ui-documents.webp`}
          alt={s.receipt.alt}
          width={900}
          height={777}
          quality={90}
          sizes="(min-width: 1024px) 26vw, 82vw"
          className="h-auto w-[86%] rounded-2xl shadow-piece sm:w-[60%] lg:w-[84%]"
        />
      ),
    },
    {
      id: "shipping",
      ...s.shipping,
      frame: "aspect-[4/5] bg-(--client-ice) sm:aspect-[4/3] lg:aspect-[4/5]",
      picture: (
        <Image
          src={`${IMG}/ui-zones.webp`}
          alt={s.shipping.alt}
          width={1082}
          height={1580}
          quality={90}
          sizes="(min-width: 1024px) 26vw, 82vw"
          className="absolute top-[9%] left-1/2 h-auto w-[84%] -translate-x-1/2 rounded-2xl shadow-piece sm:w-[56%] lg:w-[82%]"
        />
      ),
    },
  ];
}

/** The capture for a computer and the one for a phone: a table of the first does not read on the second. */
function Capture({
  wide,
  narrow,
  alt,
  className = "",
}: {
  wide: { src: string; width: number; height: number };
  narrow: { src: string; width: number; height: number };
  alt: string;
  className?: string;
}) {
  return (
    <>
      <Image
        {...wide}
        src={`${IMG}/${wide.src}`}
        alt={alt}
        quality={90}
        sizes="(min-width: 1024px) 60vw, 90vw"
        className={`h-auto w-full max-md:hidden ${className}`}
      />
      <Image
        {...narrow}
        src={`${IMG}/${narrow.src}`}
        alt={alt}
        quality={90}
        sizes="90vw"
        className={`h-auto w-full md:hidden ${className}`}
      />
    </>
  );
}

/** What happened to the size 42, line by line, as the panel shows it. */
function Ledger({ c }: { c: Copy }) {
  return (
    <Aparece className="mt-20 rounded-card bg-(--client-panel) p-6 md:mt-28 md:p-10 lg:mt-0">
      <div className="grid gap-3 lg:grid-cols-12 lg:gap-6">
        <h3 className="text-step-title lg:col-span-5">{c.ledger.title}</h3>
        <p className="text-copy text-ink/75 lg:col-span-6 lg:col-start-7">
          {c.ledger.body}
        </p>
      </div>
      <div className="mt-8 md:mt-12">
        <Capture
          alt={c.ledger.alt}
          wide={{ src: "ui-ledger.webp", width: 2312, height: 760 }}
          narrow={{ src: "ui-ledger-phone.webp", width: 1122, height: 1406 }}
        />
      </div>
    </Aparece>
  );
}

function Panel({ c }: { c: Copy }) {
  const t = c.panel.tiles;
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.panel.title}
        body={c.panel.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6 xl:grid-cols-12">
        <Tile
          {...t.sales}
          soft="text-ink/75"
          className="bg-(--client-ice) md:col-span-2 xl:col-span-8"
        >
          <div className="mx-6 mt-auto mb-6 overflow-hidden rounded-xl bg-(--client-panel) md:mx-10 md:mb-10 md:p-4">
            <Capture
              alt={t.sales.alt}
              wide={{ src: "ui-sales.webp", width: 2288, height: 1072 }}
              narrow={{ src: "ui-sales-phone.webp", width: 1074, height: 873 }}
            />
          </div>
        </Tile>
        <Tile
          {...t.channels}
          soft="text-white"
          className="bg-(--client-blue) text-white xl:col-span-4"
        >
          <div className="mx-6 mt-auto space-y-3 md:mx-10">
            <Image
              src={`${IMG}/ui-channels.webp`}
              alt={t.channels.alt}
              width={1074}
              height={504}
              quality={90}
              sizes="(min-width: 1024px) 26vw, 84vw"
              className="h-auto w-full rounded-xl"
            />
            <div className="relative aspect-[1074/690] overflow-hidden rounded-t-xl">
              <Image
                src={`${IMG}/ui-bestsellers.webp`}
                alt=""
                fill
                quality={90}
                sizes="(min-width: 1024px) 26vw, 84vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </Tile>
        <Tile
          {...t.till}
          soft="text-white/75"
          className="bg-(--client-night) text-white xl:col-span-4"
        >
          <div className="relative mx-6 h-108 md:mx-10">
            <Phone
              src="ui-till.webp"
              alt={t.till.alt}
              className="mx-auto max-w-80 ring-1 ring-white/25"
            />
          </div>
        </Tile>
        <Tile
          {...t.stock}
          soft="text-ink/75"
          className="bg-(--client-paper) md:max-xl:order-last md:max-xl:col-span-2 xl:col-span-8"
        >
          {/* The list goes on under the edge of the card */}
          <div className="relative mx-6 mt-auto h-76 overflow-hidden rounded-t-xl md:mx-10 md:h-108">
            <Image
              src={`${IMG}/ui-inventory.webp`}
              alt={t.stock.alt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="object-cover object-top max-md:hidden"
            />
            <Image
              src={`${IMG}/ui-inventory-phone.webp`}
              alt={t.stock.alt}
              fill
              quality={90}
              sizes="90vw"
              className="object-cover object-top md:hidden"
            />
          </div>
        </Tile>
      </div>
    </Band>
  );
}

function Stores({ c }: { c: Copy }) {
  const phone = "(min-width: 1024px) 20rem, 82vw";
  return (
    <div data-nav-theme="dark" className="pt-20 pb-10 md:pt-28 pin:pt-0">
      <CaseScene
        label={c.stores.label}
        title={c.stores.title}
        body={c.stores.body}
      >
        {STORES.map(({ name, domain, file, wide }, i) => {
          const item = c.stores.items[i];
          return (
            <SceneStep
              key={file}
              title={name}
              body={`${item?.trade} · ${domain}`}
              ratio={wide ? 1.6 : 0.52}
            >
              <a
                href={`https://${domain}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.stores.open} ${domain}`}
                className="absolute inset-0 rounded-card focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--client-blue)"
              >
                {/* On a small screen a wide capture would be a thumbnail: there, the one of the phone */}
                {wide ? (
                  <SceneImage
                    src={`${IMG}/store-${file}.webp`}
                    alt={item?.alt ?? name}
                    sizes="64rem"
                    className="object-cover object-top max-lg:hidden"
                  />
                ) : null}
                <SceneImage
                  src={`${IMG}/store-${file}-phone.webp`}
                  alt={item?.alt ?? name}
                  sizes={phone}
                  className={`object-cover object-top ${wide ? "lg:hidden" : ""}`}
                />
              </a>
            </SceneStep>
          );
        })}
      </CaseScene>
    </div>
  );
}

function Assistant({ c }: { c: Copy }) {
  return (
    <Band>
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-5">
          <h2 className="titulo-seccion">{c.ai.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-white/75">{c.ai.body}</p>
        </Aparece>
      </div>
      <Aparece className="mt-12 md:mt-16">
        {/* On a phone, the side where the merchant writes; the preview runs off the edge */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-card sm:aspect-[2240/1500]">
          <VideoBucle
            src={`${IMG}/vq-asistente-v3.mp4`}
            poster={`${IMG}/vq-asistente-v3.jpg`}
            alt={c.ai.alt}
            className="object-[7%_50%]"
          />
        </div>
      </Aparece>
    </Band>
  );
}

function Cell({
  className,
  children,
}: { className: string; children: ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-card ${className}`}>
      {children}
    </div>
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
  const third = "(min-width: 768px) 30vw, 92vw";
  return (
    <Band tone="light" className="bg-white">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-5">
          <h2 className="titulo-seccion">{c.brand.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-ink/75">{c.brand.body}</p>
        </Aparece>
      </div>
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3 md:gap-6">
        <Aparece className="md:col-span-3">
          <Cell className="aspect-[4/3] md:aspect-[24/11]">
            {piece("brand-v.webp", alts.mark, "(min-width: 768px) 92vw, 170vw")}
          </Cell>
        </Aparece>
        <Aparece>
          <Cell className="aspect-square">
            {piece("bv-tipografia-v3.jpg", alts.type, third)}
          </Cell>
        </Aparece>
        <Aparece retraso={0.08}>
          <Cell className="aspect-square">
            <VideoConSonido
              src={`${IMG}/vq-video-45s.mp4`}
              poster={`${IMG}/vq-video-45s.jpg`}
              alt={alts.video}
              reproducir={c.brand.play}
              subtitulos={`${IMG}/vq-video-45s.vtt`}
            />
          </Cell>
        </Aparece>
        <Aparece retraso={0.16}>
          <Cell className="aspect-square">
            {piece("brand-boxes.webp", alts.palette, third)}
          </Cell>
        </Aparece>
      </div>
    </Band>
  );
}

export default function VendiqContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={NIGHT}
        titulo={c.titulo}
        logo={{
          src: "/images/highlights/logos/vendiq-v2.png",
          width: 694,
          height: 160,
          alt: "Vendiq",
        }}
        heroe={{
          src: `${IMG}/hero-windows.jpg`,
          srcMovil: `${IMG}/hero-windows-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <OnePair
            title={c.pair.title}
            body={c.pair.body}
            start={c.pair.start}
            shoe={`${IMG}/shoe.webp`}
            steps={pairSteps(c.pair.steps)}
          >
            <Ledger c={c} />
          </OnePair>
          <Panel c={c} />
          <Stores c={c} />
          <Assistant c={c} />
          <Brand c={c} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        // The accent, its version on dark, and night
        accent={{ base: BLUE, dark: BLUE_ON_NIGHT, deep: NIGHT }}
        next={{
          name: "Rematch",
          tagline: c.nextTagline,
          href: "/casos-de-exito/rematch",
          image: "/images/proyects/rematch/rematch-cover-court.jpg",
        }}
        // The anonymous case «E-commerce & Inventory SaaS» describes the same product
        hide={["store-saas"]}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="vendiq" />
        <CaseContactCTA />
      </div>
    </>
  );
}
