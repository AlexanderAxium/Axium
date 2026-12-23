"use client";

import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  CaseStory,
  STORY_LABELS,
  type StoryBlock,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Long case page for Dakota Fit (dakota.fit), vegan snack bars made in Lima. Added 2026-12-16.
 *
 * Scope: the store. A headless storefront on Vendiq with flavour pages, packs you assemble, a side
 * cart and an order step with motorbike delivery for Lima and Callao. Same shape as Clefast: one
 * long act (the store) plus the order chapter.
 *
 * Where each image comes from:
 *   · Every screen is a real capture of dakota.fit in production (2026-12-15).
 *   · The product scenes were composed around the real photo of each bar (the bar is pasted back
 *     over the generated background), in the wine and cream palette of the box.
 *   · Nobody is presented as Bárbara, the founder: there is no photo of her.
 *
 * `results` stays EMPTY on purpose: there is no sales data yet. Online payment is not claimed
 * either: the Mercado Pago account of the brand is still pending.
 */

const IMG = "/images/proyects/dakotafit";

type Copy = {
  tagline: string;
  meta: [string, string][];
  statement: string;
  context: string;
  highlightsTitle: [string, string];
  highlights: { lead: string; text: string }[];
  challengeTitle: string;
  challenge: string;
  acto: { index: string; title: [string, string]; body: string };
  packTitle: string;
  pack: string;
  outcomesTitle: string;
  outcomes: string;
  stackTitle: string;
  stack: string[];
  leads: { portada: string; escenas: string; tienda: string; pedido: string };
  pies: {
    portada: string;
    ficha: string;
    corte: string;
    escenas: string;
    caja: string;
    carrito: string;
    tienda: string;
    pedido: string;
  };
  alt: {
    portada: string;
    ficha: string;
    corte: string;
    escenas: string;
    caja: string;
    carrito: string;
    tienda: string;
    pedido: string;
  };
  nextTagline: string;
};

