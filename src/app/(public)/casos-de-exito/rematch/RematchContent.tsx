"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Aparece,
  CaseProducto,
  type CaseProductoProps,
  VideoConSonido,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseScene,
  CaseStrip,
  PageTour,
  SceneImage,
  SceneStep,
  SceneText,
  SwapOnView,
} from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Rematch, second version of the page (2026-12-24). It tells one booking from start to end instead of listing
 * the product, following GUIA-WORKS.md (skill portafolio-axium). About half as long as the first version.
 *
 * Where every picture comes from:
 *  - Interface: real captures. The two websites, live; the panel, the bookings and the tournament, from the
 *    repository running locally with an invented club, players and phone numbers. Nothing here is a real client.
 *  - People and places: stock photos (Unsplash), never generated and never presented as clients. Alexander,
 *    2026-12-24: «no me gusta que nuestros mockups se vean como IA… a veces es mejor usar fotos de stock».
 *  - Brand: the manual that was delivered (April 2026), as it is.
 *  - Quote: word for word from the testimonials of rematch.pe.
 *  - Figures: counted in the code (prisma/schema.prisma): 8 values in `TournamentFormat`, 5 scoreboards by
 *    sport, and `FieldOccupancy` as the only calendar.
 * Sources, crops and scripts: .claude/skills/portafolio-axium/CASO-REMATCH.md.
 */

const IMG = "/images/proyects/rematch";

/** Colours of the client's manual, only for the pieces of its brand. The page itself sits on its ink, darker. */
const NIGHT = "#000E17";
const CLIENT_COLORS = {
  "--client-accent": "#B4DF00",
  "--client-ink": "#001D30",
} as CSSProperties;

type Step = { title: string; body: string; alt: string };
type StepKey = "pick" | "confirm" | "calendar" | "payment" | "cash" | "video";

type Copy = Pick<CaseProductoProps, "titulo" | "meta" | "cta" | "resultado"> & {
  heroeAlt: string;
  challenge: { title: string; body: string };
  scene: {
    label: string;
    title: string;
    body: string;
    clubTitle: string;
    clubBody: string;
    steps: Record<StepKey, Step>;
    play: string;
  };
  doors: { title: string; body: string; club: Step; player: Step };
  tournaments: {
    title: string;
    body: string;
    liveAlts: [string, string, string];
    stripLabel: string;
    formats: [Step, Step, Step, Step];
  };
  academy: { title: string; body: string; photoAlt: string; listAlt: string };
  brand: {
    title: string;
    body: string;
    alts: Record<"building" | "mug" | "logo" | "social", string>;
  };
  cita: NonNullable<CaseProductoProps["cita"]>;
  nextTagline: string;
};

