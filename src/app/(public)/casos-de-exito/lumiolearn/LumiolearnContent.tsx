"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
} from "~/components/axium/case-producto/case-band";
import {
  Aparece,
  CaseProducto,
  type CaseProductoProps,
  VideoConSonido,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseScene,
  CaseStrip,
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
import { AcademyBrands, type AcademyKey } from "./AcademyBrands";

/**
 * LumioLearn, second version of the page (2026-12-24). It follows one student from 0 to 100 % and then shows
 * the same platform with the brand of three academies. Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Where every picture comes from:
 *  - Interface: real captures of LumioLearn running locally with three invented academies (Norte, Compás and
 *    Raíz), invented students and an answer the AI tutor really gave. Never a tenant of the real product.
 *  - People and places: stock photos (Unsplash), never generated and never presented as clients.
 *  - Video: the one of its social channels, rendered again with these captures (the first one had a generated
 *    face in the cover of the course).
 *  - Brand: the star, Satoshi and the palette of LumioLearn.
 *  - What depends on the plan says so (lumiolearn.com/precios).
 *  - The hero of lumiolearn.com is never used: it shows the name of a tenant.
 * Sources, crops and scripts: .claude/skills/portafolio-axium/CASO-LUMIOLEARN.md.
 */

const IMG = "/images/proyects/lumiolearn";

/** The night blue of the footer of lumiolearn.com. */
const NIGHT = "#11132A";
/** Brand colours of LumioLearn, and the terracotta of Norte, the academy of the story. */
const CLIENT_COLORS = {
  "--client-from": "#2658C7",
  "--client-to": "#944FF2",
  "--client-ink": "#19315D",
  "--client-paper": "#FBF8F3",
  "--client-video": "#00273F",
  "--academy": "#C4532D",
} as CSSProperties;
const BRAND_GRADIENT = "bg-linear-to-br from-(--client-from) to-(--client-to)";

type Step = { title: string; body: string; alt: string };
type StepKey =
  | "course"
  | "checkout"
  | "lesson"
  | "quiz"
  | "certificate"
  | "students"
  | "video";

type Copy = Pick<CaseProductoProps, "titulo" | "meta" | "cta" | "resultado"> & {
  heroeAlt: string;
  challenge: { title: string; body: string };
  scene: {
    label: string;
    title: string;
    body: string;
    counter: string;
    academyTitle: string;
    academyBody: string;
    steps: Record<StepKey, Step>;
    play: string;
  };
  academies: {
    title: string;
    body: string;
    label: string;
    alts: Record<AcademyKey, string>;
  };
  tutor: { title: string; body: string; alt: string };
  strip: {
    title: string;
    body: string;
    label: string;
    items: [Step, Step, Step, Step, Step];
  };
  brand: {
    title: string;
    body: string;
    alts: Record<"star" | "type" | "palette", string>;
  };
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    titulo:
      "Una plataforma para que cada academia enseñe y venda con su propia marca",
    meta: {
      tipologia: ["Tipología", ["Web app", "LMS", "Tutor con IA"]],
      industria: ["Industria", "Educación en línea · SaaS propio"],
      anio: ["Año", "2025–2026"],
      servicios: [
        "Servicios",
        [
          "Diseño de producto",
          "Desarrollo web",
          "Plataforma SaaS marca blanca",
          "Tutor con IA",
          "Constructor de sitios",
        ],
      ],
      entregables: [
        "Entregables",
        [
          "lumiolearn.com",
          "Sitios de las academias",
          "Panel del profesor",
          "Portal del alumno",
          "Certificados",
        ],
      ],
      vivo: ["En vivo", "lumiolearn.com", "https://lumiolearn.com"],
    },
    heroeAlt:
      "Un alumno estudia en su laptop junto al ventanal de un café, con luz de tarde",
    challenge: {
      title: "El reto",
      body: "Quien enseña en línea suele depender de marketplaces que cobran comisión por venta y ponen su marca antes que la del profesor. Lo demás se arma con herramientas sueltas para el video, los exámenes y los certificados. LumioLearn es nuestro producto para resolverlo: un LMS de marca blanca donde cada academia tiene su sitio, sus cursos y sus alumnos.",
    },
    scene: {
      label: "Un curso, de la matrícula al certificado",
      title: "Un curso, del 0 al 100 %",
      body: "Andrea se inscribe en un curso de video y lo termina desde su celular. Las pantallas son reales, de una academia de demostración.",
      counter: "El avance de Andrea",
      academyTitle: "Del otro lado, la academia",
      academyBody: "Cada lección que termina Andrea se ve en el panel.",
      steps: {
        course: {
          title: "Norte publica su curso",
          body: "Cuatro capítulos y un quiz al final, desde su propio panel.",
          alt: "Panel de la academia Norte con el curso «Video para redes: graba y edita con tu celular», publicado, y la lista de sus capítulos",
        },
        checkout: {
          title: "Andrea se inscribe",
          body: "La pantalla de pago lleva el logo de la academia.",
          alt: "Resumen de la compra en Norte Academia: el curso de video, un subtotal y un total de 250 soles",
        },
        lesson: {
          title: "Estudia desde el celular",
          body: "Dos de cuatro lecciones completas.",
          alt: "El curso en el celular de la alumna: dos de cuatro lecciones completas y la tercera abierta",
        },
        quiz: {
          title: "Aprueba el quiz",
          body: "Se corrige al instante y explica cada respuesta.",
          alt: "Quiz aprobado con 100 %, con las tres respuestas correctas y su explicación",
        },
        certificate: {
          title: "Descarga su certificado",
          body: "Con el logo y los colores de la academia, desde el plan Business.",
          alt: "Certificado de finalización de Norte Academia a nombre de Andrea Vega",
        },
        students: {
          title: "La academia sigue a cada alumno",
          body: "Quién se inscribió, en qué curso y cuánto lleva.",
          alt: "Lista de alumnos de Norte Academia con el curso, la fecha de inscripción y el avance de cada uno: Andrea Vega, 100 %",
        },
        video: {
          title: "La historia completa, con voz",
          body: "El video de 45 segundos que hicimos para sus redes.",
          alt: "Video de 45 segundos de LumioLearn: el curso publicado, la alumna que paga y entra, su avance hasta el 100 %, su certificado y el panel de la academia",
        },
      },
      play: "Ver el video (45 s)",
    },
    academies: {
      title: "La marca es de la academia",
      body: "Tres academias que inventamos para mostrarlo. La plataforma es la misma: cada una eligió su logo, sus colores y su tipografía, y su sitio no se parece al de las otras.",
      label: "Elige una academia",
      alts: {
        norte:
          "El sitio de Norte Academia, en terracota: «Aprende a contar tu negocio en video»",
        compas:
          "El sitio de Compás, en azul cobalto: «Tu primera canción, en cuatro semanas»",
        raiz: "El sitio de Raíz, en verde y con letra con serifa: «Cultiva lo que comes, aunque vivas en un piso 8»",
      },
    },
    tutor: {
      title: "Un tutor que leyó la clase",
      body: "Responde con la transcripción, las notas y el quiz de la lección. Si le preguntan por el examen, orienta sin dar la respuesta. Viene desde el plan Business.",
      alt: "Chat del tutor con IA: la alumna pregunta cómo ponerse para grabar si su escritorio queda de espaldas a la ventana, y el tutor le dice que se gire para quedar de frente a la luz",
    },
    strip: {
      title: "Lo que hay detrás de un curso",
      body: "Vender, armar el sitio y ordenar al equipo, en el mismo panel.",
      label: "Partes del panel y del portal del alumno",
      items: [
        {
          title: "Cobra sin comisión",
          body: "La de LumioLearn es cero en todos los planes.",
          alt: "Ingresos de la academia: 2065 soles cobrados en siete ventas, con cero de comisión",
        },
        {
          title: "Arma su sitio",
          body: "Con un editor de bloques, sin programar.",
          alt: "Editor del sitio con la lista de bloques a la izquierda y la portada de Norte Academia a la derecha",
        },
        {
          title: "Lanza cupones",
          body: "En porcentaje o en soles, con tope de usos y fecha de fin.",
          alt: "Lista de seis cupones con su descuento, sus usos y su vigencia",
        },
        {
          title: "Reparte permisos",
          body: "Seis roles para el equipo, desde el plan Business.",
          alt: "Lista de roles de la academia con la descripción de cada uno",
        },
        {
          title: "Premia el avance",
          body: "Puntos, racha, logros y tabla de líderes, desde el plan Business.",
          alt: "Progreso de la alumna: 20 puntos, un día de racha, sus logros y su puesto en la tabla de líderes",
        },
      ],
    },
    brand: {
      title: "Una estrella de cuatro puntas",
      body: "Es el símbolo de LumioLearn. La paleta va del azul al violeta sobre un papel cálido, y Satoshi lleva todo el texto.",
      alts: {
        star: "Logotipo de LumioLearn con su estrella en tres dimensiones, del azul al violeta",
        type: "Satoshi, la tipografía de LumioLearn, en tres pesos",
        palette:
          "Paleta de LumioLearn: azul, violeta, azul noche, papel y blanco",
      },
    },
    cta: {
      titulo: "¿Tienes un producto en mente?",
      texto:
        "Lo diseñamos y lo construimos contigo, de la primera pantalla a producción, como hicimos con LumioLearn.",
      boton: "Hablemos",
      href: "#contacto",
    },
    resultado: {
      titulo: "El resultado",
      texto:
        "LumioLearn está en producción en lumiolearn.com: las academias publican su sitio, venden sus cursos y emiten sus certificados sin comisiones.",
      cifras: [
        {
          valor: "0\u00a0%",
          texto: "de comisión por venta, en todos los planes",
        },
        {
          valor: "4",
          texto:
            "portales por rol: administración, profesor, alumno y editor del sitio",
        },
        {
          valor: "3",
          texto: "idiomas en la interfaz: español, inglés y portugués",
        },
      ],
    },
    nextTagline: "Reservas, agenda y cobros en la web de cada negocio",
  },
  en: {
    titulo:
      "A platform for every academy to teach and sell under its own brand",
    meta: {
      tipologia: ["Typology", ["Web app", "LMS", "AI tutor"]],
      industria: ["Industry", "Online education · Own SaaS"],
      anio: ["Year", "2025–2026"],
      servicios: [
        "Services",
        [
          "Product design",
          "Web development",
          "White-label SaaS platform",
          "AI tutor",
          "Site builder",
        ],
      ],
      entregables: [
        "Deliverables",
        [
          "lumiolearn.com",
          "Academy sites",
          "Teacher dashboard",
          "Student portal",
          "Certificates",
        ],
      ],
      vivo: ["Live", "lumiolearn.com", "https://lumiolearn.com"],
    },
    heroeAlt:
      "A student works on a laptop by the large window of a café, in the afternoon light",
    challenge: {
      title: "The challenge",
      body: "People who teach online often depend on marketplaces that take a commission on every sale and put their own brand ahead of the teacher's. The rest is patched together from separate tools for video, exams and certificates. LumioLearn is our own product to solve it: a white-label LMS where every academy has its site, its courses and its students.",
    },
    scene: {
      label: "A course, from enrolment to certificate",
      title: "One course, from 0 to 100%",
      body: "Andrea enrols in a video course and finishes it from her phone. The screens are real, from a demo academy, and in Spanish.",
      counter: "Andrea's progress",
      academyTitle: "On the other side, the academy",
      academyBody: "Every lesson Andrea finishes shows up on the dashboard.",
      steps: {
        course: {
          title: "Norte publishes its course",
          body: "Four chapters and a final quiz, from its own dashboard.",
          alt: "Dashboard of the Norte academy with the published course “Video for social media: shoot and edit with your phone” and its list of chapters",
        },
        checkout: {
          title: "Andrea enrols",
          body: "The payment screen carries the academy's logo.",
          alt: "Order summary at Norte Academia: the video course, a subtotal and a total of 250 soles",
        },
        lesson: {
          title: "She studies on her phone",
          body: "Two of four lessons completed.",
          alt: "The course on the student's phone: two of four lessons completed and the third one open",
        },
        quiz: {
          title: "She passes the quiz",
          body: "It is graded on the spot and explains every answer.",
          alt: "Quiz passed with 100%, showing the three correct answers and why they are right",
        },
        certificate: {
          title: "She downloads her certificate",
          body: "With the academy's logo and colours, from the Business plan.",
          alt: "Norte Academia certificate of completion in the name of Andrea Vega",
        },
        students: {
          title: "The academy follows every student",
          body: "Who enrolled, in which course and how far they are.",
          alt: "Student list of Norte Academia with each one's course, enrolment date and progress: Andrea Vega, 100%",
        },
        video: {
          title: "The whole story, with a voice",
          body: "The 45-second video we made for its social channels, in Spanish.",
          alt: "45-second LumioLearn video: the published course, the student who pays and gets in, her progress to 100%, her certificate and the academy's dashboard",
        },
      },
      play: "Watch the video (45 s)",
    },
    academies: {
      title: "The brand belongs to the academy",
      body: "Three academies we made up to show it. The platform is the same: each one chose its logo, colours and typeface, and its site looks nothing like the others.",
      label: "Choose an academy",
      alts: {
        norte:
          "The Norte Academia site, in terracotta: “Learn to tell your business story on video”",
        compas:
          "The Compás site, in cobalt blue: “Your first song, in four weeks”",
        raiz: "The Raíz site, in green with a serif typeface: “Grow what you eat, even on an 8th floor”",
      },
    },
    tutor: {
      title: "A tutor that has read the lesson",
      body: "It answers with the transcript, the notes and the quiz of the lesson. Asked about the exam, it guides without giving the answer away. Available from the Business plan.",
      alt: "Chat with the AI tutor: the student asks where to sit to record when her desk has its back to the window, and the tutor tells her to turn and face the light",
    },
    strip: {
      title: "What sits behind a course",
      body: "Selling, building the site and organising the team, on the same dashboard.",
      label: "Parts of the dashboard and the student portal",
      items: [
        {
          title: "Get paid with no commission",
          body: "LumioLearn's is zero on every plan.",
          alt: "Academy income: 2,065 soles from seven sales, with zero commission",
        },
        {
          title: "Build the site",
          body: "With a block editor, no code.",
          alt: "Site editor with the list of blocks on the left and the Norte Academia home page on the right",
        },
        {
          title: "Launch coupons",
          body: "As a percentage or an amount, with a usage limit and an end date.",
          alt: "List of six coupons with their discount, uses and end date",
        },
        {
          title: "Share out permissions",
          body: "Six roles for the team, from the Business plan.",
          alt: "List of the academy's roles with a description of each one",
        },
        {
          title: "Reward progress",
          body: "Points, streaks, badges and a leaderboard, from the Business plan.",
          alt: "The student's progress: 20 points, a one-day streak, her badges and her place on the leaderboard",
        },
      ],
    },
    brand: {
      title: "A four-pointed star",
      body: "It is LumioLearn's symbol. The palette goes from blue to violet on a warm paper, and Satoshi carries all the text.",
      alts: {
        star: "LumioLearn logo with its star in three dimensions, from blue to violet",
        type: "Satoshi, LumioLearn's typeface, in three weights",
        palette:
          "LumioLearn palette: blue, violet, night blue, paper and white",
      },
    },
    cta: {
      titulo: "Have a product in mind?",
      texto:
        "We design it and build it with you, from the first screen to production, as we did with LumioLearn.",
      boton: "Let's talk",
      href: "#contacto",
    },
    resultado: {
      titulo: "The result",
      texto:
        "LumioLearn is in production at lumiolearn.com: academies publish their site, sell their courses and issue their certificates with no commissions.",
      cifras: [
        { valor: "0%", texto: "commission per sale, on every plan" },
        {
          valor: "4",
          texto: "role-based portals: admin, teacher, student and site editor",
        },
        {
          valor: "3",
          texto: "interface languages: Spanish, English and Portuguese",
        },
      ],
    },
    nextTagline:
      "Bookings, calendar and payments on each business's own website",
  },
  pt: {
    titulo:
      "Uma plataforma para que cada academia ensine e venda com sua própria marca",
    meta: {
      tipologia: ["Tipologia", ["Web app", "LMS", "Tutor com IA"]],
      industria: ["Indústria", "Educação online · SaaS próprio"],
      anio: ["Ano", "2025–2026"],
      servicios: [
        "Serviços",
        [
          "Design de produto",
          "Desenvolvimento web",
          "Plataforma SaaS white label",
          "Tutor com IA",
          "Construtor de sites",
        ],
      ],
      entregables: [
        "Entregáveis",
        [
          "lumiolearn.com",
          "Sites das academias",
          "Painel do professor",
          "Portal do aluno",
          "Certificados",
        ],
      ],
      vivo: ["Ao vivo", "lumiolearn.com", "https://lumiolearn.com"],
    },
    heroeAlt:
      "Um aluno estuda no laptop junto à janela de um café, com luz de fim de tarde",
    challenge: {
      title: "O desafio",
      body: "Quem ensina online costuma depender de marketplaces que cobram comissão por venda e põem a própria marca antes da do professor. O resto é montado com ferramentas soltas para o vídeo, as provas e os certificados. O LumioLearn é o nosso produto para resolver isso: um LMS white label em que cada academia tem seu site, seus cursos e seus alunos.",
    },
    scene: {
      label: "Um curso, da matrícula ao certificado",
      title: "Um curso, do 0 aos 100%",
      body: "Andrea se inscreve em um curso de vídeo e o termina pelo celular. As telas são reais, de uma academia de demonstração, e estão em espanhol.",
      counter: "O avanço de Andrea",
      academyTitle: "Do outro lado, a academia",
      academyBody: "Cada aula que Andrea termina aparece no painel.",
      steps: {
        course: {
          title: "A Norte publica seu curso",
          body: "Quatro capítulos e um quiz no final, do seu próprio painel.",
          alt: "Painel da academia Norte com o curso «Vídeo para redes: grave e edite com seu celular», publicado, e a lista de seus capítulos",
        },
        checkout: {
          title: "Andrea se inscreve",
          body: "A tela de pagamento leva o logo da academia.",
          alt: "Resumo da compra na Norte Academia: o curso de vídeo, um subtotal e um total de 250 soles",
        },
        lesson: {
          title: "Estuda pelo celular",
          body: "Duas de quatro aulas completas.",
          alt: "O curso no celular da aluna: duas de quatro aulas completas e a terceira aberta",
        },
        quiz: {
          title: "Passa no quiz",
          body: "É corrigido na hora e explica cada resposta.",
          alt: "Quiz aprovado com 100%, com as três respostas corretas e sua explicação",
        },
        certificate: {
          title: "Baixa seu certificado",
          body: "Com o logo e as cores da academia, a partir do plano Business.",
          alt: "Certificado de conclusão da Norte Academia em nome de Andrea Vega",
        },
        students: {
          title: "A academia acompanha cada aluno",
          body: "Quem se inscreveu, em qual curso e quanto avançou.",
          alt: "Lista de alunos da Norte Academia com o curso, a data de inscrição e o avanço de cada um: Andrea Vega, 100%",
        },
        video: {
          title: "A história completa, com voz",
          body: "O vídeo de 45 segundos que fizemos para as suas redes, em espanhol.",
          alt: "Vídeo de 45 segundos do LumioLearn: o curso publicado, a aluna que paga e entra, seu avanço até 100%, o certificado e o painel da academia",
        },
      },
      play: "Ver o vídeo (45 s)",
    },
    academies: {
      title: "A marca é da academia",
      body: "Três academias que inventamos para mostrar isso. A plataforma é a mesma: cada uma escolheu seu logo, suas cores e sua tipografia, e seu site não se parece com o das outras.",
      label: "Escolha uma academia",
      alts: {
        norte:
          "O site da Norte Academia, em terracota: «Aprenda a contar seu negócio em vídeo»",
        compas:
          "O site da Compás, em azul-cobalto: «Sua primeira música, em quatro semanas»",
        raiz: "O site da Raíz, em verde e com letra serifada: «Cultive o que você come, mesmo morando no 8.º andar»",
      },
    },
    tutor: {
      title: "Um tutor que leu a aula",
      body: "Responde com a transcrição, as notas e o quiz da aula. Se perguntam sobre a prova, orienta sem entregar a resposta. Disponível a partir do plano Business.",
      alt: "Chat do tutor com IA: a aluna pergunta como se posicionar para gravar se a mesa fica de costas para a janela, e o tutor diz para ela se virar de frente para a luz",
    },
    strip: {
      title: "O que há por trás de um curso",
      body: "Vender, montar o site e organizar a equipe, no mesmo painel.",
      label: "Partes do painel e do portal do aluno",
      items: [
        {
          title: "Recebe sem comissão",
          body: "A do LumioLearn é zero em todos os planos.",
          alt: "Receitas da academia: 2.065 soles recebidos em sete vendas, com zero de comissão",
        },
        {
          title: "Monta seu site",
          body: "Com um editor de blocos, sem programar.",
          alt: "Editor do site com a lista de blocos à esquerda e a página inicial da Norte Academia à direita",
        },
        {
          title: "Lança cupons",
          body: "Em porcentagem ou em valor, com limite de usos e data final.",
          alt: "Lista de seis cupons com seu desconto, seus usos e sua vigência",
        },
        {
          title: "Distribui permissões",
          body: "Seis papéis para a equipe, a partir do plano Business.",
          alt: "Lista de papéis da academia com a descrição de cada um",
        },
        {
          title: "Premia o avanço",
          body: "Pontos, sequência, conquistas e ranking, a partir do plano Business.",
          alt: "Progresso da aluna: 20 pontos, um dia de sequência, suas conquistas e seu lugar no ranking",
        },
      ],
    },
    brand: {
      title: "Uma estrela de quatro pontas",
      body: "É o símbolo do LumioLearn. A paleta vai do azul ao violeta sobre um papel quente, e a Satoshi leva todo o texto.",
      alts: {
        star: "Logotipo do LumioLearn com sua estrela em três dimensões, do azul ao violeta",
        type: "Satoshi, a tipografia do LumioLearn, em três pesos",
        palette:
          "Paleta do LumioLearn: azul, violeta, azul-noite, papel e branco",
      },
    },
    cta: {
      titulo: "Tem um produto em mente?",
      texto:
        "Nós o desenhamos e construímos com você, da primeira tela à produção, como fizemos com o LumioLearn.",
      boton: "Vamos conversar",
      href: "#contacto",
    },
    resultado: {
      titulo: "O resultado",
      texto:
        "O LumioLearn está em produção em lumiolearn.com: as academias publicam seu site, vendem seus cursos e emitem seus certificados sem comissões.",
      cifras: [
        { valor: "0%", texto: "de comissão por venda, em todos os planos" },
        {
          valor: "4",
          texto:
            "portais por papel: administração, professor, aluno e editor do site",
        },
        {
          valor: "3",
          texto: "idiomas na interface: espanhol, inglês e português",
        },
      ],
    },
    nextTagline: "Reservas, agenda e cobranças no site de cada negócio",
  },
};

