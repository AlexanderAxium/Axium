import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { TwoDoorsCopy } from "./TwoDoors";
import type { TwoLanguagesCopy } from "./TwoLanguages";

type Block = { title: string; body: string };
export type ImageId = "wire" | "armchair" | "hands" | "flowers" | "workshop";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  doors: TwoDoorsCopy;
  languages: TwoLanguagesCopy;
  images: Block & { items: Record<ImageId, Block & { alt: string }> };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una web con dos\u00a0puertas",
    heroeAlt:
      "La portada de toliveagain.org en un celular, con los botones Quiero ayudar y Necesito ayuda, bajo el logotipo de To Live Again",
    meta: {
      tipologia: ["Tipología", ["Sitio web"]],
      industria: ["Industria", "Fundación contra el abuso doméstico"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo web", "Contenido y estructura"],
      ],
      entregables: [
        "Entregables",
        [
          "toliveagain.org",
          "Versión en español e inglés",
          "Imágenes del sitio",
        ],
      ],
      vivo: ["En vivo", "toliveagain.org", "https://toliveagain.org"],
    },
    challenge: {
      title: "El reto",
      body: "To Live Again nació en Miami en 2016 y en el Perú se llama Volver a Vivir. Su web la abren dos personas muy distintas: alguien que quiere donar y alguien que quizá todavía no sabe cómo salir de su casa. La misma pantalla tiene que servirles a las dos.",
    },
    doors: {
      title: "La primera pantalla hace una sola\u00a0pregunta",
      body: "Antes de contar la historia de la fundación, la web deja elegir. Cada respuesta lleva directo a lo suyo.",
      doors: {
        give: {
          label: "Quiero ayudar",
          text: "Lleva a donar: con tarjeta y sin crear una cuenta, con PayPal o con Zelle. El certificado de fundación sin fines de lucro se abre desde el menú.",
          alt: "La página para donar en el celular, con tres opciones: tarjeta, PayPal y Zelle",
        },
        listen: {
          label: "Necesito ayuda",
          text: "Abre el WhatsApp de la fundación. No hay formulario ni registro, y no hace falta explicar nada antes de escribir.",
          alt: "La sección «Estamos aquí para escucharte» en el celular, con el botón de WhatsApp",
        },
      },
    },
    languages: {
      title: "Dos idiomas, la misma\u00a0página",
      body: "Todo el sitio existe en español y en inglés, con el mismo diseño. Solo cambian las palabras.",
      alt: "La portada de toliveagain.org: una mujer de espaldas suelta una mariposa junto al título Volver a vivir",
    },
    images: {
      title: "Sin golpes ni\u00a0sombras",
      body: "Las campañas sobre abuso suelen mostrar miedo. Aquí la luz es de mañana, y nadie que abra la página debería sentirse señalado.",
      items: {
        wire: {
          title: "El silencio no protege",
          body: "Un alambre de púas que termina en mariposas.",
          alt: "Un alambre de púas dorado sobre fondo rosa, del que salen mariposas",
        },
        armchair: {
          title: "La fundación",
          body: "Un sillón vacío, para quien necesite sentarse.",
          alt: "Un sillón rosa junto a una ventana con luz de mañana y flores",
        },
        hands: {
          title: "La comunidad",
          body: "Varias manos, ningún rostro.",
          alt: "Varias manos juntas, una sobre otra, encima de una tela clara",
        },
        flowers: {
          title: "Únete",
          body: "Donar, contado como un ramo que pasa de mano en mano.",
          alt: "Una persona entrega un ramo de peonías rosas a otra; solo se ven los brazos",
        },
        workshop: {
          title: "Los talleres",
          body: "El grupo visto desde atrás, como quien acaba de llegar.",
          alt: "Un grupo de mujeres sentadas en círculo, vistas de espaldas",
        },
      },
    },
    cta: {
      titulo: "¿Tu web le habla a más de un tipo de\u00a0persona?",
      texto:
        "Ordenamos la primera pantalla para que cada quien encuentre lo suyo sin buscar.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "toliveagain.org está en línea, y desde ahí se llega a volveravivir.pe, la web de su anexo en el Perú.",
      cifras: [
        { valor: "1", texto: "toque para pedir ayuda por WhatsApp" },
        { valor: "3", texto: "formas de donar, una de ellas sin cuenta" },
        { valor: "2", texto: "idiomas en todas las páginas" },
      ],
    },
    nextTagline: "Contabilidad que empieza donde termina el facturador",
  },
  en: {
    titulo: "A website with two\u00a0doors",
    heroeAlt:
      "The home page of toliveagain.org on a phone, with the buttons I want to help and I need help in Spanish, under the To Live Again logo",
    meta: {
      tipologia: ["Typology", ["Website"]],
      industria: ["Industry", "Foundation against domestic abuse"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "Web development", "Content and structure"],
      ],
      entregables: [
        "Deliverables",
        ["toliveagain.org", "Spanish and English versions", "Site imagery"],
      ],
      vivo: ["Live", "toliveagain.org", "https://toliveagain.org"],
    },
    challenge: {
      title: "The challenge",
      body: "To Live Again was born in Miami in 2016, and in Peru it is called Volver a Vivir. Two very different people open its website: someone who wants to donate, and someone who may not yet know how to leave home. The same screen has to work for both.",
    },
    doors: {
      title: "The first screen asks a single\u00a0question",
      body: "Before telling the story of the foundation, the site lets you choose. Each answer goes straight to its own place.",
      doors: {
        give: {
          label: "I want to help",
          text: "It goes to donations: by card with no account, with PayPal or with Zelle. The nonprofit certificate opens from the menu.",
          alt: "The donation page on a phone, with three options: card, PayPal and Zelle",
        },
        listen: {
          label: "I need help",
          text: "It opens the foundation's WhatsApp. There is no form and no sign-up, and nothing to explain before writing.",
          alt: "The section We are here to listen on a phone, with the WhatsApp button",
        },
      },
    },
    languages: {
      title: "Two languages, the same\u00a0page",
      body: "The whole site exists in Spanish and in English, with the same design. Only the words change.",
      alt: "The home page of toliveagain.org: a woman seen from behind lets a butterfly go, next to the title",
    },
    images: {
      title: "No bruises, no\u00a0shadows",
      body: "Campaigns about abuse tend to show fear. Here it is morning light, and nobody who opens the page should feel pointed at.",
      items: {
        wire: {
          title: "Silence does not protect",
          body: "Barbed wire that ends in butterflies.",
          alt: "Golden barbed wire on a pink background, with butterflies coming out of it",
        },
        armchair: {
          title: "The foundation",
          body: "An empty armchair, for whoever needs to sit down.",
          alt: "A pink armchair next to a window with morning light and flowers",
        },
        hands: {
          title: "The community",
          body: "Many hands, no faces.",
          alt: "Several hands together, one over the other, on a light cloth",
        },
        flowers: {
          title: "Join us",
          body: "Giving, told as a bouquet that goes from hand to hand.",
          alt: "A person gives a bouquet of pink peonies to another; only their arms are seen",
        },
        workshop: {
          title: "The workshops",
          body: "The group from behind, as if you had just walked in.",
          alt: "A group of women sitting in a circle, seen from behind",
        },
      },
    },
    cta: {
      titulo: "Does your website talk to more than one kind of\u00a0person?",
      texto:
        "We arrange the first screen so that everyone finds their own way without looking for it.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "toliveagain.org is live, and it leads to volveravivir.pe, the website of its branch in Peru.",
      cifras: [
        { valor: "1", texto: "tap to ask for help on WhatsApp" },
        { valor: "3", texto: "ways to donate, one of them with no account" },
        { valor: "2", texto: "languages on every page" },
      ],
    },
    nextTagline: "Accounting that starts where invoicing ends",
  },
  pt: {
    titulo: "Um site com duas\u00a0portas",
    heroeAlt:
      "A página inicial de toliveagain.org em um celular, com os botões Quero ajudar e Preciso de ajuda em espanhol, sob o logotipo da To Live Again",
    meta: {
      tipologia: ["Tipologia", ["Site"]],
      industria: ["Setor", "Fundação contra o abuso doméstico"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento web", "Conteúdo e estrutura"],
      ],
      entregables: [
        "Entregáveis",
        ["toliveagain.org", "Versão em espanhol e inglês", "Imagens do site"],
      ],
      vivo: ["No ar", "toliveagain.org", "https://toliveagain.org"],
    },
    challenge: {
      title: "O desafio",
      body: "A To Live Again nasceu em Miami em 2016 e no Peru se chama Volver a Vivir. O site é aberto por duas pessoas muito diferentes: alguém que quer doar e alguém que talvez ainda não saiba como sair de casa. A mesma tela precisa servir para as duas.",
    },
    doors: {
      title: "A primeira tela faz uma só\u00a0pergunta",
      body: "Antes de contar a história da fundação, o site deixa escolher. Cada resposta leva direto ao seu lugar.",
      doors: {
        give: {
          label: "Quero ajudar",
          text: "Leva à doação: com cartão e sem criar conta, com PayPal ou com Zelle. O certificado de fundação sem fins lucrativos se abre pelo menu.",
          alt: "A página de doação no celular, com três opções: cartão, PayPal e Zelle",
        },
        listen: {
          label: "Preciso de ajuda",
          text: "Abre o WhatsApp da fundação. Não há formulário nem cadastro, e não é preciso explicar nada antes de escrever.",
          alt: "A seção Estamos aqui para te escutar no celular, com o botão do WhatsApp",
        },
      },
    },
    languages: {
      title: "Dois idiomas, a mesma\u00a0página",
      body: "Todo o site existe em espanhol e em inglês, com o mesmo design. Só mudam as palavras.",
      alt: "A página inicial de toliveagain.org: uma mulher de costas solta uma borboleta ao lado do título",
    },
    images: {
      title: "Sem golpes nem\u00a0sombras",
      body: "As campanhas sobre abuso costumam mostrar medo. Aqui a luz é de manhã, e ninguém que abra a página deveria se sentir apontado.",
      items: {
        wire: {
          title: "O silêncio não protege",
          body: "Um arame farpado que termina em borboletas.",
          alt: "Um arame farpado dourado sobre fundo rosa, do qual saem borboletas",
        },
        armchair: {
          title: "A fundação",
          body: "Uma poltrona vazia, para quem precisar se sentar.",
          alt: "Uma poltrona rosa junto a uma janela com luz da manhã e flores",
        },
        hands: {
          title: "A comunidade",
          body: "Várias mãos, nenhum rosto.",
          alt: "Várias mãos juntas, uma sobre a outra, em cima de um tecido claro",
        },
        flowers: {
          title: "Junte-se",
          body: "Doar, contado como um buquê que passa de mão em mão.",
          alt: "Uma pessoa entrega um buquê de peônias rosas a outra; só se veem os braços",
        },
        workshop: {
          title: "As oficinas",
          body: "O grupo visto de trás, como quem acaba de chegar.",
          alt: "Um grupo de mulheres sentadas em círculo, vistas de costas",
        },
      },
    },
    cta: {
      titulo: "Seu site fala com mais de um tipo de\u00a0pessoa?",
      texto:
        "Organizamos a primeira tela para que cada um encontre o seu caminho sem procurar.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "toliveagain.org está no ar, e dali se chega a volveravivir.pe, o site do seu anexo no Peru.",
      cifras: [
        { valor: "1", texto: "toque para pedir ajuda pelo WhatsApp" },
        { valor: "3", texto: "formas de doar, uma delas sem conta" },
        { valor: "2", texto: "idiomas em todas as páginas" },
      ],
    },
    nextTagline: "Contabilidade que começa onde termina o faturador",
  },
};