const COPY: Record<StoryLang, Copy> = {
  es: {
    tagline:
      "Una tienda de snickers veganos que da antojo y prueba lo que lleva cada capa",
    meta: [
      ["Estado", "En producción"],
      [
        "Entregables",
        "Tienda online, fichas por sabor, packs, pedido con entrega",
      ],
      ["Industria", "Snacks saludables"],
      ["Plataforma", "Web (tienda) sobre Vendiq"],
    ],
    statement:
      "Dakota Fit dejó la carta en PDF y el chat de preguntas por una tienda propia donde cada sabor se ve por dentro antes de pedirlo.",
    context:
      "Dakota Fit hace snickers veganos en Lima: base de harina de almendra y avena, bañados en chocolate 55 % cacao, sin gluten y sin azúcar refinada. Vendía con una carta de once páginas y WhatsApp. Construimos dakota.fit sobre Vendiq, nuestra plataforma de comercio, con su paleta vino y crema.",
    highlightsTitle: ["Lo que", "hicimos"],
    highlights: [
      {
        lead: "Una ficha por sabor",
        text: "seis sabores, cada uno con su escena, su foto real y lo que lleva.",
      },
      {
        lead: "El corte, capa por capa",
        text: "cada capa numerada con el nombre de su ingrediente.",
      },
      {
        lead: "Packs que armas tú",
        text: "packs de 4 y de 8: eliges los sabores y el precio de pack se aplica solo.",
      },
      {
        lead: "Carrito lateral",
        text: "se abre al agregar, con el subtotal y el ahorro del pack a la vista.",
      },
      {
        lead: "Entrega en motorizado",
        text: "a Lima y Callao: el envío se calcula con el distrito al finalizar.",
      },
      {
        lead: "Los sellos de la caja",
        text: "vegano, sin gluten, sin lácteos, sin azúcar refinada, 55 % cacao y fruto del monje.",
      },
    ],
    challengeTitle: "Reto",
    challenge:
      "Un snack saludable carga con una sospecha: que sabe a cartón. La carta en PDF decía qué lleva cada barra, pero no lo mostraba, y cada pedido empezaba con las mismas preguntas: qué lleva, cuánto sale el pack, si llega a mi distrito. La tienda tenía que contestarlas antes de que alguien escribiera.",
    acto: {
      index: "Acto 01",
      title: ["El pedido,", "de punta a punta"],
      body: "Armar la caja, revisar el carrito y finalizar sin salir de dakota.fit. El pedido entra numerado al panel de Vendiq de la marca y abre WhatsApp con su número para coordinar la entrega. Todo lo que sigue es captura real de la tienda en producción.",
    },
    packTitle: "El pack se arma, no se adivina",
    pack: "En la carta, un pack era una línea de texto y los sabores se negociaban por chat. Ahora el pack de 4 o de 8 es una caja con sus casillas: el comprador elige sabor por sabor, ve cuántos le faltan y el carrito descuenta el ahorro sin cupones.",
    outcomesTitle: "Lo entregado",
    outcomes:
      "dakota.fit está en producción con seis sabores, trufitas, packs de 4 y de 8, carrito y pedido con entrega en motorizado a Lima y Callao. No publicamos cifras de venta: la tienda es nueva y todavía no hay datos que mostrar.",
    stackTitle: "Disciplinas y tecnología",
    stack: [
      "Diseño UX/UI",
      "Desarrollo web",
      "Comercio electrónico",
      "Fotografía de producto",
      "SEO técnico",
      "Accesibilidad",
      "Vendiq",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
    ],
    leads: {
      portada:
        "La portada vende los dos packs de 4 y deja los sellos de la caja corriendo al pie.",
      escenas:
        "Cada sabor tiene su color y su escena, armada alrededor de la foto real de la barra.",
      tienda:
        "La tienda filtra por línea: premium, clásicos y trufitas, con el pack siempre a la mano.",
      pedido:
        "El pedido pide lo justo para entregar: nombre, contacto, distrito y dirección.",
    },
    pies: {
      portada: "dakota.fit: la portada, con el pack de 4 premium.",
      ficha:
        "La ficha de Frutos Rojos en el celular, con su escena y su sabor.",
      corte: "«Por dentro»: el corte real del snicker, capa por capa.",
      escenas: "Las escenas de los seis sabores, cada una en su color.",
      caja: "Arma tu caja: el pack de 4 premium, sabor por sabor.",
      carrito: "El carrito lateral, con el precio de pack ya aplicado.",
      tienda: "dakota.fit/tienda: las líneas y la banda de packs.",
      pedido: "dakota.fit/pedido: contacto, entrega en motorizado y resumen.",
    },
    alt: {
      portada:
        "La portada de dakota.fit con los cuatro snickers premium apilados bajo un hilo de chocolate, junto a su caja vino",
      ficha:
        "La ficha del snicker de Frutos Rojos de Dakota Fit abierta en un celular",
      corte:
        "El corte del snicker de Frutos Rojos con sus tres capas numeradas y sus ingredientes",
      escenas:
        "Seis snickers de Dakota Fit, cada uno sobre un fondo de su color con sus ingredientes",
      caja: "El armador del pack de 4 premium con un selector por sabor en el celular",
      carrito:
        "El carrito lateral de dakota.fit con cuatro snickers y el descuento del pack",
      tienda:
        "La tienda de dakota.fit con los filtros por línea y los snickers de pie",
      pedido:
        "El paso de pedido de dakota.fit con los datos de contacto, el distrito y el resumen",
    },
    nextTagline:
      "El sitio de una fundación que tiene que hablarle a dos personas opuestas",
  },
  en: {
    tagline:
      "A vegan snack bar store that makes you crave them and proves what is in every layer",
    meta: [
      ["Status", "In production"],
      [
        "Deliverables",
        "Online store, flavour pages, packs, order with delivery",
      ],
      ["Industry", "Healthy snacks"],
      ["Platform", "Web (store) on Vendiq"],
    ],
    statement:
      "Dakota Fit swapped its PDF menu and a chat full of questions for its own store, where every flavour is seen from the inside before ordering.",
    context:
      "Dakota Fit makes vegan snack bars in Lima: an almond flour and oat base, coated in 55 % cacao chocolate, gluten free and without refined sugar. It sold with an eleven-page menu and WhatsApp. We built dakota.fit on Vendiq, our commerce platform, in its wine and cream palette.",
    highlightsTitle: ["What we", "made"],
    highlights: [
      {
        lead: "A page per flavour",
        text: "six flavours, each with its scene, its real photo and what goes in it.",
      },
      {
        lead: "The cut, layer by layer",
        text: "every layer numbered with the name of its ingredient.",
      },
      {
        lead: "Packs you build",
        text: "packs of 4 and 8: you pick the flavours and the pack price applies itself.",
      },
      {
        lead: "Side cart",
        text: "it opens when you add a bar, with the subtotal and the pack saving in view.",
      },
      {
        lead: "Motorbike delivery",
        text: "to Lima and Callao: shipping is worked out from the district at checkout.",
      },
      {
        lead: "The box's seals",
        text: "vegan, gluten free, dairy free, no refined sugar, 55 % cacao and monk fruit.",
      },
    ],
    challengeTitle: "Challenge",
    challenge:
      "A healthy snack carries a suspicion: that it tastes like cardboard. The PDF menu said what each bar had in it but did not show it, and every order started with the same questions: what is in it, how much is the pack, does it reach my district. The store had to answer them before anyone wrote.",
    acto: {
      index: "Act 01",
      title: ["The order,", "end to end"],
      body: "Build the box, check the cart and finish without leaving dakota.fit. The order lands numbered in the brand's Vendiq panel and opens WhatsApp with its number to arrange delivery. Everything that follows is a real screenshot of the live store.",
    },
    packTitle: "A pack is built, not guessed",
    pack: "On the menu a pack was a line of text and the flavours were negotiated over chat. Now the pack of 4 or 8 is a box with its slots: the buyer picks flavour by flavour, sees how many are left and the cart takes off the saving without coupons.",
    outcomesTitle: "What was delivered",
    outcomes:
      "dakota.fit is live with six flavours, truffles, packs of 4 and 8, a cart and orders with motorbike delivery to Lima and Callao. We publish no sales figures: the store is new and there is no data to show yet.",
    stackTitle: "Disciplines and technology",
    stack: [
      "UX/UI design",
      "Web development",
      "E-commerce",
      "Product photography",
      "Technical SEO",
      "Accessibility",
      "Vendiq",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
    ],
    leads: {
      portada:
        "The home page sells the two packs of 4 and keeps the box's seals running along the bottom.",
      escenas:
        "Every flavour has its colour and its scene, built around the real photo of the bar.",
      tienda:
        "The store filters by line: premium, classics and truffles, with the pack always at hand.",
      pedido:
        "The order step asks only what delivery needs: name, contact, district and address.",
    },
    pies: {
      portada: "dakota.fit: the home page, with the premium pack of 4.",
      ficha:
        "The Frutos Rojos page on a phone, with its scene and its flavour.",
      corte: "«Por dentro»: the real cut of the bar, layer by layer.",
      escenas: "The scenes of the six flavours, each in its colour.",
      caja: "Build your box: the premium pack of 4, flavour by flavour.",
      carrito: "The side cart, with the pack price already applied.",
      tienda: "dakota.fit/tienda: the lines and the packs band.",
      pedido: "dakota.fit/pedido: contact, motorbike delivery and summary.",
    },
    alt: {
      portada:
        "The dakota.fit home page with the four premium bars stacked under a stream of chocolate, next to their wine box",
      ficha: "The Dakota Fit Frutos Rojos bar page open on a phone",
      corte:
        "The cut of the Frutos Rojos bar with its three numbered layers and their ingredients",
      escenas:
        "Six Dakota Fit bars, each on a background of its colour with its ingredients",
      caja: "The premium pack of 4 builder with a selector per flavour on a phone",
      carrito: "The dakota.fit side cart with four bars and the pack discount",
      tienda:
        "The dakota.fit store with the line filters and the bars standing up",
      pedido:
        "The dakota.fit order step with contact details, the district and the summary",
    },
    nextTagline:
      "The site of a foundation that must speak to two opposite people",
  },
  pt: {
    tagline:
      "Uma loja de barras veganas que dá vontade e mostra o que leva cada camada",
    meta: [
      ["Estado", "Em produção"],
      ["Entregas", "Loja online, páginas por sabor, packs, pedido com entrega"],
      ["Indústria", "Snacks saudáveis"],
      ["Plataforma", "Web (loja) sobre o Vendiq"],
    ],
    statement:
      "A Dakota Fit trocou o cardápio em PDF e o chat de perguntas por uma loja própria, onde cada sabor é visto por dentro antes de pedir.",
    context:
      "A Dakota Fit faz barras veganas em Lima: base de farinha de amêndoa e aveia, banhadas em chocolate 55 % cacau, sem glúten e sem açúcar refinado. Vendia com um cardápio de onze páginas e WhatsApp. Construímos dakota.fit sobre o Vendiq, a nossa plataforma de comércio, com a sua paleta vinho e creme.",
    highlightsTitle: ["O que", "fizemos"],
    highlights: [
      {
        lead: "Uma página por sabor",
        text: "seis sabores, cada um com a sua cena, a sua foto real e o que leva.",
      },
      {
        lead: "O corte, camada por camada",
        text: "cada camada numerada com o nome do seu ingrediente.",
      },
      {
        lead: "Packs que você monta",
        text: "packs de 4 e de 8: você escolhe os sabores e o preço de pack se aplica sozinho.",
      },
      {
        lead: "Carrinho lateral",
        text: "abre ao adicionar, com o subtotal e a economia do pack à vista.",
      },
      {
        lead: "Entrega de moto",
        text: "para Lima e Callao: o frete é calculado pelo distrito ao finalizar.",
      },
      {
        lead: "Os selos da caixa",
        text: "vegano, sem glúten, sem lácteos, sem açúcar refinado, 55 % cacau e fruta-do-monge.",
      },
    ],
    challengeTitle: "Desafio",
    challenge:
      "Um snack saudável carrega uma suspeita: que tem gosto de papelão. O cardápio em PDF dizia o que cada barra leva, mas não mostrava, e cada pedido começava com as mesmas perguntas: o que leva, quanto custa o pack, se chega ao meu distrito. A loja tinha que respondê-las antes que alguém escrevesse.",
    acto: {
      index: "Ato 01",
      title: ["O pedido,", "de ponta a ponta"],
      body: "Montar a caixa, revisar o carrinho e finalizar sem sair de dakota.fit. O pedido entra numerado no painel do Vendiq da marca e abre o WhatsApp com o seu número para combinar a entrega. Tudo o que segue é captura real da loja em produção.",
    },
    packTitle: "O pack se monta, não se adivinha",
    pack: "No cardápio, um pack era uma linha de texto e os sabores eram negociados por chat. Agora o pack de 4 ou de 8 é uma caixa com as suas casas: o comprador escolhe sabor por sabor, vê quantos faltam e o carrinho desconta a economia sem cupons.",
    outcomesTitle: "O que foi entregue",
    outcomes:
      "dakota.fit está em produção com seis sabores, trufas, packs de 4 e de 8, carrinho e pedido com entrega de moto para Lima e Callao. Não publicamos números de venda: a loja é nova e ainda não há dados para mostrar.",
    stackTitle: "Disciplinas e tecnologia",
    stack: [
      "Design UX/UI",
      "Desenvolvimento web",
      "Comércio eletrônico",
      "Fotografia de produto",
      "SEO técnico",
      "Acessibilidade",
      "Vendiq",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
    ],
    leads: {
      portada:
        "A capa vende os dois packs de 4 e deixa os selos da caixa correndo no rodapé.",
      escenas:
        "Cada sabor tem a sua cor e a sua cena, montada em volta da foto real da barra.",
      tienda:
        "A loja filtra por linha: premium, clássicos e trufas, com o pack sempre à mão.",
      pedido:
        "O pedido pede só o que a entrega precisa: nome, contato, distrito e endereço.",
    },
    pies: {
      portada: "dakota.fit: a capa, com o pack de 4 premium.",
      ficha:
        "A página de Frutos Rojos no celular, com a sua cena e o seu sabor.",
      corte: "«Por dentro»: o corte real da barra, camada por camada.",
      escenas: "As cenas dos seis sabores, cada uma na sua cor.",
      caja: "Monte a sua caixa: o pack de 4 premium, sabor por sabor.",
      carrito: "O carrinho lateral, com o preço de pack já aplicado.",
      tienda: "dakota.fit/tienda: as linhas e a faixa de packs.",
      pedido: "dakota.fit/pedido: contato, entrega de moto e resumo.",
    },
    alt: {
      portada:
        "A capa de dakota.fit com as quatro barras premium empilhadas sob um fio de chocolate, ao lado da sua caixa vinho",
      ficha: "A página da barra Frutos Rojos da Dakota Fit aberta num celular",
      corte:
        "O corte da barra Frutos Rojos com as suas três camadas numeradas e os seus ingredientes",
      escenas:
        "Seis barras da Dakota Fit, cada uma sobre um fundo da sua cor com os seus ingredientes",
      caja: "O montador do pack de 4 premium com um seletor por sabor no celular",
      carrito:
        "O carrinho lateral de dakota.fit com quatro barras e o desconto do pack",
      tienda: "A loja de dakota.fit com os filtros por linha e as barras em pé",
      pedido:
        "O passo de pedido de dakota.fit com os dados de contato, o distrito e o resumo",
    },
    nextTagline:
      "O site de uma fundação que precisa falar com duas pessoas opostas",
  },
};

