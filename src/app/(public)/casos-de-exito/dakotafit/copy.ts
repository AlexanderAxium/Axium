import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { FlavoursCopy } from "./Flavours";

type Block = { title: string; body: string };

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  flavours: FlavoursCopy;
  scene: Block & { alt: string };
  pack: Block & { boxAlt: string; cartAlt: string };
  order: Block & { steps: string[]; alt: string };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Seis sabores vistos por\u00a0dentro",
    heroeAlt:
      "La portada de dakota.fit en una laptop sobre un sofá: cuatro snickers apilados bajo un hilo de chocolate, junto a su caja",
    meta: {
      tipologia: ["Tipología", ["Tienda en línea"]],
      industria: ["Industria", "Snacks saludables"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo sobre Vendiq", "Imágenes de producto"],
      ],
      entregables: [
        "Entregables",
        ["dakota.fit", "Fichas por sabor", "Packs que arma el comprador"],
      ],
      vivo: ["En vivo", "dakota.fit", "https://dakota.fit"],
    },
    challenge: {
      title: "El reto",
      body: "Dakota Fit hace snickers veganos en Lima. Los vendía con una carta en PDF de once páginas y un chat, y cada pedido empezaba con las mismas preguntas. Además, un snack saludable carga con una sospecha: que sabe a cartón.",
    },
    flavours: {
      title: "Cada sabor se abre",
      body: "En la tienda, cada barra tiene su color, su corte real y el nombre de lo que lleva en cada capa.",
      cutAlt: "Corte real del snicker de",
      items: {
        "frutos-rojos": {
          name: "Frutos Rojos",
          layers: [
            "Mermelada de arándanos, frambuesa y fresa con chía",
            "Mantequilla de maní con maní en trozos",
            "Brownie de almendra, avena y cacao",
          ],
        },
        lucuma: {
          name: "Lúcuma",
          layers: [
            "Pulpa de lúcuma y manjar de dátiles",
            "Crema con leche de coco",
            "Brownie de almendra, avena y cacao",
          ],
        },
        cafe: {
          name: "Café",
          layers: [
            "Caramelo de dátiles con cashews en trozos",
            "Crema de cashews con café y vainilla",
            "Brownie de almendra, avena y cacao",
          ],
        },
        nutella: {
          name: "Nutella",
          layers: [
            "Crema de dátiles con cashews en trozos",
            "Crema de cashews, cacao y leche de coco",
            "Brownie de almendra, avena y cacao",
          ],
        },
        mani: {
          name: "Maní",
          layers: [
            "Baño de chocolate 55\u00a0% cacao",
            "Mantequilla de maní con manjar de dátiles",
            "Base de harina de almendra y avena",
          ],
        },
        almendra: {
          name: "Almendra",
          layers: [
            "Hojuelas de almendra sobre chocolate 55\u00a0% cacao",
            "Mantequilla de almendras con manjar de dátiles",
            "Base de harina de almendra y avena",
          ],
        },
      },
    },
    scene: {
      title: "Primero, el\u00a0antojo",
      body: "Cada escena se armó alrededor de la foto real de la barra. Todo lo demás está ahí para dar hambre.",
      alt: "Tres snickers clásicos apilados bajo un hilo de chocolate, junto a la caja vino de Dakota Fit, sobre fondo naranja",
    },
    pack: {
      title: "El pack se arma, no se\u00a0negocia",
      body: "El comprador llena una caja de 4 o de 8, sabor por sabor. El precio de pack se aplica solo en el carrito, sin cupones.",
      boxAlt:
        "La página del Pack Premium, con la caja de cuatro casillas y un contador por sabor",
      cartAlt:
        "El carrito en el celular, con cuatro sabores y S/ 5 menos por el precio de pack",
    },
    order: {
      title: "El chat empieza con el pedido\u00a0listo",
      body: "WhatsApp sigue siendo el lugar donde se cierra la venta, pero ya nadie dicta su dirección por mensajes.",
      steps: [
        "El comprador elige su distrito y deja su dirección.",
        "La tienda registra el pedido y abre WhatsApp con su número.",
        "La marca confirma el pago y un motorizado lo lleva.",
      ],
      alt: "El paso final del pedido en el celular, con el distrito y la dirección de una compradora de ejemplo",
    },
    cta: {
      titulo: "¿Tu producto convence cuando se ve por\u00a0dentro?",
      texto:
        "Hacemos tiendas que lo muestran antes de que alguien tenga que preguntar.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "dakota.fit está en línea, y las preguntas de siempre se contestan antes de abrir el chat.",
      cifras: [
        { valor: "6", texto: "sabores, cada uno con su corte y sus capas" },
        { valor: "2", texto: "tamaños de caja, de 4 o de 8, con tu mezcla" },
        { valor: "51", texto: "zonas de Lima y Callao con entrega en moto" },
      ],
    },
    nextTagline: "Una fundación bilingüe con la donación en primera línea",
  },
  en: {
    titulo: "Six flavours, seen from the\u00a0inside",
    heroeAlt:
      "The home page of dakota.fit on a laptop on a sofa: four stacked snack bars under a thread of chocolate, next to their box",
    meta: {
      tipologia: ["Typology", ["Online shop"]],
      industria: ["Industry", "Healthy snacks"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "Development on Vendiq", "Product images"],
      ],
      entregables: [
        "Deliverables",
        ["dakota.fit", "A page per flavour", "Packs the buyer builds"],
      ],
      vivo: ["Live", "dakota.fit", "https://dakota.fit"],
    },
    challenge: {
      title: "The challenge",
      body: "Dakota Fit makes vegan snack bars in Lima. It sold them with an eleven-page PDF menu and a chat, and every order started with the same questions. On top of that, a healthy snack carries a suspicion: that it tastes like cardboard.",
    },
    flavours: {
      title: "Every flavour opens up",
      body: "In the shop, each bar has its colour, its real cut and the name of what goes in every layer.",
      cutAlt: "Real cut of the bar:",
      items: {
        "frutos-rojos": {
          name: "Red Berries",
          layers: [
            "Blueberry, raspberry and strawberry jam with chia",
            "Peanut butter with peanut pieces",
            "Almond, oat and cocoa brownie",
          ],
        },
        lucuma: {
          name: "Lucuma",
          layers: [
            "Lucuma pulp and date caramel",
            "Coconut milk cream",
            "Almond, oat and cocoa brownie",
          ],
        },
        cafe: {
          name: "Coffee",
          layers: [
            "Date caramel with cashew pieces",
            "Cashew cream with coffee and vanilla",
            "Almond, oat and cocoa brownie",
          ],
        },
        nutella: {
          name: "Nutella",
          layers: [
            "Date cream with cashew pieces",
            "Cashew, cocoa and coconut milk cream",
            "Almond, oat and cocoa brownie",
          ],
        },
        mani: {
          name: "Peanut",
          layers: [
            "55\u00a0% cocoa chocolate coating",
            "Peanut butter with date caramel",
            "Almond flour and oat base",
          ],
        },
        almendra: {
          name: "Almond",
          layers: [
            "Almond flakes over 55\u00a0% cocoa chocolate",
            "Almond butter with date caramel",
            "Almond flour and oat base",
          ],
        },
      },
    },
    scene: {
      title: "First, the\u00a0craving",
      body: "Each scene was built around the real photo of the bar. Everything else is there to make you hungry.",
      alt: "Three stacked classic bars under a thread of chocolate, next to the wine-coloured Dakota Fit box, on orange",
    },
    pack: {
      title: "You build the pack, no\u00a0haggling",
      body: "The buyer fills a box of 4 or 8, flavour by flavour. The pack price applies itself in the cart, with no coupons.",
      boxAlt:
        "The page of the Premium Pack, with the box of four slots and a counter per flavour",
      cartAlt:
        "The cart on a phone, with four flavours and S/ 5 off for the pack price",
    },
    order: {
      title: "The chat starts with the order\u00a0ready",
      body: "The sale still closes on WhatsApp, but nobody has to dictate their address in messages any more.",
      steps: [
        "The buyer picks a district and leaves the address.",
        "The shop registers the order and opens WhatsApp with its number.",
        "The brand confirms the payment and a motorbike delivers it.",
      ],
      alt: "The last step of the order on a phone, with the district and address of an example buyer",
    },
    cta: {
      titulo: "Does your product convince once people see\u00a0inside?",
      texto: "We build shops that show it before anyone has to ask.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "dakota.fit is live, and the usual questions are answered before the chat opens.",
      cifras: [
        { valor: "6", texto: "flavours, each with its cut and its layers" },
        { valor: "2", texto: "box sizes, of 4 or 8, with your own mix" },
        { valor: "51", texto: "areas of Lima and Callao with delivery" },
      ],
    },
    nextTagline: "A bilingual foundation with giving up front",
  },
  pt: {
    titulo: "Seis sabores vistos por\u00a0dentro",
    heroeAlt:
      "A página inicial de dakota.fit em um notebook sobre um sofá: quatro barras empilhadas sob um fio de chocolate, ao lado da caixa",
    meta: {
      tipologia: ["Tipologia", ["Loja online"]],
      industria: ["Setor", "Snacks saudáveis"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento sobre Vendiq", "Imagens de produto"],
      ],
      entregables: [
        "Entregáveis",
        ["dakota.fit", "Fichas por sabor", "Packs montados pelo comprador"],
      ],
      vivo: ["No ar", "dakota.fit", "https://dakota.fit"],
    },
    challenge: {
      title: "O desafio",
      body: "A Dakota Fit faz barras veganas em Lima. Vendia com um cardápio em PDF de onze páginas e uma conversa, e cada pedido começava com as mesmas perguntas. Além disso, um snack saudável carrega uma suspeita: a de ter gosto de papelão.",
    },
    flavours: {
      title: "Cada sabor se abre",
      body: "Na loja, cada barra tem a sua cor, o seu corte real e o nome do que leva em cada camada.",
      cutAlt: "Corte real da barra de",
      items: {
        "frutos-rojos": {
          name: "Frutas Vermelhas",
          layers: [
            "Geleia de mirtilo, framboesa e morango com chia",
            "Pasta de amendoim com pedaços de amendoim",
            "Brownie de amêndoa, aveia e cacau",
          ],
        },
        lucuma: {
          name: "Lúcuma",
          layers: [
            "Polpa de lúcuma e doce de tâmaras",
            "Creme com leite de coco",
            "Brownie de amêndoa, aveia e cacau",
          ],
        },
        cafe: {
          name: "Café",
          layers: [
            "Caramelo de tâmaras com pedaços de castanha",
            "Creme de castanha com café e baunilha",
            "Brownie de amêndoa, aveia e cacau",
          ],
        },
        nutella: {
          name: "Nutella",
          layers: [
            "Creme de tâmaras com pedaços de castanha",
            "Creme de castanha, cacau e leite de coco",
            "Brownie de amêndoa, aveia e cacau",
          ],
        },
        mani: {
          name: "Amendoim",
          layers: [
            "Cobertura de chocolate 55\u00a0% cacau",
            "Pasta de amendoim com doce de tâmaras",
            "Base de farinha de amêndoa e aveia",
          ],
        },
        almendra: {
          name: "Amêndoa",
          layers: [
            "Lâminas de amêndoa sobre chocolate 55\u00a0% cacau",
            "Pasta de amêndoas com doce de tâmaras",
            "Base de farinha de amêndoa e aveia",
          ],
        },
      },
    },
    scene: {
      title: "Primeiro, a\u00a0vontade",
      body: "Cada cena foi montada em torno da foto real da barra. Todo o resto está ali para dar fome.",
      alt: "Três barras clássicas empilhadas sob um fio de chocolate, ao lado da caixa vinho da Dakota Fit, sobre fundo laranja",
    },
    pack: {
      title: "O pack se monta, não se\u00a0negocia",
      body: "O comprador enche uma caixa de 4 ou de 8, sabor por sabor. O preço de pack se aplica sozinho no carrinho, sem cupons.",
      boxAlt:
        "A página do Pack Premium, com a caixa de quatro espaços e um contador por sabor",
      cartAlt:
        "O carrinho no celular, com quatro sabores e S/ 5 a menos pelo preço de pack",
    },
    order: {
      title: "A conversa começa com o pedido\u00a0pronto",
      body: "A venda ainda se fecha no WhatsApp, mas ninguém mais precisa ditar o endereço por mensagem.",
      steps: [
        "O comprador escolhe o distrito e deixa o endereço.",
        "A loja registra o pedido e abre o WhatsApp com o número dele.",
        "A marca confirma o pagamento e um motoboy entrega.",
      ],
      alt: "A última etapa do pedido no celular, com o distrito e o endereço de uma compradora de exemplo",
    },
    cta: {
      titulo: "Seu produto convence quando é visto por\u00a0dentro?",
      texto: "Fazemos lojas que o mostram antes que alguém precise perguntar.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "dakota.fit está no ar, e as perguntas de sempre são respondidas antes de abrir a conversa.",
      cifras: [
        { valor: "6", texto: "sabores, cada um com o seu corte e camadas" },
        {
          valor: "2",
          texto: "tamanhos de caixa, de 4 ou de 8, com a sua mistura",
        },
        { valor: "51", texto: "zonas de Lima e Callao com entrega de moto" },
      ],
    },
    nextTagline: "Uma fundação bilíngue com a doação em primeiro plano",
  },
};
