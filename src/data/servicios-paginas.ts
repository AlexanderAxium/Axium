/**
 * Las páginas de los seis servicios (2026-10-22), sobre un mismo molde (PaginaServicio) al modo
 * de cheesecakelabs.com/services/*. Alexander: «mejora cada servicio, toma de referencia
 * cheesecakelabs.com, es más ordenado que nosotros».
 *
 * Acá van los datos que no se traducen: la ruta, el servicio con el que tiende el puente, los
 * casos (solo los que existen: cada métrica sale de la ficha del caso, src/data/cases) y los
 * metadatos. Los textos están en locales/{es,en,pt}/services.json → paginas.<id>.
 */

import type { AltPorIdioma } from "~/lib/alt";

// 2026-11-17 (Alexander, opción A): seis servicios en el inicio —web, apps, software, ia, cloud y marca—. «diseno» se
// repartió entre «apps» (UX/UI) y «marca» (branding + marketing); IoT pasó a Software a medida en el inicio, pero su
// página sigue publicada.
// 2026-11-30 (SEO-86/87): «web» pasa a ser Diseño de páginas web y las tiendas tienen su página propia
export type IdServicio =
  | "web"
  | "tiendas"
  | "apps"
  | "software"
  | "ia"
  | "cloud"
  | "marca"
  | "iot"
  | "sistemasWeb"
  | "empresariales";

export type CasoServicio = {
  slug: string;
  cliente: string;
  portada: string;
  /** el vídeo que aparece al pasar el ratón por la tarjeta (de la UI del caso) */
  video?: string;
  /** object-position de la portada, si el recorte por defecto la corta mal */
  encuadre?: string;
};

/**
 * El proyecto contado en detalle. Con caso, sus textos (reto, solución y lo que incluyó) salen de
 * su ficha (locales/<l>/cases.json, copiados a services.json → paginas.<id>.detalle). Sin caso (IoT
 * y cloud), la sección muestra cómo se arma el sistema. «mosaico» enseña piezas reales del
 * trabajo; «flujo» dibuja el recorrido de los datos.
 */
export type DetalleServicio = {
  caso: string | null;
  cliente?: string;
  tipo: "mosaico" | "flujo";
  /** La foto del panel del proyecto: se funde en el navy por la izquierda (oscura, con el tema a la derecha) */
  foto?: { src: string; encuadre?: string };
  /** `alt`: lo que muestra cada pieza (los mismos textos que su caso) */
  imagenes?: {
    src: string;
    ancho: 1 | 2;
    estira?: boolean;
    alt: AltPorIdioma;
  }[];
};

/**
 * Lo que se ve al elegir cada una de las seis cosas de «qué hacemos» (round 5, «más visual, más
 * interactivo»): una pieza real del caso del ejemplo, o, donde no hay caso (IoT, cloud y algunas
 * sueltas), una foto del tema (OpenAI, taller-servicios/2026-10). `{l}` se cambia por el idioma.
 */
export type MedioServicio = { src: string; video?: string; encuadre?: string };

export type PaginaServicioDatos = {
  slug: string;
  relacionado: IdServicio;
  /** uno por cada cosa de «qué hacemos», en el mismo orden */
  medios: MedioServicio[];
  detalle: DetalleServicio;
  casos: CasoServicio[];
  meta: { titulo: string; descripcion: string };
};

