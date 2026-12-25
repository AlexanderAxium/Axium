import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { RacketBuildCopy } from "./RacketBuild";

type Block = { title: string; body: string };
export type PageId = "blade" | "smooth" | "pips" | "cart";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  racket: RacketBuildCopy;
  pages: Block & { items: Record<PageId, Block & { alt: string }> };
  campaign: Block & { alts: [string, string, string] };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una raqueta se compra en tres\u00a0partes",
    heroeAlt:
      "La portada de Sportt en un celular, con la madera Viscaria Super ALC y un estuche azul, sobre franjas azules y negras",
    meta: {
      tipologia: ["Tipología", ["Tienda virtual"]],
      industria: ["Industria", "Tenis de mesa"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo web", "Piezas para redes"],
      ],
      entregables: [
        "Entregables",
        ["sporttperu.com", "Catálogo por familias", "Campaña de portada"],
      ],
      vivo: ["En vivo", "sporttperu.com", "https://sporttperu.com"],
    },
    challenge: {
      title: "El reto",
      body: "Sportt vende tenis de mesa a jugadores, clubes y colegios. Su tienda anterior ordenaba el catálogo como un comercio general, y quien juega no busca así: primero elige la madera y después los jebes. Había que ordenar la tienda como piensa quien compra.",
    },
    racket: {
      title: "Se vende por partes, se ordena por\u00a0partes",
      body: "La madera va por un lado y cada cara lleva su propio jebe. La tienda le da a cada familia su lugar en la portada, con foto y catálogo propios.",
      parts: {
        smooth: {
          count: "23",
          title: "jebes lisos",
          body: "Para darle efecto a la pelota.",
          alt: "Un jebe liso rojo, visto de frente",
        },
        blade: {
          count: "28",
          title: "maderas",
          body: "Definen la velocidad y el control.",
          alt: "La madera HADRAW 5 de Butterfly, vista de frente",
        },
        pips: {
          count: "9",
          title: "jebes con cocos",
          body: "Para cortar y cambiarle el efecto al rival.",
          alt: "Un jebe negro con cocos, visto de frente",
        },
      },
    },
    pages: {
      title: "Cada parte pide sus propios\u00a0datos",
      body: "La madera se elige por el mango; el jebe, por el color y el espesor. La ficha muestra solo lo que esa pieza necesita, y las tres se juntan en el carrito.",
      items: {
        blade: {
          title: "La madera",
          body: "HADRAW 5, con mango FL y sus detalles de cerca.",
          alt: "La ficha de la madera HADRAW 5 en el celular, con seis fotos del producto",
        },
        smooth: {
          title: "El jebe liso",
          body: "Dignics 05, en rojo o en negro.",
          alt: "La ficha del jebe Dignics 05 en color rojo: S/ 335.00",
        },
        pips: {
          title: "El jebe con cocos",
          body: "Feint Long II: color y espesor en un solo botón.",
          alt: "Las presentaciones del jebe Feint Long II, con Negro / 1.1 elegido, el botón para agregar al carrito y las formas de pago",
        },
        cart: {
          title: "Las tres, juntas",
          body: "Un pedido de prueba: S/\u00a0835.00, con recojo o entrega.",
          alt: "El carrito de Sportt con tres productos: madera HADRAW 5, jebe Dignics 05 rojo y jebe Feint Long II negro",
        },
      },
    },
    campaign: {
      title: "La campaña de Instagram también está en la\u00a0tienda",
      body: "Las piezas que diseñamos para sus redes ocupan la portada, y cada una lleva a la familia que anuncia.",
      alts: [
        "Pieza de campaña del jebe Dignics 09C sobre fondo negro",
        "Pieza de campaña del jebe Dignics 05 sobre fondo granate",
        "Pieza de campaña del jebe Tenergy 05 FX sobre fondo negro",
      ],
    },
    cta: {
      titulo: "¿Tu catálogo se ordena como piensan tus\u00a0clientes?",
      texto:
        "Partimos de cómo se compra tu producto y ordenamos la tienda desde ahí.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "sporttperu.com está en línea sobre Vendiq, con 166 productos publicados en diciembre de 2026.",
      cifras: [
        { valor: "28", texto: "maderas, con su mango y sus fotos" },
        { valor: "32", texto: "jebes, lisos y con cocos, por separado" },
        {
          valor: "4",
          texto: "formas de pago: Yape, Plin, transferencia y tarjeta",
        },
      ],
    },
    nextTagline: "Un estudio de fotografía con reserva en tres pasos",
  },
  en: {
    titulo: "A racket is bought in three\u00a0parts",
    heroeAlt:
      "The Sportt home page on a phone, with the Viscaria Super ALC blade and a blue case, over blue and black stripes",
    meta: {
      tipologia: ["Typology", ["Online store"]],
      industria: ["Industry", "Table tennis"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "Web development", "Social media pieces"],
      ],
      entregables: [
        "Deliverables",
        ["sporttperu.com", "Catalogue by family", "Home page campaign"],
      ],
      vivo: ["Live", "sporttperu.com", "https://sporttperu.com"],
    },
    challenge: {
      title: "The challenge",
      body: "Sportt sells table tennis gear to players, clubs and schools in Peru. Its previous store sorted the catalogue like a general shop, and players do not search that way: first they choose the blade, then the rubbers. The store had to be sorted the way its buyers think.",
    },
    racket: {
      title: "Sold in parts, sorted in\u00a0parts",
      body: "The blade goes on its own and each side takes its own rubber. The store gives each family its place on the home page, with its own photo and catalogue.",
      parts: {
        smooth: {
          count: "23",
          title: "smooth rubbers",
          body: "To put spin on the ball.",
          alt: "A smooth red rubber, seen from the front",
        },
        blade: {
          count: "28",
          title: "blades",
          body: "They set the speed and the control.",
          alt: "The Butterfly HADRAW 5 blade, seen from the front",
        },
        pips: {
          count: "9",
          title: "pimpled rubbers",
          body: "To chop and change the spin of the rival.",
          alt: "A black pimpled rubber, seen from the front",
        },
      },
    },
    pages: {
      title: "Each part asks for its own\u00a0details",
      body: "A blade is chosen by its handle; a rubber, by colour and thickness. The page shows only what that part needs, and the three of them meet in the cart.",
      items: {
        blade: {
          title: "The blade",
          body: "HADRAW 5, with an FL handle and its details up close.",
          alt: "The page of the HADRAW 5 blade on a phone, with six product photos",
        },
        smooth: {
          title: "The smooth rubber",
          body: "Dignics 05, in red or black.",
          alt: "The page of the Dignics 05 rubber in red: S/ 335.00",
        },
        pips: {
          title: "The pimpled rubber",
          body: "Feint Long II: colour and thickness in a single button.",
          alt: "The options of the Feint Long II rubber, with black and 1.1 chosen, the add to cart button and the payment methods",
        },
        cart: {
          title: "The three, together",
          body: "A test order: S/\u00a0835.00, with pickup or delivery.",
          alt: "The Sportt cart with three products: HADRAW 5 blade, red Dignics 05 rubber and black Feint Long II rubber",
        },
      },
    },
    campaign: {
      title: "The Instagram campaign is in the store\u00a0too",
      body: "The pieces we designed for their networks sit on the home page, and each one leads to the family it announces.",
      alts: [
        "Campaign piece for the Dignics 09C rubber on a black background",
        "Campaign piece for the Dignics 05 rubber on a burgundy background",
        "Campaign piece for the Tenergy 05 FX rubber on a black background",
      ],
    },
    cta: {
      titulo: "Is your catalogue sorted the way your clients\u00a0think?",
      texto:
        "We start from how your product is bought and sort the store from there.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "sporttperu.com is live on Vendiq, with 166 products published in December 2026.",
      cifras: [
        { valor: "28", texto: "blades, with their handle and photos" },
        { valor: "32", texto: "rubbers, smooth and pimpled, kept apart" },
        {
          valor: "4",
          texto: "ways to pay: Yape, Plin, bank transfer and card",
        },
      ],
    },
    nextTagline: "A photo studio with booking in three steps",
  },
  pt: {
    titulo: "Uma raquete se compra em três\u00a0partes",
    heroeAlt:
      "A página inicial da Sportt num celular, com a madeira Viscaria Super ALC e um estojo azul, sobre faixas azuis e pretas",
    meta: {
      tipologia: ["Tipologia", ["Loja virtual"]],
      industria: ["Setor", "Tênis de mesa"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento web", "Peças para redes"],
      ],
      entregables: [
        "Entregas",
        ["sporttperu.com", "Catálogo por famílias", "Campanha da capa"],
      ],
      vivo: ["No ar", "sporttperu.com", "https://sporttperu.com"],
    },
    challenge: {
      title: "O desafio",
      body: "A Sportt vende tênis de mesa para jogadores, clubes e escolas no Peru. A loja anterior organizava o catálogo como um comércio geral, e quem joga não procura assim: primeiro escolhe a madeira e depois as borrachas. Era preciso organizar a loja como pensa quem compra.",
    },
    racket: {
      title: "Vendida em partes, organizada em\u00a0partes",
      body: "A madeira vai por um lado e cada face leva sua própria borracha. A loja dá a cada família seu lugar na página inicial, com foto e catálogo próprios.",
      parts: {
        smooth: {
          count: "23",
          title: "borrachas lisas",
          body: "Para dar efeito à bola.",
          alt: "Uma borracha lisa vermelha, vista de frente",
        },
        blade: {
          count: "28",
          title: "madeiras",
          body: "Definem a velocidade e o controle.",
          alt: "A madeira HADRAW 5 da Butterfly, vista de frente",
        },
        pips: {
          count: "9",
          title: "borrachas com pinos",
          body: "Para cortar e mudar o efeito do rival.",
          alt: "Uma borracha preta com pinos, vista de frente",
        },
      },
    },
    pages: {
      title: "Cada parte pede seus próprios\u00a0dados",
      body: "A madeira se escolhe pelo cabo; a borracha, pela cor e pela espessura. A página mostra só o que aquela peça precisa, e as três se juntam no carrinho.",
      items: {
        blade: {
          title: "A madeira",
          body: "HADRAW 5, com cabo FL e seus detalhes de perto.",
          alt: "A página da madeira HADRAW 5 no celular, com seis fotos do produto",
        },
        smooth: {
          title: "A borracha lisa",
          body: "Dignics 05, em vermelho ou preto.",
          alt: "A página da borracha Dignics 05 em vermelho: S/ 335.00",
        },
        pips: {
          title: "A borracha com pinos",
          body: "Feint Long II: cor e espessura num só botão.",
          alt: "As opções da borracha Feint Long II, com preto e 1.1 escolhidos, o botão para adicionar ao carrinho e as formas de pagamento",
        },
        cart: {
          title: "As três, juntas",
          body: "Um pedido de teste: S/\u00a0835.00, com retirada ou entrega.",
          alt: "O carrinho da Sportt com três produtos: madeira HADRAW 5, borracha Dignics 05 vermelha e borracha Feint Long II preta",
        },
      },
    },
    campaign: {
      title: "A campanha do Instagram também está na\u00a0loja",
      body: "As peças que desenhamos para suas redes ocupam a página inicial, e cada uma leva à família que anuncia.",
      alts: [
        "Peça de campanha da borracha Dignics 09C sobre fundo preto",
        "Peça de campanha da borracha Dignics 05 sobre fundo vinho",
        "Peça de campanha da borracha Tenergy 05 FX sobre fundo preto",
      ],
    },
    cta: {
      titulo: "Seu catálogo é organizado como pensam seus\u00a0clientes?",
      texto:
        "Partimos de como se compra o seu produto e organizamos a loja a partir daí.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "sporttperu.com está no ar sobre a Vendiq, com 166 produtos publicados em dezembro de 2026.",
      cifras: [
        { valor: "28", texto: "madeiras, com seu cabo e suas fotos" },
        { valor: "32", texto: "borrachas, lisas e com pinos, separadas" },
        {
          valor: "4",
          texto: "formas de pagar: Yape, Plin, transferência e cartão",
        },
      ],
    },
    nextTagline: "Um estúdio de fotografia com reserva em três passos",
  },
};