/**
 * Twelve blocks. Each text block sits between two images, there are two `pair`, and «Lo
 * entregado» goes right before the last wide image, the order step: the close shows what it says.
 */
function bloques(c: Copy): StoryBlock[] {
  return [
    {
      kind: "wide",
      lead: c.leads.portada,
      image: {
        src: `${IMG}/df-portada.jpg`,
        alt: c.alt.portada,
        caption: c.pies.portada,
        mobileSrc: `${IMG}/df-portada-movil.jpg`,
      },
    },
    { kind: "highlights", title: c.highlightsTitle, items: c.highlights },
    {
      kind: "pair",
      images: [
        { src: `${IMG}/df-ficha.jpg`, alt: c.alt.ficha, caption: c.pies.ficha },
        { src: `${IMG}/df-corte.jpg`, alt: c.alt.corte, caption: c.pies.corte },
      ],
    },
    { kind: "text", title: c.challengeTitle, body: c.challenge },
    {
      kind: "wide",
      lead: c.leads.escenas,
      image: {
        src: `${IMG}/df-fotos.jpg`,
        alt: c.alt.escenas,
        caption: c.pies.escenas,
        mobileSrc: `${IMG}/df-fotos-movil.jpg`,
      },
    },
    // ACT 01 · THE ORDER
    {
      kind: "act",
      index: c.acto.index,
      title: c.acto.title,
      body: c.acto.body,
    },
    {
      kind: "pair",
      images: [
        { src: `${IMG}/df-caja.jpg`, alt: c.alt.caja, caption: c.pies.caja },
        {
          src: `${IMG}/df-carrito.jpg`,
          alt: c.alt.carrito,
          caption: c.pies.carrito,
        },
      ],
    },
    { kind: "text", title: c.packTitle, body: c.pack },
    {
      kind: "wide",
      lead: c.leads.tienda,
      image: {
        src: `${IMG}/df-tienda.jpg`,
        alt: c.alt.tienda,
        caption: c.pies.tienda,
        mobileSrc: `${IMG}/df-tienda-movil.jpg`,
      },
    },
    { kind: "text", id: "resultado", title: c.outcomesTitle, body: c.outcomes },
    {
      kind: "wide",
      lead: c.leads.pedido,
      image: {
        src: `${IMG}/df-pedido.jpg`,
        alt: c.alt.pedido,
        caption: c.pies.pedido,
        mobileSrc: `${IMG}/df-pedido-movil.jpg`,
      },
    },
    { kind: "tags", title: c.stackTitle, items: c.stack },
  ];
}

