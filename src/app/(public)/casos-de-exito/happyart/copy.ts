import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { BrandRowsCopy } from "./BrandRows";

type Block = { title: string; body: string };
export type DoorId = "wood" | "print" | "marie" | "floremi" | "zona" | "food";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  rows: BrandRowsCopy;
  doors: Block & { items: Record<DoorId, Block & { alt: string }> };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Seis marcas de regalos en una sola\u00a0tienda",
    heroeAlt:
      "Una caja de regalo de madera con la placa de Happy Art: un vaso térmico, un bolígrafo, galletas, chocolates y una rosa",
    meta: {
      tipologia: ["Tipología", ["Tienda virtual", "Marca"]],
      industria: ["Industria", "Regalos personalizados"],
      anio: ["Año", "2022"],
      servicios: [
        "Servicios",
        ["Identidad de marca", "Diseño web", "Desarrollo web"],
      ],
      entregables: [
        "Entregables",
        ["Logo y manual", "Papelería", "Tienda con carrito"],
      ],
      vivo: ["En vivo", "happyart.com.pe", "https://happyart.com.pe"],
    },
    challenge: {
      title: "El reto",
      body: "Happy Art nació en Arequipa en 2022 con regalos personalizados. Hoy también vende madera, joyas, flores e impresión 3D, y cada línea tiene su propia marca. Había que darle a cada una su espacio sin obligar a nadie a comprar en seis webs\u00a0distintas.",
    },
    rows: {
      title: "Cada marca, su\u00a0color",
      body: "Productos de cuatro de ellas, tal como están en la\u00a0tienda.",
      shelves: {
        wood: {
          name: "Happy Wood",
          body: "Muebles, cuadros y cajas de madera.",
          alt: "Productos de Happy Wood: cajas talladas, una lámpara, números de mesa y un letrero",
        },
        marie: {
          name: "Marie",
          body: "Joyas y llaveros grabados.",
          alt: "Productos de Marie: collares, pulseras y llaveros grabados",
        },
        print: {
          name: "Happy 3D",
          body: "Piezas impresas en 3D.",
          alt: "Productos de Happy 3D: llaveros, un soporte para autos, dinosaurios para colorear y un tres en raya",
        },
        floremi: {
          name: "Floremi",
          body: "Ramos y cajas con flores eternas.",
          alt: "Productos de Floremi: ramos de girasoles y cajas de rosas",
        },
      },
    },
    doors: {
      title: "Seis entradas a la misma\u00a0tienda",
      body: "Las seis páginas comparten estructura. Cambian el color, el logo y lo que se\u00a0vende.",
      items: {
        wood: {
          title: "Happy Wood",
          body: "Muebles y proyectos en madera.",
          alt: "La página de Happy Wood en el celular, en marrón madera",
        },
        print: {
          title: "Happy 3D",
          body: "Regalos impresos en 3D.",
          alt: "La página de Happy 3D en el celular, en naranja",
        },
        marie: {
          title: "Marie",
          body: "Joyería personalizada.",
          alt: "La página de Marie en el celular, en dorado",
        },
        floremi: {
          title: "Floremi",
          body: "Arreglos florales.",
          alt: "La página de Floremi en el celular, en verde",
        },
        zona: {
          title: "Zona Cero",
          body: "Coleccionables para regalar o exhibir.",
          alt: "La página de Zona Cero en el celular, en negro",
        },
        food: {
          title: "Saboreando",
          body: "Catering y desayunos: se pide una propuesta por WhatsApp.",
          alt: "La página de Saboreando en el celular, en rojo teja",
        },
      },
    },
    cta: {
      titulo: "¿Tienes varias marcas y una sola\u00a0operación?",
      texto: "Las juntamos en una tienda, cada una con su\u00a0página.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto: "happyart.com.pe está en línea y envía a todo el\u00a0Perú.",
      cifras: [
        { valor: "305", texto: "regalos en el catálogo" },
        { valor: "6", texto: "marcas con su propia página" },
        { valor: "1", texto: "carrito para todo lo que se compra en la web" },
      ],
    },
    nextTagline: "Un taller y sus repuestos, a un clic",
  },
  en: {
    titulo: "Six gift brands in a single\u00a0store",
    heroeAlt:
      "A wooden gift box with the Happy Art plate: a thermal cup, a pen, cookies, chocolates and a rose",
    meta: {
      tipologia: ["Type", ["Online store", "Brand"]],
      industria: ["Industry", "Personalised gifts"],
      anio: ["Year", "2022"],
      servicios: [
        "Services",
        ["Brand identity", "Web design", "Web development"],
      ],
      entregables: [
        "Deliverables",
        ["Logo and manual", "Stationery", "Store with cart"],
      ],
      vivo: ["Live", "happyart.com.pe", "https://happyart.com.pe"],
    },
    challenge: {
      title: "The challenge",
      body: "Happy Art started in Arequipa, Peru, in 2022 with personalised gifts. Today it also sells woodwork, jewellery, flowers and 3D prints, and each line has its own brand. Each one needed its own space without making anyone shop on six different\u00a0sites.",
    },
    rows: {
      title: "Each brand, its\u00a0colour",
      body: "Products from four of them, just as they are in the\u00a0store.",
      shelves: {
        wood: {
          name: "Happy Wood",
          body: "Wooden furniture, frames and boxes.",
          alt: "Happy Wood products: carved boxes, a lamp, table numbers and a sign",
        },
        marie: {
          name: "Marie",
          body: "Engraved jewellery and key rings.",
          alt: "Marie products: engraved necklaces, bracelets and key rings",
        },
        print: {
          name: "Happy 3D",
          body: "3D printed pieces.",
          alt: "Happy 3D products: key rings, a stand for model cars, dinosaurs to colour and a noughts and crosses game",
        },
        floremi: {
          name: "Floremi",
          body: "Bouquets and boxes of everlasting flowers.",
          alt: "Floremi products: sunflower bouquets and boxes of roses",
        },
      },
    },
    doors: {
      title: "Six ways into the same\u00a0store",
      body: "The six pages share one structure. The colour, the logo and what is sold\u00a0change.",
      items: {
        wood: {
          title: "Happy Wood",
          body: "Furniture and projects in wood.",
          alt: "The Happy Wood page on a phone, in wood brown",
        },
        print: {
          title: "Happy 3D",
          body: "3D printed gifts.",
          alt: "The Happy 3D page on a phone, in orange",
        },
        marie: {
          title: "Marie",
          body: "Personalised jewellery.",
          alt: "The Marie page on a phone, in gold",
        },
        floremi: {
          title: "Floremi",
          body: "Flower arrangements.",
          alt: "The Floremi page on a phone, in green",
        },
        zona: {
          title: "Zona Cero",
          body: "Collectibles to give or to display.",
          alt: "The Zona Cero page on a phone, in black",
        },
        food: {
          title: "Saboreando",
          body: "Catering and breakfasts: you ask for a proposal on WhatsApp.",
          alt: "The Saboreando page on a phone, in brick red",
        },
      },
    },
    cta: {
      titulo: "Several brands and a single\u00a0operation?",
      texto:
        "We bring them together in one store, each with its own\u00a0page.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto: "happyart.com.pe is live and ships all over\u00a0Peru.",
      cifras: [
        { valor: "305", texto: "gifts in the catalogue" },
        { valor: "6", texto: "brands with their own page" },
        { valor: "1", texto: "cart for everything bought on the site" },
      ],
    },
    nextTagline: "A car workshop and its spare parts, one click away",
  },
  pt: {
    titulo: "Seis marcas de presentes em uma só\u00a0loja",
    heroeAlt:
      "Uma caixa de presente de madeira com a placa da Happy Art: um copo térmico, uma caneta, biscoitos, chocolates e uma rosa",
    meta: {
      tipologia: ["Tipologia", ["Loja virtual", "Marca"]],
      industria: ["Setor", "Presentes personalizados"],
      anio: ["Ano", "2022"],
      servicios: [
        "Serviços",
        ["Identidade de marca", "Design web", "Desenvolvimento web"],
      ],
      entregables: [
        "Entregáveis",
        ["Logo e manual", "Papelaria", "Loja com carrinho"],
      ],
      vivo: ["No ar", "happyart.com.pe", "https://happyart.com.pe"],
    },
    challenge: {
      title: "O desafio",
      body: "A Happy Art nasceu em Arequipa, no Peru, em 2022, com presentes personalizados. Hoje também vende madeira, joias, flores e impressão 3D, e cada linha tem a sua própria marca. Era preciso dar a cada uma o seu espaço sem obrigar ninguém a comprar em seis sites\u00a0diferentes.",
    },
    rows: {
      title: "Cada marca, a sua\u00a0cor",
      body: "Produtos de quatro delas, tal como estão na\u00a0loja.",
      shelves: {
        wood: {
          name: "Happy Wood",
          body: "Móveis, quadros e caixas de madeira.",
          alt: "Produtos da Happy Wood: caixas entalhadas, uma luminária, números de mesa e um letreiro",
        },
        marie: {
          name: "Marie",
          body: "Joias e chaveiros gravados.",
          alt: "Produtos da Marie: colares, pulseiras e chaveiros gravados",
        },
        print: {
          name: "Happy 3D",
          body: "Peças impressas em 3D.",
          alt: "Produtos da Happy 3D: chaveiros, um suporte para carrinhos, dinossauros para colorir e um jogo da velha",
        },
        floremi: {
          name: "Floremi",
          body: "Buquês e caixas com flores eternas.",
          alt: "Produtos da Floremi: buquês de girassóis e caixas de rosas",
        },
      },
    },
    doors: {
      title: "Seis entradas para a mesma\u00a0loja",
      body: "As seis páginas compartilham a estrutura. Mudam a cor, o logo e o que se\u00a0vende.",
      items: {
        wood: {
          title: "Happy Wood",
          body: "Móveis e projetos em madeira.",
          alt: "A página da Happy Wood no celular, em marrom madeira",
        },
        print: {
          title: "Happy 3D",
          body: "Presentes impressos em 3D.",
          alt: "A página da Happy 3D no celular, em laranja",
        },
        marie: {
          title: "Marie",
          body: "Joalheria personalizada.",
          alt: "A página da Marie no celular, em dourado",
        },
        floremi: {
          title: "Floremi",
          body: "Arranjos florais.",
          alt: "A página da Floremi no celular, em verde",
        },
        zona: {
          title: "Zona Cero",
          body: "Colecionáveis para presentear ou expor.",
          alt: "A página da Zona Cero no celular, em preto",
        },
        food: {
          title: "Saboreando",
          body: "Catering e cafés da manhã: pede-se uma proposta pelo WhatsApp.",
          alt: "A página da Saboreando no celular, em vermelho tijolo",
        },
      },
    },
    cta: {
      titulo: "Tem várias marcas e uma só\u00a0operação?",
      texto: "Nós as reunimos em uma loja, cada uma com a sua\u00a0página.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto: "happyart.com.pe está no ar e envia para todo o\u00a0Peru.",
      cifras: [
        { valor: "305", texto: "presentes no catálogo" },
        { valor: "6", texto: "marcas com a sua própria página" },
        { valor: "1", texto: "carrinho para tudo o que se compra no site" },
      ],
    },
    nextTagline: "Uma oficina e suas peças, a um clique",
  },
};