/** Spanish writes the sign apart from the figure. */
const percentIn = (lang: StoryLang) => (n: number) =>
  lang === "es" ? `${n}\u00a0%` : `${n}%`;

/** Sizes of the pictures of the scene: a card is 82 % of a phone and about a third of a desktop. */
const CARD = "(min-width: 1024px) 34vw, 82vw";
const WIDE_CARD = "(min-width: 1024px) 56vw, 110vw";

function Course({ c, lang }: { c: Copy; lang: StoryLang }) {
  const s = c.scene;
  const percent = percentIn(lang);
  return (
    <CaseScene
      label={s.label}
      title={s.title}
      body={s.body}
      counter={{ label: s.counter, format: percent }}
    >
      <SceneStep {...s.steps.course} ratio={0.82}>
        <SceneImage src={`${IMG}/photo-notes.jpg`} alt="" sizes={WIDE_CARD} />
        <div className="absolute inset-x-[11%] top-[10%] aspect-[1200/1773] overflow-hidden rounded-2xl shadow-piece">
          <SceneImage
            src={`${IMG}/ui-course.webp`}
            alt={s.steps.course.alt}
            sizes={CARD}
          />
        </div>
      </SceneStep>

      <SceneStep {...s.steps.checkout} n={percent(0)} progress={0} ratio={1.15}>
        <SceneImage
          src={`${IMG}/photo-paying.jpg`}
          alt=""
          sizes={WIDE_CARD}
          className="object-cover object-[60%_0%]"
        />
        <div className="absolute inset-x-[10%] bottom-0 aspect-[1170/1626] overflow-hidden rounded-t-2xl shadow-piece sm:inset-x-auto sm:bottom-[8%] sm:left-[5%] sm:w-[46%] sm:rounded-2xl">
          <SceneImage
            src={`${IMG}/ui-checkout.webp`}
            alt={s.steps.checkout.alt}
            sizes={CARD}
            className="object-cover object-bottom"
          />
        </div>
      </SceneStep>

      <SceneStep {...s.steps.lesson} n={percent(50)} progress={50} ratio={1.3}>
        <SceneImage
          src={`${IMG}/photo-headphones.jpg`}
          alt=""
          sizes={WIDE_CARD}
          className="object-cover object-[86%_50%] sm:object-right"
        />
        {/* On a phone only the list of lessons fits at a readable size */}
        <SwapOnView
          before={`${IMG}/ui-lesson-0.webp`}
          after={`${IMG}/ui-lesson-50.webp`}
          alt={s.steps.lesson.alt}
          sizes={CARD}
          className="absolute inset-x-[7%] bottom-0 aspect-[1170/1080] overflow-hidden rounded-t-2xl shadow-piece sm:inset-x-auto sm:bottom-[7%] sm:left-[6%] sm:aspect-[1170/2160] sm:h-[86%] sm:rounded-4xl"
          crop="object-bottom"
        />
      </SceneStep>

      <SceneStep {...s.steps.quiz} n={percent(100)} progress={100} ratio={0.95}>
        <div
          className={`absolute inset-0 grid place-items-center ${BRAND_GRADIENT}`}
        >
          <div className="relative aspect-[1056/844] w-[88%] overflow-hidden rounded-2xl bg-white shadow-piece sm:w-[84%]">
            <SceneImage
              src={`${IMG}/ui-quiz.webp`}
              alt={s.steps.quiz.alt}
              sizes={CARD}
            />
          </div>
        </div>
      </SceneStep>

      <SceneStep {...s.steps.certificate} progress={100} ratio={1.25}>
        <div className="absolute inset-0 grid place-items-center bg-(--academy)">
          <div className="relative aspect-[1200/850] w-[92%] overflow-hidden shadow-piece sm:w-[82%]">
            <SceneImage
              src={`${IMG}/ui-certificate.webp`}
              alt={s.steps.certificate.alt}
              sizes={WIDE_CARD}
            />
          </div>
        </div>
      </SceneStep>

      <SceneText title={s.academyTitle} body={s.academyBody} />

      <SceneStep {...s.steps.students} ratio={1.4}>
        <div className="absolute inset-0 grid place-items-center bg-(--client-ink)">
          <SwapOnView
            before={`${IMG}/ui-students-start.webp`}
            after={`${IMG}/ui-students.webp`}
            alt={s.steps.students.alt}
            sizes={WIDE_CARD}
            className="relative aspect-[1800/850] w-[90%] overflow-hidden rounded-2xl shadow-piece max-sm:hidden"
          />
          {/* The table does not fit on a phone: there, the same students in the summary of the panel */}
          <div className="relative aspect-[1200/1044] w-[90%] overflow-hidden rounded-2xl shadow-piece sm:hidden">
            <SceneImage
              src={`${IMG}/ui-recent.webp`}
              alt={s.steps.students.alt}
              sizes={CARD}
            />
          </div>
        </div>
      </SceneStep>

      <SceneStep {...s.steps.video} ratio={1}>
        {/* The video is square: on a phone it sits in the middle of the card */}
        <div className="absolute inset-0 grid place-items-center bg-(--client-video)">
          <div className="relative aspect-square w-full">
            <VideoConSonido
              src={`${IMG}/lu-video-45s-v2.mp4`}
              poster={`${IMG}/lu-video-45s-v2.jpg`}
              alt={s.steps.video.alt}
              reproducir={s.play}
              subtitulos={`${IMG}/lu-video-45s.vtt`}
            />
          </div>
        </div>
      </SceneStep>
    </CaseScene>
  );
}