const CITA = {
  nombre: "César Acosta",
  iniciales: "CA",
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo: "Una plataforma para clubes deportivos, construida desde cero",
    heroeAlt:
      "Un celular con rematch.pe apoyado en el césped azul de una pista de pádel, con la sombra de la reja al atardecer",
    meta: {
      tipologia: ["Tipología", ["Web app", "Panel de gestión", "Sitio web"]],
      industria: ["Industria", "Deporte · SaaS propio"],
      anio: ["Año", "2026"],
      servicios: [
        "Servicios",
        [
          "Naming",
          "Identidad de marca",
          "Sistema de íconos",
          "Diseño de producto",
          "Desarrollo web",
          "Plataforma SaaS",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "Manual de marca",
          "Línea gráfica",
          "29 íconos",
          "rematch.pe",
          "live.rematch.pe",
          "Panel del club",
        ],
      ],
      vivo: ["En vivo", "rematch.pe", "https://rematch.pe"],
    },
    challenge: {
      title: "El reto",
      body: "Los clubes llevaban las reservas por WhatsApp, las clases en hojas de cálculo y los torneos en papel. Había que juntar todo en un solo calendario: que el dueño lo maneje sin capacitación y que el jugador reserve y pague desde el celular.",
    },
    scene: {
      label: "Una reserva en cinco pasos, del celular a la caja del club",
      title: "Una reserva, de punta a punta",
      body: "Lucía quiere jugar el martes a las siete. Esto pasa desde que elige la hora hasta que el club cierra su caja, con las pantallas reales y un club de demostración.",
      clubTitle: "Del otro lado, el club",
      clubBody: "Nadie copia nada a mano: la reserva ya está en el panel.",
      steps: {
        pick: {
          title: "Elige la hora",
          body: "Ve qué está libre y toca las 19:00.",
          alt: "live.rematch.pe en el celular: las horas de la Cancha 2 para el martes 29, con las 19:00 elegidas y las ocupadas tachadas",
        },
        confirm: {
          title: "Confirma",
          body: "Cuándo, dónde y cuánto, antes de reservar.",
          alt: "El resumen del pedido: Cancha 2, 29 de diciembre de 19:00 a 20:00, total S/ 80.00 y el botón Confirmar y reservar",
        },
        calendar: {
          title: "Aparece en la agenda",
          body: "Entra como pendiente y queda confirmada con el pago.",
          alt: "La agenda del club por canchas y horas, con la reserva de Lucía Ferrer confirmada en la Cancha 2",
        },
        payment: {
          title: "El club verifica el pago",
          body: "Un toque y pasa de pendiente a pagado.",
          alt: "La lista de pagos del panel, con los S/ 80.00 de Lucía Ferrer como pagados",
        },
        cash: {
          title: "La caja se actualiza sola",
          body: "Los S/ 80 de la cancha ya suman en el día.",
          alt: "La caja del día en el panel, con S/ 1200.00 de entradas",
        },
        video: {
          title: "Todo el recorrido en 45 segundos",
          body: "El video que hicimos para sus redes, con voz.",
          alt: "Video de 45 segundos de Rematch: una reserva de cancha desde el celular, la hora que se tacha para los demás, el pago verificado y la caja del día",
        },
      },
      play: "Ver el video",
    },
    doors: {
      title: "Dos puertas, un mismo sistema",
      body: "El club y el jugador entran por webs distintas, cada una con lo suyo. Detrás están el mismo código y el mismo calendario.",
      club: {
        title: "rematch.pe, para el club",
        body: "Agenda, cobros, academia, torneos y tienda.",
        alt: "La portada de rematch.pe y sus secciones, recorriéndose de arriba abajo",
      },
      player: {
        title: "live.rematch.pe, para el jugador",
        body: "Busca cancha, se inscribe y sigue su partido.",
        alt: "La portada de live.rematch.pe en el celular, recorriéndose de arriba abajo",
      },
    },
    tournaments: {
      title: "Ocho formatos de torneo y un marcador en vivo",
      body: "El organizador elige cómo se juega y el sistema arma las llaves, los grupos y la tabla. El marcador se carga desde la mesa y el público lo sigue desde el celular.",
      liveAlts: [
        "Marcador en vivo: Benavides y Ortiz, un set por lado, tercer set 9 a 7",
        "Marcador en vivo: Olaya gana 2 sets a 1 a Rosales, cuarto set 6 a 8",
        "Marcador en vivo de dobles mixto: segundo set 4 a 3",
      ],
      stripLabel: "Cuatro de los ocho formatos de torneo",
      formats: [
        {
          title: "Llave directa",
          body: "Pierdes y sales. Los pases libres se asignan solos.",
          alt: "Cuadro de eliminación directa con la prellave y los cuartos de final",
        },
        {
          title: "Doble eliminación",
          body: "Quien pierde una vez sigue en la llave de perdedores.",
          alt: "Cuadro de doble eliminación: la llave de ganadores y la de perdedores",
        },
        {
          title: "Grupos y llave",
          body: "Todos juegan en su serie y los mejores pasan a la llave.",
          alt: "Tres series con sus resultados cruzados, puntos y posiciones",
        },
        {
          title: "Sistema suizo",
          body: "Cada ronda cruza a rivales con puntaje parecido.",
          alt: "La tabla del sistema suizo con doce jugadores",
        },
      ],
    },
    academy: {
      title: "La academia, en el mismo lugar",
      body: "Cada alumno con su plan, sus clases y su próximo pago.",
      photoAlt:
        "Un profesor de tenis, de espaldas, dirige la práctica de una alumna junto a un cesto de pelotas",
      listAlt:
        "La lista de alumnos de la academia, con su plan y su pago al día",
    },
    brand: {
      title: "Una marca que habla del juego",
      body: "Se llamaba Reservo, que nombraba el trámite. Lo rebautizamos Rematch: la revancha, el partido que se juega otra vez. Diseñamos el logotipo, la paleta, 29 íconos y el manual que lleva la marca del celular a la fachada.",
      alts: {
        building:
          "Maqueta del logotipo de Rematch en relieve sobre la fachada de vidrio de un edificio",
        mug: "Maqueta de una taza con el logotipo secundario de Rematch",
        logo: "Página del manual de marca: el logotipo principal, el secundario y el ícono sobre lima",
        social:
          "Tres posts de Instagram de la línea gráfica de Rematch, con deportistas y la marca en lima",
      },
    },
    cita: {
      ...CITA,
      texto:
        "«Llevábamos horarios, asistencias y pagos entre cuadernos y chats. Ahora cada profesor ve sus clases, los alumnos pagan en línea y la tienda de la academia está en el mismo lugar.»",
      cargo: "Director · Academia César Acosta",
    },
    cta: {
      titulo: "¿Tienes un producto en mente?",
      texto:
        "Lo diseñamos y lo construimos contigo, de la primera pantalla a producción, como hicimos con Rematch.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "Rematch está en producción en rematch.pe y live.rematch.pe. Clubes, academias y organizadores reservan, cobran y llevan sus torneos en un solo panel, y los jugadores siguen cada partido desde el celular.",
      cifras: [
        {
          valor: "8",
          texto: "formatos de torneo, de la fase de grupos al sistema suizo",
        },
        {
          valor: "5",
          texto:
            "deportes con marcador propio: tenis de mesa, tenis, fútbol, vóley y básquet",
        },
        {
          valor: "1",
          texto: "calendario para reservas, clases, partidos de liga y torneos",
        },
      ],
    },
    nextTagline: "La plataforma de cursos para academias e instituciones",
  },
  en: {
    titulo: "A platform for sports clubs, built from the ground up",
    heroeAlt:
      "A phone showing rematch.pe resting on the blue turf of a padel court, with the fence shadow at sunset",
    meta: {
      tipologia: ["Typology", ["Web app", "Admin panel", "Website"]],
      industria: ["Industry", "Sports · In-house SaaS"],
      anio: ["Year", "2026"],
      servicios: [
        "Services",
        [
          "Naming",
          "Brand identity",
          "Icon system",
          "Product design",
          "Web development",
          "SaaS platform",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "Brand manual",
          "Graphic line",
          "29 icons",
          "rematch.pe",
          "live.rematch.pe",
          "Club panel",
        ],
      ],
      vivo: ["Live", "rematch.pe", "https://rematch.pe"],
    },
    challenge: {
      title: "The challenge",
      body: "Clubs ran bookings over WhatsApp, classes in spreadsheets and tournaments on paper. It all had to live in one calendar: easy enough for an owner to run without training, and for a player to book and pay from a phone.",
    },
    scene: {
      label: "A booking in five steps, from the phone to the club's cash book",
      title: "One booking, end to end",
      body: "Lucía wants to play on Tuesday at seven. This is what happens between picking the hour and the club closing its day, with the real screens (in Spanish) and a demo club.",
      clubTitle: "On the other side, the club",
      clubBody:
        "Nobody copies anything by hand: the booking is already in the panel.",
      steps: {
        pick: {
          title: "She picks the hour",
          body: "She sees what is free and taps 19:00.",
          alt: "live.rematch.pe on a phone: the hours of Court 2 for Tuesday 29, with 19:00 selected and the taken ones crossed out",
        },
        confirm: {
          title: "She confirms",
          body: "When, where and how much, before booking.",
          alt: "The order summary: Court 2, December 29 from 19:00 to 20:00, total S/ 80.00 and the confirm button",
        },
        calendar: {
          title: "It shows up in the calendar",
          body: "It comes in as pending and is confirmed with the payment.",
          alt: "The club's calendar by court and hour, with Lucía Ferrer's booking confirmed on Court 2",
        },
        payment: {
          title: "The club verifies the payment",
          body: "One tap takes it from pending to paid.",
          alt: "The payments list in the panel, with Lucía Ferrer's S/ 80.00 marked as paid",
        },
        cash: {
          title: "The cash book updates itself",
          body: "The court's 80 soles already count in the day.",
          alt: "The day's cash book in the panel, with S/ 1200.00 in",
        },
        video: {
          title: "The whole trip in 45 seconds",
          body: "The video we made for its social channels, in Spanish.",
          alt: "45-second Rematch video: a court booking from a phone, the hour marked as taken for everyone else, the verified payment and the day's cash book",
        },
      },
      play: "Watch the video",
    },
    doors: {
      title: "Two doors, one system",
      body: "Clubs and players come in through different websites, each with what they need. Behind both sit the same code and the same calendar.",
      club: {
        title: "rematch.pe, for the club",
        body: "Calendar, payments, academy, tournaments and shop.",
        alt: "The rematch.pe home page and its sections, scrolling from top to bottom",
      },
      player: {
        title: "live.rematch.pe, for the player",
        body: "Find a court, sign up and follow a match.",
        alt: "The live.rematch.pe home page on a phone, scrolling from top to bottom",
      },
    },
    tournaments: {
      title: "Eight tournament formats and a live scoreboard",
      body: "The organizer chooses how it is played and the system builds the brackets, the groups and the standings. Scores are entered at the table and the crowd follows them from their phones.",
      liveAlts: [
        "Live score: Benavides and Ortiz, one set each, third set 9 to 7",
        "Live score: Olaya leads Rosales 2 sets to 1, fourth set 6 to 8",
        "Live score in mixed doubles: second set 4 to 3",
      ],
      stripLabel: "Four of the eight tournament formats",
      formats: [
        {
          title: "Single elimination",
          body: "Lose and you are out. Byes are assigned automatically.",
          alt: "Single elimination bracket with the first round and the quarterfinals",
        },
        {
          title: "Double elimination",
          body: "Lose once and you carry on in the losers' bracket.",
          alt: "Double elimination: the winners' bracket and the losers' bracket",
        },
        {
          title: "Groups and bracket",
          body: "Everyone plays in a group and the best move on.",
          alt: "Three groups with their crossed results, points and positions",
        },
        {
          title: "Swiss system",
          body: "Each round pairs rivals with similar scores.",
          alt: "The Swiss system table with twelve players",
        },
      ],
    },
    academy: {
      title: "The academy, in the same place",
      body: "Every student with their plan, their classes and their next payment.",
      photoAlt:
        "A tennis coach, seen from behind, leads a student's practice next to a basket of balls",
      listAlt:
        "The academy's student list, with each plan and its payment status",
    },
    brand: {
      title: "A brand that speaks about the game",
      body: "It was called Reservo, which named the chore. We renamed it Rematch: the second match, the game played again. We designed the logo, the palette, 29 icons and the manual that takes the brand from the phone to the building.",
      alts: {
        building:
          "Mockup of the Rematch logo in relief on the glass front of a building",
        mug: "Mockup of a mug with the secondary Rematch logo",
        logo: "Brand manual page: the primary logo, the secondary logo and the icon on lime",
        social:
          "Three Instagram posts from Rematch's graphic line, with athletes and the brand in lime",
      },
    },
    cita: {
      ...CITA,
      texto:
        "“We kept schedules, attendance and payments across notebooks and chats. Now every coach sees their classes, students pay online and the academy shop is in the same place.”",
      cargo: "Director · César Acosta Academy",
    },
    cta: {
      titulo: "Have a product in mind?",
      texto:
        "We design and build it with you, from the first screen to production, just like we did with Rematch.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "Rematch is live at rematch.pe and live.rematch.pe. Clubs, academies and organisers book, collect and run their tournaments from one panel, and players follow every match from their phones.",
      cifras: [
        {
          valor: "8",
          texto: "tournament formats, from group stages to the Swiss system",
        },
        {
          valor: "5",
          texto:
            "sports with their own scoreboard: table tennis, tennis, football, volleyball and basketball",
        },
        {
          valor: "1",
          texto:
            "calendar for bookings, classes, league matches and tournaments",
        },
      ],
    },
    nextTagline: "The course platform for academies and institutions",
  },
  pt: {
    titulo: "Uma plataforma para clubes esportivos, construída do zero",
    heroeAlt:
      "Um celular com o rematch.pe apoiado na grama azul de uma quadra de padel, com a sombra da grade ao entardecer",
    meta: {
      tipologia: ["Tipologia", ["Web app", "Painel de gestão", "Site"]],
      industria: ["Setor", "Esporte · SaaS próprio"],
      anio: ["Ano", "2026"],
      servicios: [
        "Serviços",
        [
          "Naming",
          "Identidade de marca",
          "Sistema de ícones",
          "Design de produto",
          "Desenvolvimento web",
          "Plataforma SaaS",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "Manual de marca",
          "Linha gráfica",
          "29 ícones",
          "rematch.pe",
          "live.rematch.pe",
          "Painel do clube",
        ],
      ],
      vivo: ["Ao vivo", "rematch.pe", "https://rematch.pe"],
    },
    challenge: {
      title: "O desafio",
      body: "Os clubes faziam as reservas pelo WhatsApp, as aulas em planilhas e os torneios no papel. Era preciso juntar tudo em um só calendário: que o dono usasse sem treinamento e que o jogador reservasse e pagasse pelo celular.",
    },
    scene: {
      label: "Uma reserva em cinco passos, do celular ao caixa do clube",
      title: "Uma reserva, de ponta a ponta",
      body: "Lucía quer jogar na terça às sete. É isto que acontece desde a escolha do horário até o clube fechar o caixa, com as telas reais (em espanhol) e um clube de demonstração.",
      clubTitle: "Do outro lado, o clube",
      clubBody: "Ninguém copia nada à mão: a reserva já está no painel.",
      steps: {
        pick: {
          title: "Escolhe o horário",
          body: "Vê o que está livre e toca nas 19:00.",
          alt: "live.rematch.pe no celular: os horários da Quadra 2 para terça, dia 29, com as 19:00 escolhidas e os ocupados riscados",
        },
        confirm: {
          title: "Confirma",
          body: "Quando, onde e quanto, antes de reservar.",
          alt: "O resumo do pedido: Quadra 2, 29 de dezembro das 19:00 às 20:00, total S/ 80.00 e o botão de confirmar",
        },
        calendar: {
          title: "Aparece na agenda",
          body: "Entra como pendente e é confirmada com o pagamento.",
          alt: "A agenda do clube por quadras e horários, com a reserva de Lucía Ferrer confirmada na Quadra 2",
        },
        payment: {
          title: "O clube verifica o pagamento",
          body: "Um toque e passa de pendente a pago.",
          alt: "A lista de pagamentos do painel, com os S/ 80.00 de Lucía Ferrer como pagos",
        },
        cash: {
          title: "O caixa se atualiza sozinho",
          body: "Os 80 soles da quadra já somam no dia.",
          alt: "O caixa do dia no painel, com S/ 1200.00 de entradas",
        },
        video: {
          title: "Todo o percurso em 45 segundos",
          body: "O vídeo que fizemos para as suas redes, em espanhol.",
          alt: "Vídeo de 45 segundos do Rematch: uma reserva de quadra pelo celular, o horário riscado para os demais, o pagamento confirmado e o caixa do dia",
        },
      },
      play: "Ver o vídeo",
    },
    doors: {
      title: "Duas portas, um mesmo sistema",
      body: "O clube e o jogador entram por sites diferentes, cada um com o que precisa. Por trás estão o mesmo código e o mesmo calendário.",
      club: {
        title: "rematch.pe, para o clube",
        body: "Agenda, cobranças, academia, torneios e loja.",
        alt: "A página inicial do rematch.pe e suas seções, rolando de cima a baixo",
      },
      player: {
        title: "live.rematch.pe, para o jogador",
        body: "Busca quadra, se inscreve e acompanha a partida.",
        alt: "A página inicial do live.rematch.pe no celular, rolando de cima a baixo",
      },
    },
    tournaments: {
      title: "Oito formatos de torneio e um placar ao vivo",
      body: "O organizador escolhe como se joga e o sistema monta as chaves, os grupos e a tabela. O placar é lançado na mesa e o público acompanha pelo celular.",
      liveAlts: [
        "Placar ao vivo: Benavides e Ortiz, um set para cada, terceiro set 9 a 7",
        "Placar ao vivo: Olaya vence Rosales por 2 sets a 1, quarto set 6 a 8",
        "Placar ao vivo de duplas mistas: segundo set 4 a 3",
      ],
      stripLabel: "Quatro dos oito formatos de torneio",
      formats: [
        {
          title: "Eliminação direta",
          body: "Perdeu, saiu. As folgas são definidas automaticamente.",
          alt: "Chave de eliminação direta com a primeira fase e as quartas de final",
        },
        {
          title: "Dupla eliminação",
          body: "Quem perde uma vez segue na chave de perdedores.",
          alt: "Dupla eliminação: a chave de vencedores e a de perdedores",
        },
        {
          title: "Grupos e chave",
          body: "Todos jogam no seu grupo e os melhores avançam.",
          alt: "Três grupos com seus resultados cruzados, pontos e posições",
        },
        {
          title: "Sistema suíço",
          body: "Cada rodada cruza rivais com pontuação parecida.",
          alt: "A tabela do sistema suíço com doze jogadores",
        },
      ],
    },
    academy: {
      title: "A academia, no mesmo lugar",
      body: "Cada aluno com seu plano, suas aulas e seu próximo pagamento.",
      photoAlt:
        "Um professor de tênis, de costas, conduz o treino de uma aluna ao lado de um cesto de bolas",
      listAlt:
        "A lista de alunos da academia, com seu plano e seu pagamento em dia",
    },
    brand: {
      title: "Uma marca que fala do jogo",
      body: "Chamava-se Reservo, que nomeava a burocracia. Nós a rebatizamos de Rematch: a revanche, a partida que se joga outra vez. Criamos o logotipo, a paleta, 29 ícones e o manual que leva a marca do celular à fachada.",
      alts: {
        building:
          "Maquete do logotipo do Rematch em relevo na fachada de vidro de um edifício",
        mug: "Maquete de uma caneca com o logotipo secundário do Rematch",
        logo: "Página do manual de marca: o logotipo principal, o secundário e o ícone sobre lima",
        social:
          "Três posts de Instagram da linha gráfica do Rematch, com atletas e a marca em lima",
      },
    },
    cita: {
      ...CITA,
      texto:
        "“Levávamos horários, presenças e pagamentos entre cadernos e chats. Agora cada professor vê suas aulas, os alunos pagam online e a loja da academia está no mesmo lugar.”",
      cargo: "Diretor · Academia César Acosta",
    },
    cta: {
      titulo: "Tem um produto em mente?",
      texto:
        "Nós o desenhamos e o construímos com você, da primeira tela à produção, como fizemos com o Rematch.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O Rematch está em produção em rematch.pe e live.rematch.pe. Clubes, academias e organizadores reservam, cobram e conduzem seus torneios em um só painel, e os jogadores acompanham cada partida pelo celular.",
      cifras: [
        {
          valor: "8",
          texto: "formatos de torneio, da fase de grupos ao sistema suíço",
        },
        {
          valor: "5",
          texto:
            "esportes com placar próprio: tênis de mesa, tênis, futebol, vôlei e basquete",
        },
        {
          valor: "1",
          texto: "calendário para reservas, aulas, partidas de liga e torneios",
        },
      ],
    },
    nextTagline: "A plataforma de cursos para academias e instituições",
  },
};