export const PAGINAS_SERVICIO: Record<IdServicio, PaginaServicioDatos> = {
  // SEO-86 (2026-11-30): una página por búsqueda. «Diseño de páginas web» deja las tiendas a su página propia y
  // tiende el puente hacia ella; la URL vieja /servicios/web-and-apps redirige aquí (next.config.js)
  web: {
    slug: "diseno-paginas-web",
    relacionado: "tiendas",
    // Los ejemplos siguen el orden del portafolio (CASE_ORDER en src/lib/case-translations.ts): es la prioridad de
    // Alexander entre sus proyectos (2026-11-30: «siempre tienes que revisar el orden del portafolio»)
    // Capturas 4:3 de los sitios en vivo (2026-11-30): las panorámicas se recortaban en el marco
    medios: [
      { src: "/images/proyects/maintech/maintech-captura-web.jpg" },
      { src: "/images/proyects/redesvip/redesvip-captura-web.jpg" },
      { src: "/images/proyects/sportt/sportt-portada-celular.jpg" },
      { src: "/images/proyects/villacer/villacer-captura-movil.jpg" },
      { src: "/images/proyects/fenalsa/fenalsa-captura-web.jpg" },
      { src: "/images/servicios/marca-medicion.jpg" },
    ],
    detalle: {
      caso: "daesurmotors",
      cliente: "Daesur Motors",
      tipo: "mosaico",
      foto: { src: "/images/proyects/daesurmotors/daesur-portada-monitor.jpg" },
      imagenes: [
        {
          src: "/images/proyects/daesurmotors/daesurmotors-captura-web.jpg",
          ancho: 2,
          estira: true,
          alt: {
            es: "La portada de daesurmotors.com con sus refrigerantes",
            en: "The daesurmotors.com home page with its coolants",
            pt: "A página inicial de daesurmotors.com com seus refrigerantes",
          },
        },
        {
          src: "/images/proyects/daesurmotors/daesurmotors-captura-movil.jpg",
          ancho: 1,
          alt: {
            es: "Los aceites de Daesur Motors en el celular",
            en: "Daesur Motors oils on a phone",
            pt: "Os óleos da Daesur Motors no celular",
          },
        },
        {
          src: "/images/proyects/daesurmotors/daesurmotors-captura-movil-2.jpg",
          ancho: 1,
          alt: {
            es: "La web de Daesur Motors en el celular, más abajo en la portada",
            en: "The Daesur Motors site on a phone, further down the home page",
            pt: "O site da Daesur Motors no celular, mais abaixo na página inicial",
          },
        },
        {
          src: "/images/proyects/daesurmotors/daesurmotors-captura-catalogo.jpg",
          ancho: 2,
          alt: {
            es: "El catálogo de repuestos y lubricantes de Daesur Motors, con categorías y rango de precios",
            en: "The Daesur Motors parts and lubricants catalog, with categories and price range",
            pt: "O catálogo de peças e lubrificantes da Daesur Motors, com categorias e faixa de preço",
          },
        },
        {
          src: "/images/proyects/daesurmotors/daesurmotors-captura-servicios.jpg",
          ancho: 2,
          alt: {
            es: "Los servicios de taller de Daesur Motors",
            en: "The Daesur Motors workshop services",
            pt: "Os serviços de oficina da Daesur Motors",
          },
        },
      ],
    },
    casos: [
      {
        slug: "maintech",
        cliente: "MainTech",
        portada: "/images/proyects/maintech/mt-portada-panel-v2.jpg",
      },
      {
        slug: "villacer",
        cliente: "Villacer",
        portada: "/images/proyects/villacer/villacer-portada-tarjetas.jpg",
      },
      {
        slug: "fenalsa",
        cliente: "Fenalsa",
        portada: "/images/proyects/fenalsa/fenalsa-hero.jpg",
      },
    ],
    meta: {
      titulo: "Diseño de páginas web en Lima para empresas | Axium",
      descripcion:
        "Diseño de páginas web para empresas en Lima y todo el Perú: webs corporativas y landing pages rápidas, fáciles de editar y listas para Google.",
    },
  },
  // SEO-87 (2026-11-30): las tiendas, con Aurore en detalle y ANJ y Sportt como casos (el orden del portafolio)
  tiendas: {
    slug: "tiendas-virtuales",
    relacionado: "software",
    medios: [
      {
        src: "/images/proyects/anjsports/anj-web.jpg",
        video: "/images/proyects/anjsports/anj-web.mp4",
      },
      { src: "/images/proyects/anjsports/anj-moviles.jpg" },
      {
        src: "/images/proyects/vendiq/vq-como-v3.jpg",
        video: "/images/proyects/vendiq/vq-como-v3.mp4",
      },
      {
        src: "/images/proyects/clefast/cf-catalogo.jpg",
        encuadre: "center 40%",
      },
      { src: "/images/proyects/3bprofactory/3b-portada-tablet.jpg" },
      { src: "/images/proyects/sportt/sportt-portada-celular.jpg" },
    ],
    detalle: {
      caso: "aurore",
      cliente: "Aurore",
      tipo: "mosaico",
      foto: { src: "/images/proyects/aurore/aurore-portada-laptop.jpg" },
      imagenes: [
        {
          src: "/images/proyects/aurore/av-hero.jpg",
          ancho: 2,
          estira: true,
          alt: {
            es: "La portada de la tienda de Aurore",
            en: "The Aurore store home page",
            pt: "A página inicial da loja Aurore",
          },
        },
        {
          src: "/images/proyects/aurore/av-fragancia-celular.jpg",
          ancho: 1,
          alt: {
            es: "La ficha de una fragancia de Aurore en el celular",
            en: "An Aurore fragrance page on a phone",
            pt: "A página de uma fragrância da Aurore no celular",
          },
        },
        {
          src: "/images/proyects/aurore/av-probar-movil.jpg",
          ancho: 1,
          alt: {
            es: "Elegir entre el frasco y el decant en la tienda de Aurore",
            en: "Choosing between the bottle and the decant in the Aurore store",
            pt: "Escolher entre o frasco e o decant na loja Aurore",
          },
        },
        {
          src: "/images/proyects/aurore/av-presentaciones.jpg",
          ancho: 2,
          alt: {
            es: "Las presentaciones de un perfume dentro del mismo producto en Aurore",
            en: "A perfume's sizes inside the same product at Aurore",
            pt: "As apresentações de um perfume dentro do mesmo produto na Aurore",
          },
        },
        {
          src: "/images/proyects/aurore/av-buscar-tableta.jpg",
          ancho: 2,
          alt: {
            es: "Buscar perfumes por casa, por nota y por ocasión en Aurore",
            en: "Searching perfumes by house, note and occasion at Aurore",
            pt: "Buscar perfumes por casa, nota e ocasião na Aurore",
          },
        },
      ],
    },
    casos: [
      {
        slug: "anjsports",
        cliente: "ANJ Sports",
        portada: "/images/proyects/anjsports/anj-portada-celulares.jpg",
      },
      {
        slug: "sportt",
        cliente: "Sportt",
        portada: "/images/proyects/sportt/sportt-portada-celular.jpg",
      },
    ],
    meta: {
      titulo: "Tiendas virtuales para tu negocio en Perú | Axium",
      descripcion:
        "Creamos tu tienda virtual con tu marca: catálogo con stock en vivo, pagos con Mercado Pago, Culqi o PayPal, envíos y boletas y facturas SUNAT.",
    },
  },
  // Apps y diseño de producto: las apps (antes en Webs) y el UX/UI y los sistemas de diseño (antes en Diseño)
  apps: {
    slug: "desarrollo-de-aplicaciones-moviles",
    relacionado: "software",
    medios: [
      {
        src: "/images/proyects/rematch/rm-movil.jpg",
        video: "/images/proyects/rematch/rm-movil.mp4",
      },
      {
        src: "/images/proyects/rematch/rm-web.jpg",
        video: "/images/proyects/rematch/rm-web.mp4",
      },
      { src: "/images/servicios/diseno-prototipos.jpg" },
      {
        src: "/images/proyects/vendiq/bv-tipografia-v3.jpg",
        encuadre: "center 30%",
      },
      { src: "/images/proyects/rematch/rm-moviles.jpg" },
      { src: "/images/proyects/bookit/bk-heroe-movil.jpg" },
    ],
    detalle: {
      caso: "rematch",
      cliente: "Rematch",
      foto: { src: "/images/proyects/rematch/rematch-portada-noche-v2.jpg" },
      tipo: "mosaico",
      imagenes: [
        {
          src: "/images/proyects/rematch/rm-pasos.jpg",
          ancho: 2,
          estira: true,
          alt: {
            es: "Los tres pasos para empezar en Rematch: elegir los módulos, cargar las canchas y compartir el enlace",
            en: "The three steps to start on Rematch: choose the modules, add the courts and share the link",
            pt: "Os três passos para começar no Rematch: escolher os módulos, cadastrar as quadras e compartilhar o link",
          },
        },
        {
          src: "/images/proyects/rematch/rm-componentes-v2.jpg",
          ancho: 1,
          alt: {
            es: "Componentes de la interfaz de Rematch: buscador, horarios, planes y tarjetas por deporte",
            en: "Rematch interface components: search, time slots, plans and sport cards",
            pt: "Componentes da interface do Rematch: busca, horários, planos e cartões por esporte",
          },
        },
        {
          src: "/images/proyects/rematch/rm-c-torneo-v2.jpg",
          ancho: 1,
          alt: {
            es: "La tarjeta de un torneo de tenis de mesa en Rematch",
            en: "A table tennis tournament card on Rematch",
            pt: "O cartão de um torneio de tênis de mesa no Rematch",
          },
        },
        {
          src: "/images/proyects/rematch/rm-web.jpg",
          ancho: 2,
          alt: {
            es: "La portada de rematch.pe en el navegador, con la agenda del día en el celular",
            en: "The rematch.pe home page in a browser, with the day's schedule on a phone",
            pt: "A página inicial do rematch.pe no navegador, com a agenda do dia no celular",
          },
        },
        {
          src: "/images/proyects/rematch/rm-marca-iconos.jpg",
          ancho: 2,
          alt: {
            es: "El set de íconos de Rematch, en versión clara y oscura",
            en: "The Rematch icon set, in light and dark versions",
            pt: "O conjunto de ícones do Rematch, nas versões clara e escura",
          },
        },
      ],
    },
    casos: [
      {
        slug: "bookit",
        cliente: "Bookit",
        portada: "/images/proyects/bookit/bk-celular-silla.jpg",
      },
      {
        slug: "lumiolearn",
        cliente: "LumioLearn",
        portada: "/images/proyects/lumiolearn/lumiolearn-portada-v7.jpg",
      },
    ],
    meta: {
      titulo: "Desarrollo de aplicaciones móviles en Perú | Axium",
      descripcion:
        "Desarrollo de apps para iOS y Android con un solo código: diseño UX/UI, prototipo y publicación en App Store y Google Play, con el código a tu nombre.",
    },
  },
  software: {
    slug: "desarrollo-de-software-a-medida",
    relacionado: "cloud",
    medios: [
      { src: "/images/proyects/siclo/siclo-hero.jpg" },
      { src: "/images/proyects/bookit/bk-funcion-fichas.jpg" },
      { src: "/images/proyects/feniz/fz-conexion-v2.jpg" },
      {
        src: "/images/proyects/fintrace/ft-detraccion.jpg",
        encuadre: "center 35%",
      },
      {
        src: "/images/proyects/rematch/rm-agenda.jpg",
        video: "/images/proyects/rematch/rm-agenda.mp4",
      },
      {
        src: "/images/proyects/clefast/cf-mudanza-{l}.jpg",
        encuadre: "left center",
      },
    ],
    detalle: {
      caso: "fintrace",
      cliente: "Fintrace",
      tipo: "flujo",
      foto: {
        src: "/images/proyects/fintrace/ft-portada.jpg",
        encuadre: "22% center",
      },
    },
    casos: [
      {
        slug: "rematch",
        cliente: "Rematch",
        portada: "/images/proyects/rematch/rematch-portada-noche-v2.jpg",
        video: "/images/proyects/rematch/rm-pasos.mp4",
      },
      // SEO-79 (2026-12-07): dos casos más de software, en el orden del portafolio
      {
        slug: "ambientalpe",
        cliente: "AmbientalPE",
        portada: "/images/proyects/ambientalpe/ambientalpe-portada-celular.jpg",
      },
      {
        slug: "feniz",
        cliente: "Feniz",
        portada: "/images/proyects/feniz/fz-portada-monitor.jpg",
        video: "/images/proyects/feniz/fz-sitio-panel.mp4",
      },
      {
        slug: "siclo",
        cliente: "Siclo",
        portada: "/images/proyects/siclo/siclo-hero.jpg",
      },
    ],
    meta: {
      titulo: "Desarrollo de software a medida en Perú | Axium",
      descripcion:
        "Desarrollo de software a medida para empresas en Lima y todo el Perú: ERP, CRM, sistemas internos e integraciones con SUNAT, con el código a tu nombre.",
    },
  },
  ia: {
    slug: "inteligencia-artificial-para-empresas",
    relacionado: "iot",
    medios: [
      { src: "/images/proyects/feniz/fz-ea-{l}.jpg", encuadre: "left center" },
      {
        src: "/images/proyects/lumiolearn/lu-experiencia.jpg",
        video: "/images/proyects/lumiolearn/lu-experiencia.mp4",
      },
      { src: "/images/servicios/ia-whatsapp.jpg" },
      {
        src: "/images/proyects/fintrace/ft-documentos.jpg",
        encuadre: "center 30%",
      },
      { src: "/images/proyects/fintrace/ft-cxc.jpg", encuadre: "left center" },
      {
        src: "/images/proyects/vendiq/vq-asistente-v3.jpg",
        video: "/images/proyects/vendiq/vq-asistente-v3.mp4",
      },
    ],
    detalle: {
      caso: "lumiolearn",
      cliente: "LumioLearn",
      tipo: "flujo",
      foto: {
        src: "/images/highlights/lumiolearn-v12.jpg",
        encuadre: "55% center",
      },
    },
    casos: [
      {
        slug: "feniz",
        cliente: "Feniz",
        portada: "/images/proyects/feniz/fz-portada-monitor.jpg",
        video: "/images/proyects/feniz/fz-sitio-panel.mp4",
      },
      {
        slug: "vendiq",
        cliente: "Vendiq",
        portada: "/images/proyects/vendiq/vq-cielo.jpg",
        video: "/images/proyects/vendiq/vq-cielo.mp4",
      },
    ],
    meta: {
      titulo: "Inteligencia artificial para empresas en Perú | Axium",
      descripcion:
        "Asistentes con los datos de tu empresa, agentes que hacen tareas y automatizaciones por WhatsApp o correo, conectados a tus sistemas y medidos en uso real.",
    },
  },
  // Sin casos: todavía no hay un proyecto de IoT que mostrar, y no se inventa uno
  iot: {
    slug: "soluciones-iot",
    relacionado: "ia",
    medios: [
      { src: "/images/servicios/iot-monitoreo.jpg" },
      { src: "/images/servicios/iot-alertas.jpg" },
      { src: "/images/servicios/iot-integracion.jpg" },
      { src: "/images/servicios/iot-plataforma.jpg" },
      { src: "/images/servicios/iot-flotas.jpg" },
      { src: "/images/servicios/iot-predictivo.jpg" },
    ],
    detalle: { caso: null, tipo: "flujo" },
    casos: [],
    meta: {
      titulo: "Soluciones IoT para empresas en Perú | Axium",
      descripcion:
        "Sensores, equipos y máquinas conectados a tu sistema: monitoreo en tiempo real, alertas y tableros para tu planta, flota o almacén, con todo el historial.",
    },
  },
  cloud: {
    slug: "cloud-y-soporte-tecnico",
    relacionado: "software",
    medios: [
      { src: "/images/servicios/cloud-alojamiento.jpg" },
      { src: "/images/servicios/cloud-despliegues.jpg" },
      { src: "/images/servicios/cloud-respaldos.jpg" },
      { src: "/images/servicios/cloud-monitoreo.jpg" },
      { src: "/images/servicios/cloud-seguridad.jpg" },
      { src: "/images/servicios/cloud-soporte.jpg" },
    ],
    detalle: { caso: null, tipo: "flujo" },
    casos: [],
    meta: {
      titulo: "Cloud, seguridad y soporte técnico en Perú | Axium",
      descripcion:
        "Alojamiento, despliegues automáticos, respaldos, monitoreo y seguridad para que tu web o tu sistema sigan funcionando, con soporte directo por WhatsApp.",
    },
  },
  // Marca y crecimiento: el branding de la antigua página de diseño (Alyer, MainTech, Aurore) más el marketing mensual
  marca: {
    slug: "branding-y-marketing-digital",
    relacionado: "web",
    medios: [
      { src: "/images/proyects/aurore/aurore-portada-yeso.jpg" },
      { src: "/images/proyects/alyer/al-chaleco-plano.jpg" },
      // redes, publicidad y medición: fotos del tema (OpenAI, taller-servicios/2026-11), sin caso propio todavía
      { src: "/images/servicios/marca-redes.jpg" },
      { src: "/images/servicios/marca-publicidad.jpg" },
      { src: "/images/servicios/marca-medicion.jpg" },
      {
        src: "/images/proyects/rematch/rm-web.jpg",
        video: "/images/proyects/rematch/rm-web.mp4",
      },
    ],
    detalle: {
      caso: "alyer",
      cliente: "Alyer",
      foto: {
        src: "/images/proyects/alyer/al-hero.jpg",
        encuadre: "70% center",
      },
      tipo: "mosaico",
      // retícula de cuatro columnas: las de 2:1 ocupan dos, las cuadradas una (alturas iguales)
      imagenes: [
        // comparte fila con dos cuadradas: se estira a su altura (con aspect 2:1 medía 6 px más, el medio hueco)
        {
          src: "/images/proyects/alyer/al-camion.jpg",
          ancho: 2,
          estira: true,
          alt: {
            es: "Tractocamión y semirremolque con la rotulación de Alyer Transportes",
            en: "Tractor unit and semi-trailer with Alyer Transportes livery",
            pt: "Cavalo mecânico e semirreboque com a plotagem da Alyer Transportes",
          },
        },
        {
          src: "/images/proyects/alyer/al-simbolo-marca.jpg",
          ancho: 1,
          alt: {
            es: "El símbolo de Alyer en blanco y rojo: la «A» fragmentada y orientada a la derecha",
            en: "Alyer's symbol in white and red: the fragmented A, facing right",
            pt: "O símbolo da Alyer em branco e vermelho: o «A» fragmentado e orientado à direita",
          },
        },
        {
          src: "/images/proyects/alyer/al-chaleco-espalda.jpg",
          ancho: 1,
          alt: {
            es: "Un trabajador de espaldas con el chaleco reflectivo de Alyer y la dirección web bajo el logotipo",
            en: "A worker seen from behind in the Alyer hi-vis vest, with the web address under the logotype",
            pt: "Um trabalhador de costas com o colete refletivo da Alyer e o endereço web sob o logotipo",
          },
        },
        {
          src: "/images/proyects/alyer/al-manual.jpg",
          ancho: 2,
          alt: {
            es: "Quince láminas del manual de marca de Alyer Transportes",
            en: "Fifteen pages of the Alyer Transportes brand manual",
            pt: "Quinze lâminas do manual de marca da Alyer Transportes",
          },
        },
        {
          src: "/images/proyects/alyer/al-brochure.jpg",
          ancho: 2,
          alt: {
            es: "Páginas del brochure comercial de Alyer Producción",
            en: "Pages of the Alyer Producción commercial brochure",
            pt: "Páginas do brochure comercial da Alyer Producción",
          },
        },
      ],
    },
    casos: [
      {
        slug: "maintech",
        cliente: "MainTech",
        portada: "/images/proyects/maintech/mt-portada-panel-v2.jpg",
      },
      {
        slug: "aurore",
        cliente: "Aurore",
        portada: "/images/proyects/aurore/aurore-portada-estandar.jpg",
        video: "/images/proyects/aurore/av-portada-mostrador.mp4",
      },
    ],
    meta: {
      titulo: "Branding y marketing digital en Lima | Axium",
      descripcion:
        "Identidad visual y manual de marca por proyecto, y marketing digital mensual: redes, publicidad en Meta y Google y SEO, medidos con los datos de tu web.",
    },
  },
  // SEO-102 (2026-12-07): sistemas que se usan desde el navegador (intranets, portales, paneles); no compite con
  // software a medida, que es la visión completa. Los casos, en el orden del portafolio.
  // SEO-139 (2026-12-11): AmbientalPE en detalle, the first CLIENT system in CASE_ORDER (the ones above it are
  // stores, sites, brands or our own products, Fintrace included); Feniz moves to the cards
  sistemasWeb: {
    slug: "sistemas-web",
    relacionado: "empresariales",
    medios: [
      {
        src: "/images/proyects/feedback-management/feedback-management-desc.jpg",
      },
      { src: "/images/proyects/feniz/fz-heroe-trader.jpg" },
      { src: "/images/proyects/siclo/siclo-hero.jpg" },
      { src: "/images/proyects/feniz/fz-portada-panel.jpg" },
      {
        src: "/images/proyects/feedback-management/feedback-management-hero.jpg",
      },
      { src: "/images/proyects/fintrace/ft-cxc.jpg", encuadre: "left center" },
    ],
    detalle: {
      caso: "ambientalpe",
      cliente: "AmbientalPE",
      tipo: "mosaico",
      foto: { src: "/images/proyects/ambientalpe/amb-mockup.png" },
      imagenes: [
        {
          src: "/images/proyects/ambientalpe/ambientalpe-hero.png",
          ancho: 2,
          alt: {
            es: "La web de AmbientalPE en una tablet, con sus servicios de estrategia, asesoramiento y calidad",
            en: "The AmbientalPE website on a tablet, with its strategy, advisory and quality services",
            pt: "O site da AmbientalPE em um tablet, com seus serviços de estratégia, assessoria e qualidade",
          },
        },
        {
          src: "/images/proyects/ambientalpe/ambientalpe-portada-celular.jpg",
          ancho: 2,
          alt: {
            es: "La portada de ambientalpe.com en el celular",
            en: "The ambientalpe.com home page on a phone",
            pt: "A página inicial de ambientalpe.com no celular",
          },
        },
      ],
    },
    casos: [
      {
        slug: "feniz",
        cliente: "Feniz",
        portada: "/images/proyects/feniz/fz-portada-monitor.jpg",
        video: "/images/proyects/feniz/fz-sitio-panel.mp4",
      },
      {
        slug: "feedback-management",
        cliente: "Feedback Management",
        portada:
          "/images/proyects/feedback-management/feedback-management-hero.jpg",
      },
    ],
    meta: {
      titulo: "Desarrollo de sistemas web en Perú | Axium",
      descripcion:
        "Desarrollo de sistemas web para empresas en Perú: intranets, portales de clientes y proveedores, paneles de gestión y plataformas con usuarios y roles.",
    },
  },
  // SEO-103 (2026-12-07): ERP, CRM e inventario a medida.
  // SEO-139 (2026-12-11): AmbientalPE en detalle, closing the custom vs off-the-shelf ERP comparison: it is the
  // first CLIENT system in CASE_ORDER (Fintrace is our own product). Siclo moves to the cards
  empresariales: {
    slug: "sistemas-empresariales",
    relacionado: "sistemasWeb",
    medios: [
      { src: "/images/proyects/ambientalpe/ambientalpe-hero.png" },
      {
        src: "/images/proyects/feedback-management/feedback-management-desc.jpg",
      },
      {
        src: "/images/proyects/fintrace/ft-extracto.jpg",
        encuadre: "center 35%",
      },
      {
        src: "/images/proyects/fintrace/ft-detraccion.jpg",
        encuadre: "center 35%",
      },
      {
        src: "/images/proyects/fintrace/ft-cobranza.jpg",
        encuadre: "left center",
      },
      { src: "/images/proyects/siclo/siclo-hero.jpg" },
    ],
    detalle: {
      caso: "ambientalpe",
      cliente: "AmbientalPE",
      tipo: "flujo",
      foto: { src: "/images/proyects/ambientalpe/amb-mockup.png" },
    },
    casos: [
      {
        slug: "fintrace",
        cliente: "Fintrace",
        portada: "/images/proyects/fintrace/ft-portada.jpg",
      },
      {
        slug: "siclo",
        cliente: "Siclo",
        portada: "/images/proyects/siclo/siclo-hero.jpg",
      },
    ],
    // SEO-139: «ERP a medida» up front; the cost guide owns «cuánto cuesta» and SEO-119 «software a medida o enlatado»
    meta: {
      titulo: "ERP a medida en Perú y sistemas empresariales | Axium",
      descripcion:
        "ERP a medida para empresas en Perú: ventas, inventario, compras y facturación SUNAT por etapas, frente a un ERP de mercado y con el código a tu nombre.",
    },
  },
};

export const rutaServicio = (id: IdServicio) =>
  `/servicios/${PAGINAS_SERVICIO[id].slug}`;