function Academies({ c }: { c: Copy }) {
  return (
    <Band tone="light" className="mt-20 bg-(--client-paper) md:mt-28">
      <Heading
        tone="light"
        title={c.academies.title}
        body={c.academies.body}
        className="max-w-2xl"
      />
      <Aparece className="mt-10 md:mt-12">
        <AcademyBrands label={c.academies.label} alts={c.academies.alts} />
      </Aparece>
    </Band>
  );
}

function Tutor({ c }: { c: Copy }) {
  return (
    <Band
      className="overflow-hidden max-lg:pt-88 md:max-lg:pt-120 lg:grid lg:min-h-200 lg:items-center"
      backdrop={
        <div className="absolute inset-x-0 top-0 h-120 max-lg:[mask-image:linear-gradient(to_bottom,black_35%,transparent_80%)] md:max-lg:h-160 lg:inset-0 lg:h-auto">
          {/* Wider than the window and pinned to the right: the person stays between the text and the chat */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[118%]">
            <Image
              src={`${IMG}/photo-window.jpg`}
              alt=""
              fill
              quality={90}
              sizes="(min-width: 1024px) 118vw, 180vw"
              className="object-cover object-[62%_50%] lg:object-[50%_60%]"
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/65 via-38% to-transparent to-72% xl:via-32% xl:to-62% max-lg:hidden" />
        </div>
      }
    >
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-6">
        <Heading
          title={c.tutor.title}
          body={c.tutor.body}
          className="max-w-lg lg:col-span-5 lg:max-w-sm"
        />
        <Aparece
          retraso={0.12}
          className="lg:col-span-4 lg:col-start-9 lg:justify-self-end"
        >
          <Image
            src={`${IMG}/ui-tutor.webp`}
            alt={c.tutor.alt}
            width={1152}
            height={1650}
            quality={90}
            sizes="24rem"
            className="h-auto w-full max-w-96 rounded-2xl shadow-piece lg:w-88"
          />
        </Aparece>
      </div>
    </Band>
  );
}

function Behind({ c }: { c: Copy }) {
  const files = ["income", "builder", "coupons", "roles", "badges"];
  return (
    <Band tone="light" className="overflow-hidden bg-white">
      <Heading
        tone="light"
        title={c.strip.title}
        body={c.strip.body}
        className="max-w-2xl"
      />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          tone="light"
          label={c.strip.label}
          items={c.strip.items.map((item, i) => ({
            ...item,
            src: `${IMG}/card-${files[i]}.webp`,
          }))}
        />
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
  const small = "(min-width: 768px) 31vw, 46vw";
  return (
    <Band className="bg-(--client-ink)">
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        <Aparece className="lg:col-span-5">
          <h2 className="titulo-seccion">{c.brand.title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-6 lg:col-start-7">
          <p className="text-lead text-white/80">{c.brand.body}</p>
        </Aparece>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:grid-cols-12 md:gap-6">
        <Aparece className="col-span-2 md:col-span-8 md:row-span-2">
          <div className={`${cell} aspect-[3/2] md:aspect-auto md:h-full`}>
            {piece(
              "lumio-portada-3d.jpg",
              c.brand.alts.star,
              "(min-width: 768px) 62vw, 92vw"
            )}
          </div>
        </Aparece>
        <Aparece retraso={0.08} className="md:col-span-4">
          <div className={`${cell} aspect-square`}>
            {piece("bv-tipografia.jpg", c.brand.alts.type, small)}
          </div>
        </Aparece>
        <Aparece retraso={0.12} className="md:col-span-4">
          <div className={`${cell} aspect-square`}>
            {piece("bv-paleta.jpg", c.brand.alts.palette, small)}
          </div>
        </Aparece>
      </div>
    </Band>
  );
}

export default function LumiolearnContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={NIGHT}
        titulo={c.titulo}
        logo={{
          src: "/images/highlights/logos/lumiolearn.png",
          width: 757,
          height: 160,
          alt: "LumioLearn",
        }}
        heroe={{
          src: `${IMG}/photo-cafe.jpg`,
          srcMovil: `${IMG}/photo-cafe-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <Course c={c} lang={lang} />
          <Academies c={c} />
          <Tutor c={c} />
          <Behind c={c} />
          <Brand c={c} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#7A35D6", dark: "#A96BF5", deep: NIGHT }}
        next={{
          name: "Bookit",
          tagline: c.nextTagline,
          href: "/casos-de-exito/bookit",
          image: "/images/proyects/bookit/bk-celular-silla.jpg",
        }}
        // MainTech is a client supported on Lumio, not LumioLearn: they are not shown side by side
        hide={["maintech"]}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="lumiolearn" />
        <CaseContactCTA />
      </div>
    </>
  );
}
