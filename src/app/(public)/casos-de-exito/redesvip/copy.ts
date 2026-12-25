import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { PlanToMessageCopy } from "./PlanToMessage";

type Block = { title: string; body: string };
export type PieceId = "phone" | "gamer";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  plans: PlanToMessageCopy;
  pledge: Block & { items: Record<PieceId, Block & { alt: string }> };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Tres planes que se eligen de un\u00a0vistazo",
    heroeAlt:
      "Dos mujeres ven televisión en un sofá y, delante, la tarjeta del plan Internet Hogar de Redes VIP: 2000 Mbps, desde S/ 50 al mes",
    meta: {
      tipologia: ["Tipología", ["Sitio web"]],
      industria: ["Industria", "Internet por fibra óptica"],
      anio: ["Año", "2026"],
      servicios: ["Servicios", ["Diseño UX/UI", "Desarrollo web"]],
      entregables: [
        "Entregables",
        ["redesvip.com", "Página de planes", "Pedidos por WhatsApp"],
      ],
      vivo: ["En vivo", "redesvip.com", "https://redesvip.com"],
    },
    challenge: {
      title: "El reto",
      body: "Los planes de internet suelen venderse con letra chica y promociones que vencen. Redes VIP, de Ventanilla, sube la velocidad y mantiene el precio. La web tenía que mostrar el plan, lo que cuesta y cómo pedirlo, sin dar vueltas.",
    },
    plans: {
      title: "El botón ya sabe qué plan\u00a0quieres",
      body: "Cada plan tiene su color, su velocidad y su precio. Al tocar el botón se abre WhatsApp con el mensaje escrito y el nombre del plan adentro: quien atiende no tiene que preguntar cuál.",
      plans: {
        home: {
          title: "Internet Hogar",
          body: "Solo internet, de 400 a 2000 Mbps.",
          alt: "Tarjeta celeste del plan Internet Hogar: 2000 Mbps, desde S/ 50 al mes, con el botón ¡Quiero este plan!",
        },
        duos: {
          title: "Duos VIP",
          body: "Internet y VIP TV, con más de 80 canales.",
          alt: "Tarjeta magenta del plan Duos VIP: 300 a 1000 Mbps más TV, desde S/ 60 al mes, con el botón ¡Quiero este plan!",
        },
        gamer: {
          title: "Gamer",
          body: "1000 Mbps y una IP fija, para jugar en línea.",
          alt: "Tarjeta morada del plan Gamer: 1000 Mbps más IP fija, desde S/ 100 al mes, con el botón ¡Quiero este plan!",
        },
      },
    },
    pledge: {
      title: "Una promesa que se\u00a0repite",
      body: "Sin contratos forzosos y con el mismo precio para siempre. La web lo dice en los beneficios, entre los servicios y dentro de cada plan, así nadie tiene que buscarlo.",
      items: {
        phone: {
          title: "La primera pantalla",
          body: "La velocidad, los beneficios y el botón para contratar, sin bajar.",
          alt: "La portada de Redes VIP en el celular, sobre hilos de fibra iluminados: Nuevos planes, ahora hasta 2000 Mbps, con sus beneficios y el botón Adquirir ya",
        },
        gamer: {
          title: "Lo que trae cada plan",
          body: "Cuatro líneas con su ícono. En el Gamer: IP fija, fibra simétrica, el precio y el router.",
          alt: "Un hombre con audífonos frente a un micrófono y, delante, la lista del plan Gamer: IP pública fija, fibra óptica simétrica, precio para siempre y router WiFi 6",
        },
      },
    },
    cta: {
      titulo: "¿Tus clientes te escriben para preguntar el\u00a0precio?",
      texto:
        "Ponemos la oferta, el precio y el pedido en la misma pantalla, y el mensaje te llega con todo dicho.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "redesvip.com está en línea, con los planes para el hogar, la televisión y una sección para empresas.",
      cifras: [
        { valor: "3", texto: "planes con su velocidad y su precio a la vista" },
        { valor: "1", texto: "toque para pedir uno por WhatsApp" },
        { valor: "4", texto: "beneficios explicados antes de los planes" },
      ],
    },
    nextTagline: "149 productos de tenis de mesa, ordenados por juego",
  },
  en: {
    titulo: "Three plans you can pick at a\u00a0glance",
    heroeAlt:
      "Two women watch television on a sofa and, before them, the card of the Redes VIP home plan: 2000 Mbps, from S/ 50 a month",
    meta: {
      tipologia: ["Typology", ["Website"]],
      industria: ["Industry", "Fibre-optic internet"],
      anio: ["Year", "2026"],
      servicios: ["Services", ["UX/UI design", "Web development"]],
      entregables: [
        "Deliverables",
        ["redesvip.com", "Plans page", "Orders through WhatsApp"],
      ],
      vivo: ["Live", "redesvip.com", "https://redesvip.com"],
    },
    challenge: {
      title: "The challenge",
      body: "Internet plans are usually sold with small print and offers that expire. Redes VIP, from Ventanilla in Peru, raises the speed and keeps the price. The website had to show the plan, what it costs and how to order it, with no detours.",
    },
    plans: {
      title: "The button already knows your\u00a0plan",
      body: "Each plan has its colour, its speed and its price. The button opens WhatsApp with the message written and the name of the plan in it, so nobody has to ask which one.",
      plans: {
        home: {
          title: "Home internet",
          body: "Internet only, from 400 to 2000 Mbps.",
          alt: "Cyan card of the home internet plan: 2000 Mbps, from S/ 50 a month, with its order button",
        },
        duos: {
          title: "Duos VIP",
          body: "Internet and VIP TV, with more than 80 channels.",
          alt: "Magenta card of the Duos VIP plan: 300 to 1000 Mbps plus TV, from S/ 60 a month, with its order button",
        },
        gamer: {
          title: "Gamer",
          body: "1000 Mbps and a fixed IP, for online play.",
          alt: "Purple card of the Gamer plan: 1000 Mbps plus a fixed IP, from S/ 100 a month, with its order button",
        },
      },
    },
    pledge: {
      title: "A promise that keeps coming\u00a0back",
      body: "No forced contracts and the same price for good. The website says so in the benefits, among the services and inside each plan, so nobody has to look for it.",
      items: {
        phone: {
          title: "The first screen",
          body: "The speed, the benefits and the order button, without scrolling.",
          alt: "The Redes VIP home page on a phone, over lit fibre threads: new plans, now up to 2000 Mbps, with its benefits and the order button",
        },
        gamer: {
          title: "What each plan includes",
          body: "Four lines, each with its icon. In Gamer: fixed IP, symmetric fibre, the price and the router.",
          alt: "A man with headphones in front of a microphone and, before him, the Gamer plan list: public fixed IP, symmetric fibre, a price that never changes and a WiFi 6 router",
        },
      },
    },
    cta: {
      titulo: "Do your clients write to ask for the\u00a0price?",
      texto:
        "We put the offer, the price and the order on the same screen, and the message reaches you with everything said.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "redesvip.com is live, with the home plans, television and a section for companies.",
      cifras: [
        { valor: "3", texto: "plans with their speed and price in sight" },
        { valor: "1", texto: "tap to order one through WhatsApp" },
        { valor: "4", texto: "benefits explained before the plans" },
      ],
    },
    nextTagline: "149 table tennis products, sorted by playing style",
  },
  pt: {
    titulo: "Três planos escolhidos num\u00a0relance",
    heroeAlt:
      "Duas mulheres veem televisão num sofá e, à frente, o cartão do plano para casa da Redes VIP: 2000 Mbps, a partir de S/ 50 por mês",
    meta: {
      tipologia: ["Tipologia", ["Site"]],
      industria: ["Setor", "Internet por fibra óptica"],
      anio: ["Ano", "2026"],
      servicios: ["Serviços", ["Design UX/UI", "Desenvolvimento web"]],
      entregables: [
        "Entregas",
        ["redesvip.com", "Página de planos", "Pedidos pelo WhatsApp"],
      ],
      vivo: ["No ar", "redesvip.com", "https://redesvip.com"],
    },
    challenge: {
      title: "O desafio",
      body: "Planos de internet costumam ser vendidos com letras miúdas e promoções que vencem. A Redes VIP, de Ventanilla, no Peru, aumenta a velocidade e mantém o preço. O site precisava mostrar o plano, quanto custa e como pedir, sem rodeios.",
    },
    plans: {
      title: "O botão já sabe qual plano você\u00a0quer",
      body: "Cada plano tem sua cor, sua velocidade e seu preço. O botão abre o WhatsApp com a mensagem escrita e o nome do plano dentro: quem atende não precisa perguntar qual.",
      plans: {
        home: {
          title: "Internet para casa",
          body: "Só internet, de 400 a 2000 Mbps.",
          alt: "Cartão ciano do plano de internet para casa: 2000 Mbps, a partir de S/ 50 por mês, com o botão para pedir",
        },
        duos: {
          title: "Duos VIP",
          body: "Internet e VIP TV, com mais de 80 canais.",
          alt: "Cartão magenta do plano Duos VIP: 300 a 1000 Mbps mais TV, a partir de S/ 60 por mês, com o botão para pedir",
        },
        gamer: {
          title: "Gamer",
          body: "1000 Mbps e um IP fixo, para jogar online.",
          alt: "Cartão roxo do plano Gamer: 1000 Mbps mais IP fixo, a partir de S/ 100 por mês, com o botão para pedir",
        },
      },
    },
    pledge: {
      title: "Uma promessa que se\u00a0repete",
      body: "Sem contratos forçados e com o mesmo preço para sempre. O site diz isso nos benefícios, entre os serviços e dentro de cada plano, assim ninguém precisa procurar.",
      items: {
        phone: {
          title: "A primeira tela",
          body: "A velocidade, os benefícios e o botão para contratar, sem rolar.",
          alt: "A página inicial da Redes VIP no celular, sobre fios de fibra iluminados: novos planos, agora até 2000 Mbps, com seus benefícios e o botão para contratar",
        },
        gamer: {
          title: "O que cada plano traz",
          body: "Quatro linhas, cada uma com seu ícone. No Gamer: IP fixo, fibra simétrica, o preço e o roteador.",
          alt: "Um homem com fones diante de um microfone e, à frente, a lista do plano Gamer: IP público fixo, fibra óptica simétrica, preço para sempre e roteador WiFi 6",
        },
      },
    },
    cta: {
      titulo: "Seus clientes escrevem para perguntar o\u00a0preço?",
      texto:
        "Colocamos a oferta, o preço e o pedido na mesma tela, e a mensagem chega com tudo dito.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "redesvip.com está no ar, com os planos para casa, a televisão e uma seção para empresas.",
      cifras: [
        { valor: "3", texto: "planos com velocidade e preço à vista" },
        { valor: "1", texto: "toque para pedir um pelo WhatsApp" },
        { valor: "4", texto: "benefícios explicados antes dos planos" },
      ],
    },
    nextTagline: "149 produtos de tênis de mesa, organizados por estilo",
  },
};
