import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { DashboardCopy } from "./Dashboard";
import type { OilShelfCopy } from "./OilShelf";

type Block = { title: string; body: string };

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  dashboard: DashboardCopy;
  oils: OilShelfCopy;
  shops: Block;
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Un taller ordenado por\u00a0síntomas",
    heroeAlt:
      "La web de Daesur Motors en un monitor, con el titular «El aceite exacto para tu motor» y tres envases de aceite",
    meta: {
      tipologia: ["Tipología", ["Web corporativa", "Tienda virtual"]],
      industria: ["Industria", "Taller automotriz"],
      anio: ["Año", "2026"],
      servicios: ["Servicios", ["Diseño web", "Desarrollo web"]],
      entregables: [
        "Entregables",
        [
          "Doce páginas de servicio",
          "Tienda con carrito",
          "Libro de reclamaciones",
        ],
      ],
      vivo: ["En vivo", "daesurmotors.com", "https://daesurmotors.com"],
    },
    challenge: {
      title: "El reto",
      body: "Quien lleva su auto al taller sabe lo que siente al frenar, no qué pieza le falta. Daesur Motors tiene cuatro talleres y doce servicios, y su web tenía que hablar como habla el\u00a0conductor.",
    },
    dashboard: {
      title: "Cada servicio empieza por lo que notas al\u00a0manejar",
      body: "Toca un testigo del tablero y verás la página que le\u00a0corresponde.",
      panel: "Testigos del tablero",
      lamps: {
        brake: {
          name: "Frenos",
          title: "Cuando el freno avisa",
          body: "Reparación de frenos. Demora aproximada: 3\u00a0a\u00a05\u00a0horas.",
          alt: "La página de frenos en el celular, con cuatro síntomas: chirrido, vibración, pedal que se hunde y auto que se va hacia un lado",
        },
        engine: {
          name: "Check engine",
          title: "Cuando se prende una luz",
          body: "Diagnóstico electrónico. Demora aproximada: 1\u00a0a\u00a02\u00a0horas.",
          alt: "La página de diagnóstico electrónico en el celular, con cuatro síntomas: check engine encendido, modo de emergencia, más consumo y una falla que sigue",
        },
        battery: {
          name: "Batería",
          title: "Cuando no arranca",
          body: "Servicio eléctrico. Demora aproximada: 1\u00a0a\u00a04\u00a0horas.",
          alt: "La página de servicio eléctrico en el celular, con cuatro síntomas: no arranca, la batería se descarga, bajan las luces y fallan los accesorios",
        },
        gearbox: {
          name: "Caja",
          title: "Cuando la caja protesta",
          body: "Transmisión. Demora aproximada: 1\u00a0a\u00a04\u00a0días.",
          alt: "La página de transmisión en el celular, con cuatro síntomas: cambios duros, motor que patina, golpe seco y embrague esponjoso",
        },
        heat: {
          name: "Temperatura",
          title: "Cuando el motor habla",
          body: "Servicios de motor. Demora aproximada: desde 3\u00a0horas.",
          alt: "La página de motor en el celular, con cuatro síntomas: pierde fuerza, sale humo, golpetea y se calienta más de lo normal",
        },
        oil: {
          name: "Aceite",
          title: "Cuándo le toca",
          body: "Mantenimiento preventivo. Demora aproximada: 2\u00a0a\u00a03\u00a0horas.",
          alt: "La página de mantenimiento preventivo en el celular, con cuatro momentos para llevar el auto",
        },
      },
    },
    oils: {
      title: "Once aceites, cinco\u00a0viscosidades",
      body: "Das marca, modelo y año, y el taller te confirma cuál pide el fabricante. El cambio se hace ahí\u00a0mismo.",
    },
    shops: {
      title: "Cuatro talleres, de Ate a\u00a0Asia",
      body: "Empezó con uno en Villa María del Triunfo. La web da la dirección de cada taller, una referencia y cómo\u00a0llegar.",
    },
    cta: {
      titulo: "¿Tus clientes no saben cómo se llama lo que\u00a0necesitan?",
      texto: "Ordenamos tu web por lo que buscan, con sus\u00a0palabras.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "daesurmotors.com está en línea, con los servicios y la tienda en el mismo\u00a0sitio.",
      cifras: [
        { valor: "12", texto: "servicios con sus síntomas y su demora" },
        { valor: "4", texto: "talleres con dirección y cómo llegar" },
        { valor: "33", texto: "productos con precio en la tienda" },
      ],
    },
    nextTagline: "Acompañamiento espiritual contado en cinco idiomas",
  },
  en: {
    titulo: "A car workshop sorted by\u00a0symptoms",
    heroeAlt:
      "The Daesur Motors site on a monitor, with the headline “The exact oil for your engine” in Spanish and three bottles of oil",
    meta: {
      tipologia: ["Type", ["Company website", "Online store"]],
      industria: ["Industry", "Car workshop"],
      anio: ["Year", "2026"],
      servicios: ["Services", ["Web design", "Web development"]],
      entregables: [
        "Deliverables",
        ["Twelve service pages", "Store with cart", "Complaints book"],
      ],
      vivo: ["Live", "daesurmotors.com", "https://daesurmotors.com"],
    },
    challenge: {
      title: "The challenge",
      body: "People who take their car to a workshop know what they feel when they brake, not which part is missing. Daesur Motors has four workshops in Peru and twelve services, and its site had to speak the way drivers\u00a0do.",
    },
    dashboard: {
      title: "Each service starts with what you notice at the\u00a0wheel",
      body: "Tap a warning light and you will see the page that goes with\u00a0it.",
      panel: "Warning lights",
      lamps: {
        brake: {
          name: "Brakes",
          title: "When the brakes warn you",
          body: "Brake repair. Approximate time: 3\u00a0to\u00a05\u00a0hours.",
          alt: "The brakes page on a phone, with four symptoms: squealing, vibration, a sinking pedal and a car that pulls to one side",
        },
        engine: {
          name: "Check engine",
          title: "When a light comes on",
          body: "Electronic diagnosis. Approximate time: 1\u00a0to\u00a02\u00a0hours.",
          alt: "The electronic diagnosis page on a phone, with four symptoms: check engine light, limp mode, higher consumption and a fault that persists",
        },
        battery: {
          name: "Battery",
          title: "When it won't start",
          body: "Electrical service. Approximate time: 1\u00a0to\u00a04\u00a0hours.",
          alt: "The electrical service page on a phone, with four symptoms: it won't start, the battery drains, the lights dim and accessories fail",
        },
        gearbox: {
          name: "Gearbox",
          title: "When the gearbox protests",
          body: "Transmission. Approximate time: 1\u00a0to\u00a04\u00a0days.",
          alt: "The transmission page on a phone, with four symptoms: stiff gears, a slipping engine, a dry knock and a spongy clutch",
        },
        heat: {
          name: "Temperature",
          title: "When the engine speaks",
          body: "Engine services. Approximate time: from 3\u00a0hours.",
          alt: "The engine page on a phone, with four symptoms: loss of power, smoke, knocking and overheating",
        },
        oil: {
          name: "Oil",
          title: "When it is due",
          body: "Preventive maintenance. Approximate time: 2\u00a0to\u00a03\u00a0hours.",
          alt: "The preventive maintenance page on a phone, with four moments to bring the car in",
        },
      },
    },
    oils: {
      title: "Eleven oils, five\u00a0viscosities",
      body: "You give the make, model and year, and the workshop confirms which one the manufacturer asks for. The change is done right\u00a0there.",
    },
    shops: {
      title: "Four workshops, from Ate to\u00a0Asia",
      body: "It began with one in Villa María del Triunfo, Lima. The site gives each workshop's address, a landmark and how to get\u00a0there. Asia is a beach district south of\u00a0Lima.",
    },
    cta: {
      titulo: "Your customers don't know the name of what they\u00a0need?",
      texto:
        "We sort your site by what they look for, in their own\u00a0words.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "daesurmotors.com is live, with services and store on the same\u00a0site.",
      cifras: [
        { valor: "12", texto: "services with their symptoms and time" },
        { valor: "4", texto: "workshops with address and directions" },
        { valor: "33", texto: "products with a price in the store" },
      ],
    },
    nextTagline: "Spiritual guidance told in five languages",
  },
  pt: {
    titulo: "Uma oficina organizada por\u00a0sintomas",
    heroeAlt:
      "O site da Daesur Motors em um monitor, com o título em espanhol «O óleo exato para o seu motor» e três embalagens de óleo",
    meta: {
      tipologia: ["Tipologia", ["Site corporativo", "Loja virtual"]],
      industria: ["Setor", "Oficina automotiva"],
      anio: ["Ano", "2026"],
      servicios: ["Serviços", ["Design web", "Desenvolvimento web"]],
      entregables: [
        "Entregáveis",
        [
          "Doze páginas de serviço",
          "Loja com carrinho",
          "Livro de reclamações",
        ],
      ],
      vivo: ["No ar", "daesurmotors.com", "https://daesurmotors.com"],
    },
    challenge: {
      title: "O desafio",
      body: "Quem leva o carro à oficina sabe o que sente ao frear, não qual peça falta. A Daesur Motors tem quatro oficinas no Peru e doze serviços, e o seu site precisava falar como fala o\u00a0motorista.",
    },
    dashboard: {
      title: "Cada serviço começa pelo que você nota ao\u00a0dirigir",
      body: "Toque em uma luz do painel e veja a página que corresponde a\u00a0ela.",
      panel: "Luzes do painel",
      lamps: {
        brake: {
          name: "Freios",
          title: "Quando o freio avisa",
          body: "Reparo de freios. Tempo aproximado: 3\u00a0a\u00a05\u00a0horas.",
          alt: "A página de freios no celular, com quatro sintomas: chiado, vibração, pedal que afunda e carro que puxa para um lado",
        },
        engine: {
          name: "Check engine",
          title: "Quando uma luz acende",
          body: "Diagnóstico eletrônico. Tempo aproximado: 1\u00a0a\u00a02\u00a0horas.",
          alt: "A página de diagnóstico eletrônico no celular, com quatro sintomas: luz do motor acesa, modo de emergência, mais consumo e uma falha que continua",
        },
        battery: {
          name: "Bateria",
          title: "Quando não dá partida",
          body: "Serviço elétrico. Tempo aproximado: 1\u00a0a\u00a04\u00a0horas.",
          alt: "A página de serviço elétrico no celular, com quatro sintomas: não dá partida, a bateria descarrega, as luzes baixam e os acessórios falham",
        },
        gearbox: {
          name: "Câmbio",
          title: "Quando o câmbio reclama",
          body: "Transmissão. Tempo aproximado: 1\u00a0a\u00a04\u00a0dias.",
          alt: "A página de transmissão no celular, com quatro sintomas: marchas duras, motor que patina, batida seca e embreagem esponjosa",
        },
        heat: {
          name: "Temperatura",
          title: "Quando o motor fala",
          body: "Serviços de motor. Tempo aproximado: a partir de 3\u00a0horas.",
          alt: "A página de motor no celular, com quatro sintomas: perde força, solta fumaça, bate e esquenta mais que o normal",
        },
        oil: {
          name: "Óleo",
          title: "Quando é a hora",
          body: "Manutenção preventiva. Tempo aproximado: 2\u00a0a\u00a03\u00a0horas.",
          alt: "A página de manutenção preventiva no celular, com quatro momentos para levar o carro",
        },
      },
    },
    oils: {
      title: "Onze óleos, cinco\u00a0viscosidades",
      body: "Você informa marca, modelo e ano, e a oficina confirma qual o fabricante pede. A troca é feita ali\u00a0mesmo.",
    },
    shops: {
      title: "Quatro oficinas, de Ate a\u00a0Asia",
      body: "Começou com uma em Villa María del Triunfo, em Lima. O site dá o endereço de cada oficina, uma referência e como\u00a0chegar. Asia é um distrito de praia ao sul de\u00a0Lima.",
    },
    cta: {
      titulo: "Seus clientes não sabem o nome do que\u00a0precisam?",
      texto:
        "Organizamos o seu site pelo que eles buscam, com as palavras\u00a0deles.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "daesurmotors.com está no ar, com os serviços e a loja no mesmo\u00a0site.",
      cifras: [
        { valor: "12", texto: "serviços com seus sintomas e seu tempo" },
        { valor: "4", texto: "oficinas com endereço e como chegar" },
        { valor: "33", texto: "produtos com preço na loja" },
      ],
    },
    nextTagline: "Acompanhamento espiritual contado em cinco idiomas",
  },
};
