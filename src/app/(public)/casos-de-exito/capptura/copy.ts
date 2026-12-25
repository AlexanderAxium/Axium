import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { ContactSheetCopy } from "./ContactSheet";

type Block = { title: string; body: string };

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  sheet: ContactSheetCopy;
  answers: Block & {
    items: { question: string; answer: string }[];
    alt: string;
    altPhone: string;
  };
  booking: Block & { steps: (Block & { alt: string })[] };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Cada sesión tiene su propia\u00a0página",
    heroeAlt:
      "Dos manos sostienen un celular en horizontal con el logotipo de Capptura en la pantalla",
    meta: {
      tipologia: ["Tipología", ["Sitio web", "Reservas en línea"]],
      industria: ["Industria", "Fotografía de estudio"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo web", "Reservas en línea"],
      ],
      entregables: [
        "Entregables",
        [
          "Sitio en su propio dominio",
          "Una página por sesión",
          "Reserva en tres pasos",
        ],
      ],
      vivo: [
        "En vivo",
        "cappturafotografia.com",
        "https://cappturafotografia.com",
      ],
    },
    challenge: {
      title: "El reto",
      body: "Capptura es el estudio de Elena Gutiérrez en Arequipa: más de diez años fotografiando familias, retratos y empresas. Una sesión de maternidad y una corporativa no se venden igual, y las mismas preguntas llegaban una y otra vez por WhatsApp. Había que darle a cada sesión su lugar y dejar la fecha a un\u00a0clic.",
    },
    sheet: {
      title: "Se elige como en una hoja de\u00a0contactos",
      body: "Cada tipo de sesión abre con su foto, su nombre en grande y dos botones: escribir o reservar en línea. Toca un cuadro para verlo de\u00a0cerca.",
      sheet: "Páginas de sesión",
      frames: {
        profile: {
          name: "Perfil profesional",
          body: "Marca personal, con sus tres paquetes y sus precios.",
          alt: "La página de perfil profesional: una mujer de traje negro con una laptop y el título Business",
        },
        maternity: {
          name: "Maternidad",
          body: "Una foto en blanco y negro ocupa toda la entrada.",
          alt: "La página de maternidad: una mujer embarazada en blanco y negro y el título Maternidad",
        },
        corporate: {
          name: "Corporativo",
          body: "Aquí el botón cambia: “Cotizar para mi empresa”.",
          alt: "La página corporativa: un hombre con lentes de seguridad frente a una excavadora y el título Corporativo",
        },
        portrait: {
          name: "Retratos",
          body: "Retrato clásico de estudio, a toda altura.",
          alt: "La página de retratos: una mujer de camisa blanca apoyada en su brazo y el título Retratos",
        },
        birthday: {
          name: "Cumpleaños",
          body: "Para celebrar de los 25 en adelante.",
          alt: "La página de cumpleaños: una mujer de traje negro y lentes con una copa y el título Cumpleaños",
        },
        pets: {
          name: "Mascotas",
          body: "“Ellos también son familia”, dice la página.",
          alt: "La página de mascotas: una mujer abraza a su perro entre globos y el título Mascotas",
        },
      },
    },
    answers: {
      title: "Lo que se preguntaba por WhatsApp ya está\u00a0escrito",
      body: "La página de perfil profesional responde antes de que alguien escriba, con la voz de\u00a0Elena.",
      items: [
        {
          question: "¿Qué incluye?",
          answer:
            "Duración, cambios de ropa y número de fotos, paquete por paquete.",
        },
        {
          question: "¿Cuánto cuesta?",
          answer: "S/\u00a0249, S/\u00a0320 o S/\u00a0449.",
        },
        {
          question: "¿Qué ropa llevo?",
          answer: "Elena envía una guía de vestuario, colores y accesorios.",
        },
        {
          question: "¿Dónde se hace?",
          answer:
            "En el estudio, en exteriores, en tu trabajo o en una locación alquilada.",
        },
      ],
      alt: "Los tres paquetes de perfil profesional con su foto: Premium S/ 449, Completo S/ 320 y Esencial S/ 249",
      altPhone:
        "El paquete Esencial en el celular: 30 minutos, vestimenta única, 5 fotos y S/ 249",
    },
    booking: {
      title: "Reservar es una página más del\u00a0sitio",
      body: "Sin salir de su dominio y sin crear una cuenta. Las capturas son de una prueba nuestra que no se\u00a0envió.",
      steps: [
        {
          title: "El servicio",
          body: "Diecinueve sesiones, cada una con su duración.",
          alt: "Primer paso de la reserva: la lista de servicios con maternidad, new born, familiar y otros",
        },
        {
          title: "El día y la hora",
          body: "La agenda del estudio, con los horarios de ese día.",
          alt: "Segundo paso: el calendario de diciembre de 2026 con el martes 29 elegido y los horarios disponibles",
        },
        {
          title: "Tus datos",
          body: "Nombre y WhatsApp. Lo demás es opcional.",
          alt: "Tercer paso: el formulario vacío para perfil profesional, martes 29 de diciembre a las 10:00",
        },
      ],
    },
    cta: {
      titulo: "¿Te hacen la misma pregunta todos los\u00a0días?",
      texto: "Ponemos la respuesta en la página y la reserva al lado.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "cappturafotografia.com está en línea sobre Bookit: el sitio y la agenda viven en el mismo dominio.",
      cifras: [
        { valor: "19", texto: "tipos de sesión que se reservan en línea" },
        { valor: "3", texto: "pasos: servicio, fecha y tus datos" },
        { valor: "1", texto: "dominio para el sitio, la reserva y el correo" },
      ],
    },
    nextTagline: "Una academia de tenis conectada a Rematch",
  },
  en: {
    titulo: "Every session has a page of its\u00a0own",
    heroeAlt:
      "Two hands hold a phone sideways with the Capptura logo on the screen",
    meta: {
      tipologia: ["Type", ["Website", "Online booking"]],
      industria: ["Industry", "Studio photography"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "Web development", "Online booking"],
      ],
      entregables: [
        "Deliverables",
        [
          "Site on its own domain",
          "One page per session",
          "Booking in three steps",
        ],
      ],
      vivo: [
        "Live",
        "cappturafotografia.com",
        "https://cappturafotografia.com",
      ],
    },
    challenge: {
      title: "The challenge",
      body: "Capptura is Elena Gutiérrez's studio in Arequipa, Peru: more than ten years photographing families, portraits and companies. A maternity session and a corporate one are not sold the same way, and the same questions kept arriving on WhatsApp. Each session needed its own place, with the date one click\u00a0away.",
    },
    sheet: {
      title: "Chosen the way you read a contact\u00a0sheet",
      body: "Each type of session opens with its photo, its name in large letters and two buttons: write, or book online. Tap a frame to see it up\u00a0close.",
      sheet: "Session pages",
      frames: {
        profile: {
          name: "Professional profile",
          body: "Personal branding, with its three packages and their prices.",
          alt: "The professional profile page: a woman in a black suit with a laptop and the title Business",
        },
        maternity: {
          name: "Maternity",
          body: "One black and white photo takes the whole opening.",
          alt: "The maternity page: a pregnant woman in black and white and the title Maternidad",
        },
        corporate: {
          name: "Corporate",
          body: "Here the button changes: “Get a quote for my company”.",
          alt: "The corporate page: a man in safety glasses in front of an excavator and the title Corporativo",
        },
        portrait: {
          name: "Portraits",
          body: "A classic studio portrait, at full height.",
          alt: "The portraits page: a woman in a white shirt leaning on her arm and the title Retratos",
        },
        birthday: {
          name: "Birthdays",
          body: "For celebrating from 25 onwards.",
          alt: "The birthday page: a woman in a black suit and sunglasses with a glass and the title Cumpleaños",
        },
        pets: {
          name: "Pets",
          body: "“They are family too”, the page says.",
          alt: "The pets page: a woman hugs her dog among balloons and the title Mascotas",
        },
      },
    },
    answers: {
      title: "What people asked on WhatsApp is already\u00a0written",
      body: "The professional profile page answers before anyone writes, in Elena's own\u00a0voice.",
      items: [
        {
          question: "What is included?",
          answer:
            "Length, outfit changes and number of photos, package by package.",
        },
        {
          question: "How much is it?",
          answer: "S/\u00a0249, S/\u00a0320 or S/\u00a0449.",
        },
        {
          question: "What do I wear?",
          answer: "Elena sends a guide to outfits, colours and accessories.",
        },
        {
          question: "Where does it happen?",
          answer:
            "At the studio, outdoors, at your workplace or in a rented location.",
        },
      ],
      alt: "The three professional profile packages with their photos: Premium S/ 449, Completo S/ 320 and Esencial S/ 249",
      altPhone:
        "The Esencial package on a phone: 30 minutes, one outfit, 5 photos and S/ 249",
    },
    booking: {
      title: "Booking is just another page of the\u00a0site",
      body: "Without leaving its domain and without creating an account. The screens are from a test of ours that was never\u00a0sent.",
      steps: [
        {
          title: "The service",
          body: "Nineteen sessions, each with its length.",
          alt: "First step of the booking: the list of services with maternity, newborn, family and others",
        },
        {
          title: "The day and time",
          body: "The studio's calendar, with that day's times.",
          alt: "Second step: the December 2026 calendar with Tuesday 29 chosen and the available times",
        },
        {
          title: "Your details",
          body: "Name and WhatsApp. The rest is optional.",
          alt: "Third step: the empty form for a professional profile session, Tuesday 29 December at 10:00",
        },
      ],
    },
    cta: {
      titulo: "Do you get the same question every\u00a0day?",
      texto: "We put the answer on the page and the booking right next to it.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "cappturafotografia.com is live on Bookit: the site and the calendar share one domain.",
      cifras: [
        { valor: "19", texto: "types of session that can be booked online" },
        { valor: "3", texto: "steps: service, date and your details" },
        { valor: "1", texto: "domain for the site, the booking and the email" },
      ],
    },
    nextTagline: "A tennis academy connected to Rematch",
  },
  pt: {
    titulo: "Cada sessão tem a sua própria\u00a0página",
    heroeAlt:
      "Duas mãos seguram um celular na horizontal com o logotipo da Capptura na tela",
    meta: {
      tipologia: ["Tipologia", ["Site", "Reservas online"]],
      industria: ["Setor", "Fotografia de estúdio"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento web", "Reservas online"],
      ],
      entregables: [
        "Entregáveis",
        [
          "Site no seu próprio domínio",
          "Uma página por sessão",
          "Reserva em três passos",
        ],
      ],
      vivo: [
        "No ar",
        "cappturafotografia.com",
        "https://cappturafotografia.com",
      ],
    },
    challenge: {
      title: "O desafio",
      body: "A Capptura é o estúdio de Elena Gutiérrez em Arequipa, no Peru: mais de dez anos fotografando famílias, retratos e empresas. Uma sessão de maternidade e uma corporativa não se vendem do mesmo jeito, e as mesmas perguntas chegavam sempre pelo WhatsApp. Era preciso dar a cada sessão o seu lugar e deixar a data a um\u00a0clique.",
    },
    sheet: {
      title: "Escolhe-se como em uma folha de\u00a0contato",
      body: "Cada tipo de sessão abre com a sua foto, o nome em letras grandes e dois botões: escrever ou reservar online. Toque em um quadro para vê-lo de\u00a0perto.",
      sheet: "Páginas de sessão",
      frames: {
        profile: {
          name: "Perfil profissional",
          body: "Marca pessoal, com os três pacotes e seus preços.",
          alt: "A página de perfil profissional: uma mulher de terno preto com um laptop e o título Business",
        },
        maternity: {
          name: "Maternidade",
          body: "Uma foto em preto e branco ocupa toda a abertura.",
          alt: "A página de maternidade: uma mulher grávida em preto e branco e o título Maternidad",
        },
        corporate: {
          name: "Corporativo",
          body: "Aqui o botão muda: “Pedir orçamento para a minha empresa”.",
          alt: "A página corporativa: um homem com óculos de segurança diante de uma escavadeira e o título Corporativo",
        },
        portrait: {
          name: "Retratos",
          body: "Retrato clássico de estúdio, em toda a altura.",
          alt: "A página de retratos: uma mulher de camisa branca apoiada no braço e o título Retratos",
        },
        birthday: {
          name: "Aniversários",
          body: "Para comemorar dos 25 em diante.",
          alt: "A página de aniversários: uma mulher de terno preto e óculos com uma taça e o título Cumpleaños",
        },
        pets: {
          name: "Pets",
          body: "“Eles também são família”, diz a página.",
          alt: "A página de pets: uma mulher abraça o seu cachorro entre balões e o título Mascotas",
        },
      },
    },
    answers: {
      title: "O que perguntavam no WhatsApp já está\u00a0escrito",
      body: "A página de perfil profissional responde antes que alguém escreva, com a voz da\u00a0Elena.",
      items: [
        {
          question: "O que inclui?",
          answer:
            "Duração, trocas de roupa e número de fotos, pacote por pacote.",
        },
        {
          question: "Quanto custa?",
          answer: "S/\u00a0249, S/\u00a0320 ou S/\u00a0449.",
        },
        {
          question: "Que roupa eu levo?",
          answer: "A Elena envia um guia de roupas, cores e acessórios.",
        },
        {
          question: "Onde é feita?",
          answer:
            "No estúdio, ao ar livre, no seu trabalho ou em uma locação alugada.",
        },
      ],
      alt: "Os três pacotes de perfil profissional com a sua foto: Premium S/ 449, Completo S/ 320 e Esencial S/ 249",
      altPhone:
        "O pacote Esencial no celular: 30 minutos, uma roupa, 5 fotos e S/ 249",
    },
    booking: {
      title: "Reservar é mais uma página do\u00a0site",
      body: "Sem sair do seu domínio e sem criar uma conta. As telas são de um teste nosso que não foi\u00a0enviado.",
      steps: [
        {
          title: "O serviço",
          body: "Dezenove sessões, cada uma com a sua duração.",
          alt: "Primeiro passo da reserva: a lista de serviços com maternidade, newborn, família e outros",
        },
        {
          title: "O dia e a hora",
          body: "A agenda do estúdio, com os horários daquele dia.",
          alt: "Segundo passo: o calendário de dezembro de 2026 com a terça-feira 29 escolhida e os horários disponíveis",
        },
        {
          title: "Os seus dados",
          body: "Nome e WhatsApp. O resto é opcional.",
          alt: "Terceiro passo: o formulário vazio para perfil profissional, terça-feira 29 de dezembro às 10:00",
        },
      ],
    },
    cta: {
      titulo: "Fazem a mesma pergunta todos os\u00a0dias?",
      texto: "Colocamos a resposta na página e a reserva ao lado.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "cappturafotografia.com está no ar sobre o Bookit: o site e a agenda vivem no mesmo domínio.",
      cifras: [
        { valor: "19", texto: "tipos de sessão que se reservam online" },
        { valor: "3", texto: "passos: serviço, data e os seus dados" },
        { valor: "1", texto: "domínio para o site, a reserva e o e-mail" },
      ],
    },
    nextTagline: "Uma academia de tênis conectada ao Rematch",
  },
};
