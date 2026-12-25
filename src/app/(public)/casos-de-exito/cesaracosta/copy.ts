import type { CaseProductoProps } from "~/components/axium/case-producto/case-producto";
import type { StoryLang } from "~/components/axium/case-story/case-story";
import type { AgeToWeekCopy } from "./AgeToWeek";

type Block = { title: string; body: string };
export type PageId = "week" | "plans" | "private" | "shop";

export type Copy = {
  titulo: string;
  heroeAlt: string;
  meta: CaseProductoProps["meta"];
  challenge: Block;
  ages: AgeToWeekCopy;
  pages: Block & { items: Record<PageId, Block & { alt: string }> };
  onePlace: Block & {
    items: { panel: string; site: string }[];
    quote: string;
    role: string;
  };
  cta: CaseProductoProps["cta"];
  resultado: CaseProductoProps["resultado"];
  nextTagline: string;
};

export const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Cada edad, su grupo y su\u00a0hora",
    heroeAlt:
      "La portada de la Academia César Acosta en un monitor: tres jugadores en la cancha y el título Academia de tenis para todas las edades",
    meta: {
      tipologia: ["Tipología", ["Sitio web", "Tienda virtual"]],
      industria: ["Industria", "Academia de tenis"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        ["Diseño UX/UI", "Desarrollo web", "Integración con Rematch"],
      ],
      entregables: [
        "Entregables",
        ["Sitio de la academia", "Horarios por sede", "Tienda con stock"],
      ],
      vivo: [
        "En vivo",
        "academiacesaracosta.com",
        "https://academiacesaracosta.com",
      ],
    },
    challenge: {
      title: "El reto",
      body: "La academia enseña tenis en dos clubes de Surco, en Lima, desde los tres años hasta adultos que compiten. Quien escribe pregunta siempre lo mismo: qué grupo le toca, a qué hora y cuánto cuesta. La web tenía que responder las tres cosas sin que nadie la actualice a\u00a0mano.",
    },
    ages: {
      title: "¿Qué edad tiene quien va a\u00a0jugar?",
      body: "Con ese dato la web ya sabe el resto: el grupo, los días y las\u00a0horas.",
      years: "años",
      adults: "Adultos",
      groups: {
        baby: {
          name: "Baby Tenis",
          body: "Lunes a sábado a las 3. El primer contacto con la raqueta, jugando.",
        },
        kids: {
          name: "Niños de 5 a 12",
          body: "Lunes a viernes a las 4 y a las 5. Golpes básicos y primeras situaciones de juego.",
        },
        adults: {
          name: "Dos grupos de adultos",
          body: "Lunes a viernes a las 7, 8 y 9: principiantes, e intermedio y competitivo.",
        },
      },
      days: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
      week: "La semana de clases en Master Cup, de 3 a 9 de la noche, con las horas del grupo elegido encendidas",
      note: "Horarios publicados de la sede Master Cup, diciembre de 2026. Club El Polo tiene los\u00a0suyos.",
    },
    pages: {
      title: "De la duda a la\u00a0inscripción",
      body: "Cada página cierra una pregunta y deja el botón de WhatsApp al\u00a0final.",
      items: {
        week: {
          title: "¿A qué hora entrena?",
          body: "La semana del grupo, con el día de hoy marcado.",
          alt: "La ficha de Adultos Principiantes en el celular: 60 minutos, sede Master Cup y la tabla de lunes a viernes a las 7, 8 y 9",
        },
        plans: {
          title: "¿Cuánto cuesta al mes?",
          body: "Cinco planes, de S/\u00a0170 a S/\u00a0850, según las veces por semana.",
          alt: "Los cinco planes con su precio: Inicial S/ 170, Constante S/ 320, Intensivo S/ 460, Más Elegido S/ 600 y Alto Rendimiento S/ 850",
        },
        private: {
          title: "¿Y una clase particular?",
          body: "El precio por hora, para uno o para dos.",
          alt: "La tabla de precios por hora de las clases particulares: de S/ 98 a S/ 118",
        },
        shop: {
          title: "¿Con qué raqueta?",
          body: "La tienda Wilson de la academia, con su precio y su stock.",
          alt: "La tienda en el celular con cuatro raquetas Wilson y sus precios",
        },
      },
    },
    onePlace: {
      title: "La web no se edita\u00a0aparte",
      body: "La academia trabaja en Rematch, nuestra plataforma para clubes. La web toma de ahí lo que\u00a0publica.",
      items: [
        {
          panel: "Cambia un horario en el panel",
          site: "Se mueve la tabla de la semana.",
        },
        {
          panel: "Sube el precio de un plan",
          site: "Cambia en la ficha de cada grupo.",
        },
        { panel: "Se agota una raqueta", site: "La tienda deja de venderla." },
        {
          panel: "Abre un grupo nuevo",
          site: "Aparece con su sede y sus días.",
        },
      ],
      quote:
        "“Llevábamos horarios, asistencias y pagos entre cuadernos y chats. Ahora cada profesor ve sus clases, los alumnos pagan en línea y la tienda de la academia está en el mismo lugar.”",
      role: "Director de la academia, sobre Rematch",
    },
    cta: {
      titulo: "¿Tu web dice lo mismo que tu\u00a0agenda?",
      texto: "La conectamos al sistema donde ya trabajas.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto: "academiacesaracosta.com está en línea y se alimenta de Rematch.",
      cifras: [
        { valor: "6", texto: "grupos publicados, con días, horas y planes" },
        { valor: "2", texto: "sedes, cada una con su propio horario" },
        { valor: "15", texto: "productos Wilson en la tienda" },
      ],
    },
    nextTagline: "Tus finanzas en tres pasos, sin crear cuenta",
  },
  en: {
    titulo: "Every age, its group and its\u00a0hour",
    heroeAlt:
      "The Academia César Acosta home page on a monitor: three players on the court and the title Academia de tenis para todas las edades",
    meta: {
      tipologia: ["Type", ["Website", "Online store"]],
      industria: ["Industry", "Tennis academy"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        ["UX/UI design", "Web development", "Rematch integration"],
      ],
      entregables: [
        "Deliverables",
        ["The academy site", "Timetables per venue", "Store with stock"],
      ],
      vivo: [
        "Live",
        "academiacesaracosta.com",
        "https://academiacesaracosta.com",
      ],
    },
    challenge: {
      title: "The challenge",
      body: "The academy teaches tennis at two clubs in Surco, Lima, from three-year-olds to adults who compete. People who write always ask the same things: which group, at what time and how much. The site had to answer all three without anyone updating it by\u00a0hand.",
    },
    ages: {
      title: "How old is the\u00a0player?",
      body: "With that, the site already knows the rest: the group, the days and the\u00a0hours.",
      years: "years old",
      adults: "Adults",
      groups: {
        baby: {
          name: "Baby Tenis",
          body: "Monday to Saturday at 3. The first contact with a racket, through play.",
        },
        kids: {
          name: "Children from 5 to 12",
          body: "Monday to Friday at 4 and at 5. Basic strokes and the first match situations.",
        },
        adults: {
          name: "Two groups for adults",
          body: "Monday to Friday at 7, 8 and 9: beginners, and intermediate to competitive.",
        },
      },
      days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      week: "The week of classes at Master Cup, from 3 to 9 in the evening, with the hours of the chosen group lit up",
      note: "Published timetable of the Master Cup venue, December 2026. Club El Polo has its\u00a0own.",
    },
    pages: {
      title: "From the question to signing\u00a0up",
      body: "Each page closes one question and leaves the WhatsApp button at the\u00a0end.",
      items: {
        week: {
          title: "What time is training?",
          body: "The week of the group, with today marked.",
          alt: "The page of the adult beginners group on a phone: 60 minutes, Master Cup venue and the table from Monday to Friday at 7, 8 and 9",
        },
        plans: {
          title: "How much is it per month?",
          body: "Five plans, from S/\u00a0170 to S/\u00a0850, by times per week.",
          alt: "The five plans with their price: Inicial S/ 170, Constante S/ 320, Intensivo S/ 460, Más Elegido S/ 600 and Alto Rendimiento S/ 850",
        },
        private: {
          title: "And a private lesson?",
          body: "The price per hour, for one or for two.",
          alt: "The hourly price table of private lessons: from S/ 98 to S/ 118",
        },
        shop: {
          title: "With which racket?",
          body: "The academy's Wilson store, with price and stock.",
          alt: "The store on a phone with four Wilson rackets and their prices",
        },
      },
    },
    onePlace: {
      title: "The site is not edited\u00a0separately",
      body: "The academy works in Rematch, our platform for clubs. The site takes what it publishes from\u00a0there.",
      items: [
        {
          panel: "A timetable changes in the panel",
          site: "The table of the week moves.",
        },
        {
          panel: "The price of a plan goes up",
          site: "It changes on the page of every group.",
        },
        { panel: "A racket sells out", site: "The store stops selling it." },
        {
          panel: "A new group opens",
          site: "It appears with its venue and days.",
        },
      ],
      quote:
        "“We kept schedules, attendance and payments across notebooks and chats. Now every coach sees their classes, students pay online and the academy shop is in the same place.”",
      role: "Director of the academy, about Rematch",
    },
    cta: {
      titulo: "Does your site say the same as your\u00a0calendar?",
      texto: "We connect it to the system you already work in.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto: "academiacesaracosta.com is live and runs on the data in Rematch.",
      cifras: [
        { valor: "6", texto: "published groups, with days, hours and plans" },
        { valor: "2", texto: "venues, each with its own timetable" },
        { valor: "15", texto: "Wilson products in the store" },
      ],
    },
    nextTagline: "Your finances in three steps, no account needed",
  },
  pt: {
    titulo: "Cada idade, seu grupo e sua\u00a0hora",
    heroeAlt:
      "A página inicial da Academia César Acosta em um monitor: três jogadores na quadra e o título Academia de tenis para todas las edades",
    meta: {
      tipologia: ["Tipologia", ["Site", "Loja virtual"]],
      industria: ["Setor", "Academia de tênis"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        ["Design UX/UI", "Desenvolvimento web", "Integração com o Rematch"],
      ],
      entregables: [
        "Entregáveis",
        ["Site da academia", "Horários por sede", "Loja com estoque"],
      ],
      vivo: [
        "No ar",
        "academiacesaracosta.com",
        "https://academiacesaracosta.com",
      ],
    },
    challenge: {
      title: "O desafio",
      body: "A academia ensina tênis em dois clubes de Surco, em Lima, dos três anos até adultos que competem. Quem escreve pergunta sempre o mesmo: qual é o grupo, a que horas e quanto custa. O site tinha que responder às três coisas sem que ninguém o atualize à\u00a0mão.",
    },
    ages: {
      title: "Qual é a idade de quem vai\u00a0jogar?",
      body: "Com esse dado o site já sabe o resto: o grupo, os dias e as\u00a0horas.",
      years: "anos",
      adults: "Adultos",
      groups: {
        baby: {
          name: "Baby Tenis",
          body: "Segunda a sábado às 3. O primeiro contato com a raquete, brincando.",
        },
        kids: {
          name: "Crianças de 5 a 12",
          body: "Segunda a sexta às 4 e às 5. Golpes básicos e as primeiras situações de jogo.",
        },
        adults: {
          name: "Dois grupos de adultos",
          body: "Segunda a sexta às 7, 8 e 9: iniciantes, e intermediário e competitivo.",
        },
      },
      days: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
      week: "A semana de aulas no Master Cup, das 3 às 9 da noite, com as horas do grupo escolhido acesas",
      note: "Horários publicados da sede Master Cup, dezembro de 2026. O Club El Polo tem os\u00a0seus.",
    },
    pages: {
      title: "Da dúvida à\u00a0inscrição",
      body: "Cada página encerra uma pergunta e deixa o botão do WhatsApp no\u00a0final.",
      items: {
        week: {
          title: "A que horas treina?",
          body: "A semana do grupo, com o dia de hoje marcado.",
          alt: "A ficha de adultos iniciantes no celular: 60 minutos, sede Master Cup e a tabela de segunda a sexta às 7, 8 e 9",
        },
        plans: {
          title: "Quanto custa por mês?",
          body: "Cinco planos, de S/\u00a0170 a S/\u00a0850, conforme as vezes por semana.",
          alt: "Os cinco planos com o seu preço: Inicial S/ 170, Constante S/ 320, Intensivo S/ 460, Más Elegido S/ 600 e Alto Rendimiento S/ 850",
        },
        private: {
          title: "E uma aula particular?",
          body: "O preço por hora, para um ou para dois.",
          alt: "A tabela de preços por hora das aulas particulares: de S/ 98 a S/ 118",
        },
        shop: {
          title: "Com qual raquete?",
          body: "A loja Wilson da academia, com preço e estoque.",
          alt: "A loja no celular com quatro raquetes Wilson e seus preços",
        },
      },
    },
    onePlace: {
      title: "O site não é editado à\u00a0parte",
      body: "A academia trabalha no Rematch, a nossa plataforma para clubes. O site pega de lá o que\u00a0publica.",
      items: [
        {
          panel: "Muda um horário no painel",
          site: "A tabela da semana se move.",
        },
        {
          panel: "Sobe o preço de um plano",
          site: "Muda na ficha de cada grupo.",
        },
        { panel: "Acaba uma raquete", site: "A loja deixa de vendê-la." },
        {
          panel: "Abre um grupo novo",
          site: "Aparece com a sua sede e os seus dias.",
        },
      ],
      quote:
        "“Levávamos horários, presenças e pagamentos entre cadernos e chats. Agora cada professor vê suas aulas, os alunos pagam online e a loja da academia está no mesmo lugar.”",
      role: "Diretor da academia, sobre o Rematch",
    },
    cta: {
      titulo: "O seu site diz o mesmo que a sua\u00a0agenda?",
      texto: "Nós o conectamos ao sistema em que você já trabalha.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto: "academiacesaracosta.com está no ar e se alimenta do Rematch.",
      cifras: [
        { valor: "6", texto: "grupos publicados, com dias, horas e planos" },
        { valor: "2", texto: "sedes, cada uma com o seu próprio horário" },
        { valor: "15", texto: "produtos Wilson na loja" },
      ],
    },
    nextTagline: "Suas finanças em três passos, sem criar conta",
  },
};