/** Alt of the hero photo: what is in it (SEO-75). */
const HERO_ALT: Record<StoryLang, string> = {
  es: "Los cuatro snickers premium de Dakota Fit apilados bajo un hilo de chocolate, junto a su caja vino",
  en: "The four premium Dakota Fit bars stacked under a stream of chocolate, next to their wine box",
  pt: "As quatro barras premium da Dakota Fit empilhadas sob um fio de chocolate, ao lado da sua caixa vinho",
};

export default function DakotafitContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseStory
        /*
         * The accent is the client's brand: wine #702129 on white and vanilla #E8C99F on the
         * #060C20 ink, both from the Dakota Fit palette.
         */
        accent={{ base: "#702129", dark: "#E8C99F", deep: "#3A1015" }}
        name="Dakota Fit"
        tagline={c.tagline}
        heroImage={`${IMG}/df-hero.jpg`}
        heroAlt={HERO_ALT[lang]}
        heroPosition="60% 50%"
        logo={{ src: `${IMG}/df-logo.png`, width: 630, height: 327 }}
        liveUrl="https://dakota.fit"
        meta={c.meta}
        statement={c.statement}
        context={c.context}
        blocks={bloques(c)}
        next={{
          name: "To Live Again",
          tagline: c.nextTagline,
          href: "/casos-de-exito/toliveagain",
          image:
            "/images/proyects/toliveagain/toliveagain-portada-vino-ancha.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="dakotafit" />
        <CaseContactCTA />
      </div>
    </>
  );
}