/** A section with its own background. `tone` tells the top bar which version of itself to use. */
function Band({
  tone = "dark",
  className = "",
  backdrop,
  children,
}: {
  tone?: "dark" | "light";
  className?: string;
  /** A picture that goes from edge to edge behind the content. */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      data-nav-theme={tone}
      className={`relative py-20 md:py-28 ${tone === "light" ? "text-ink" : "text-white"} ${className}`}
    >
      {backdrop}
      <div className="container-section relative">
        <div className="content-section">{children}</div>
      </div>
    </section>
  );
}

function Heading({
  title,
  body,
  tone = "dark",
  className = "",
}: {
  title: string;
  body: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={className}>
      <Aparece>
        <h2 className="titulo-seccion">{title}</h2>
      </Aparece>
      <Aparece retraso={0.08}>
        <p
          className={`mt-5 text-lead ${tone === "light" ? "text-ink/75" : "text-white/75"}`}
        >
          {body}
        </p>
      </Aparece>
    </div>
  );
}

function Challenge({ c }: { c: Copy }) {
  return (
    <Band className="md:pt-16">
      <div className="grid gap-6 lg:grid-cols-12">
        <Aparece className="lg:col-span-4">
          <h2 className="titulo-seccion">{c.challenge.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="text-prose-lead text-white/85">{c.challenge.body}</p>
        </Aparece>
      </div>
    </Band>
  );
}

/** Sizes of the pictures of the scene: a card is 82 % of a phone and about a third of a desktop. */
const CARD = "(min-width: 1024px) 34vw, 82vw";
const WIDE_CARD = "(min-width: 1024px) 56vw, 110vw";

function Booking({ c }: { c: Copy }) {
  const s = c.scene;
  return (
    <CaseScene label={s.label} title={s.title} body={s.body}>
      <SceneStep
        n={1}
        title={s.steps.pick.title}
        body={s.steps.pick.body}
        ratio={0.82}
      >
        <SceneImage src={`${IMG}/photo-players.jpg`} alt="" sizes={WIDE_CARD} />
        <div className="absolute inset-x-[14%] top-[9%] aspect-[390/844] overflow-hidden rounded-t-4xl shadow-piece">
          <SceneImage
            src={`${IMG}/ui-phone-pick.webp`}
            alt={s.steps.pick.alt}
            sizes={CARD}
          />
        </div>
      </SceneStep>

      <SceneStep
        n={2}
        title={s.steps.confirm.title}
        body={s.steps.confirm.body}
        ratio={0.82}
      >
        <div className="absolute inset-0 grid place-items-center bg-(--client-accent)">
          <div className="relative aspect-[1074/1431] w-[84%] overflow-hidden rounded-2xl shadow-piece sm:w-[78%]">
            <SceneImage
              src={`${IMG}/ui-summary.webp`}
              alt={s.steps.confirm.alt}
              sizes={CARD}
            />
          </div>
        </div>
      </SceneStep>

      <SceneText title={s.clubTitle} body={s.clubBody} />

      <SceneStep
        n={3}
        title={s.steps.calendar.title}
        body={s.steps.calendar.body}
        ratio={1.3}
      >
        <SceneImage src={`${IMG}/photo-lines.jpg`} alt="" sizes={WIDE_CARD} />
        <SwapOnView
          before={`${IMG}/ui-calendar-pending.webp`}
          after={`${IMG}/ui-calendar.webp`}
          alt={s.steps.calendar.alt}
          sizes={WIDE_CARD}
          // On a phone only the right half fits at a readable size: the hours where the booking is
          className="absolute inset-0 m-auto aspect-square w-[86%] overflow-hidden rounded-2xl shadow-piece sm:aspect-[1800/1074] sm:w-[88%]"
          crop="object-right"
        />
      </SceneStep>

      <SceneStep
        n={4}
        title={s.steps.payment.title}
        body={s.steps.payment.body}
        ratio={1}
      >
        <SceneImage src={`${IMG}/photo-manager.jpg`} alt="" sizes={WIDE_CARD} />
        <SwapOnView
          before={`${IMG}/ui-payment-pending.webp`}
          after={`${IMG}/ui-payment.webp`}
          alt={s.steps.payment.alt}
          sizes={CARD}
          className="absolute bottom-[6%] left-[6%] aspect-[1200/742] w-[88%] overflow-hidden rounded-2xl shadow-piece sm:w-[70%]"
        />
      </SceneStep>

      <SceneStep
        n={5}
        title={s.steps.cash.title}
        body={s.steps.cash.body}
        ratio={0.82}
      >
        <SceneImage
          src={`${IMG}/photo-rackets.jpg`}
          alt=""
          sizes={CARD}
          className="object-cover object-top"
        />
        <SwapOnView
          before={`${IMG}/ui-cash-before.webp`}
          after={`${IMG}/ui-cash.webp`}
          alt={s.steps.cash.alt}
          sizes={CARD}
          className="absolute inset-x-[8%] bottom-[6%] aspect-[378/292] overflow-hidden rounded-2xl shadow-piece"
        />
      </SceneStep>

      <SceneStep
        title={s.steps.video.title}
        body={s.steps.video.body}
        ratio={1}
      >
        {/* The video is square: on a phone it sits in the middle of the card */}
        <div className="absolute inset-0 grid place-items-center bg-(--client-ink)">
          <div className="relative aspect-square w-full">
            <VideoConSonido
              src={`${IMG}/rm-video-45s.mp4`}
              poster={`${IMG}/video-poster.jpg`}
              alt={s.steps.video.alt}
              reproducir={s.play}
              subtitulos={`${IMG}/rm-video-45s.vtt`}
            />
          </div>
        </div>
      </SceneStep>
    </CaseScene>
  );
}

function Doors({ c }: { c: Copy }) {
  const caption = (d: Step) => (
    <figcaption className="mt-4">
      <span className="block text-copy font-medium">{d.title}</span>
      <span className="block text-copy-sm text-ink/70">{d.body}</span>
    </figcaption>
  );
  return (
    <Band tone="light" className="bg-canvas-soft">
      <Heading
        tone="light"
        title={c.doors.title}
        body={c.doors.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-6">
        <Aparece className="md:col-span-8">
          <figure>
            <div className="relative h-88 overflow-hidden rounded-card bg-(--client-accent) px-4 pt-6 sm:h-112 md:h-144 md:px-12 md:pt-14">
              <PageTour
                src={`${IMG}/web-club.webp`}
                alt={c.doors.club.alt}
                width={1600}
                height={4500}
                sizes="(min-width: 768px) 60vw, 92vw"
                className="h-full rounded-t-xl shadow-piece"
              />
            </div>
            {caption(c.doors.club)}
          </figure>
        </Aparece>
        <Aparece retraso={0.1} className="md:col-span-4">
          <figure>
            <div className="relative h-112 overflow-hidden rounded-card bg-(--client-ink) px-14 pt-10 sm:px-40 md:h-144 md:px-8 md:pt-14 xl:px-14">
              <PageTour
                src={`${IMG}/web-player.webp`}
                alt={c.doors.player.alt}
                width={780}
                height={5800}
                sizes="(min-width: 768px) 28vw, 70vw"
                className="h-full rounded-t-4xl shadow-piece"
              />
            </div>
            {caption(c.doors.player)}
          </figure>
        </Aparece>
      </div>
    </Band>
  );
}

function Tournaments({ c }: { c: Copy }) {
  const t = c.tournaments;
  const files = ["ui-bracket", "ui-double", "ui-groups", "ui-swiss"];
  return (
    <Band
      className="overflow-hidden md:pb-32 lg:pt-40"
      backdrop={
        <div className="absolute inset-x-0 top-0 h-160 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] md:h-200">
          <Image
            src={`${IMG}/photo-paddle.jpg`}
            alt=""
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-right-top"
          />
        </div>
      }
    >
      <Heading
        title={t.title}
        body={t.body}
        className="max-w-lg max-md:pt-72 md:max-lg:pt-88"
      />
      <ul className="mt-12 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-6 lg:mt-24">
        {t.liveAlts.map((alt, i) => (
          <Aparece
            como="li"
            key={alt}
            retraso={i * 0.08}
            className={i > 1 ? "max-md:hidden" : ""}
          >
            <Image
              src={`${IMG}/ui-live-${i + 1}.webp`}
              alt={alt}
              width={1284}
              height={581}
              quality={90}
              sizes="(min-width: 768px) 32vw, 92vw"
              className="h-auto w-full rounded-2xl shadow-piece"
            />
          </Aparece>
        ))}
      </ul>
      <div className="mt-16 md:mt-24">
        <CaseStrip
          label={t.stripLabel}
          items={t.formats.map((f, i) => ({
            ...f,
            src: `${IMG}/${files[i]}.webp`,
          }))}
        />
      </div>
    </Band>
  );
}

function Academy({ c }: { c: Copy }) {
  return (
    <Band tone="light" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
        <Aparece className="lg:col-span-7">
          <div className="relative pb-24 sm:pb-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card sm:aspect-[4/3]">
              <Image
                src={`${IMG}/photo-coach.jpg`}
                alt={c.academy.photoAlt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 56vw, 92vw"
                className="object-cover object-[62%_50%]"
              />
            </div>
            <Image
              src={`${IMG}/ui-students.webp`}
              alt={c.academy.listAlt}
              width={1065}
              height={1086}
              quality={90}
              sizes="(min-width: 640px) 22rem, 70vw"
              className="absolute right-4 bottom-0 h-auto w-[74%] rounded-2xl shadow-piece sm:right-6 sm:-bottom-10 sm:w-80 lg:-right-8"
            />
          </div>
        </Aparece>
        <div className="sm:mt-10 lg:col-span-4 lg:col-start-9 lg:mt-0">
          <Heading tone="light" title={c.academy.title} body={c.academy.body} />
          <Aparece retraso={0.12}>
            <figure className="mt-10 border-t border-ink/15 pt-8">
              <blockquote className="text-prose-lead">
                {c.cita.texto}
              </blockquote>
              <figcaption className="mt-6 text-copy-sm">
                <span className="block font-medium">{c.cita.nombre}</span>
                <span className="block text-ink/70">{c.cita.cargo}</span>
              </figcaption>
            </figure>
          </Aparece>
        </div>
      </div>
    </Band>
  );
}

function Brand({ c }: { c: Copy }) {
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
  const cell = "relative overflow-hidden rounded-card";
  const wide = "(min-width: 768px) 62vw, 92vw";
  const small = "(min-width: 768px) 31vw, 46vw";
  return (
    <Band tone="light" className="bg-(--client-accent)">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-5">
          <h2 className="titulo-seccion">{c.brand.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-ink/80">{c.brand.body}</p>
        </Aparece>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-12 md:gap-6">
        <Aparece className="col-span-2 md:col-span-8">
          <div className={`${cell} aspect-[7/4]`}>
            {piece("rm-apl-fachada.jpg", c.brand.alts.building, wide)}
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="md:col-span-4">
          <div className={`${cell} aspect-square md:aspect-auto md:h-full`}>
            {piece("rm-apl-taza.jpg", c.brand.alts.mug, small)}
          </div>
        </Aparece>
        <Aparece className="md:col-span-4">
          <div className={`${cell} aspect-square md:aspect-auto md:h-full`}>
            {piece("rm-manual-logo.jpg", c.brand.alts.logo, small)}
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="col-span-2 md:col-span-8">
          <div className={`${cell} aspect-[2/1]`}>
            {piece("rm-manual-redes.jpg", c.brand.alts.social, wide)}
          </div>
        </Aparece>
      </div>
    </Band>
  );
}

export default function RematchContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={NIGHT}
        titulo={c.titulo}
        logo={{
          src: "/images/highlights/logos/rematch.png",
          width: 939,
          height: 160,
          alt: "Rematch",
        }}
        heroe={{
          src: `${IMG}/rm-heroe-cancha.jpg`,
          srcMovil: `${IMG}/rm-heroe-cancha-movil.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge c={c} />
          <Booking c={c} />
          <Doors c={c} />
          <Tournaments c={c} />
          <Academy c={c} />
          <Brand c={c} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#5C7000", dark: "#B4DF00", deep: "#001D30" }}
        next={{
          name: "LumioLearn",
          tagline: c.nextTagline,
          href: "/casos-de-exito/lumiolearn",
          image: "/images/proyects/lumiolearn/lumio-portada-silueta.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="rematch" />
        <CaseContactCTA />
      </div>
    </>
  );
}
