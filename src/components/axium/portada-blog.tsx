"use client";

import Image from "next/image";
import covers from "~/data/blog-covers.json";
import type { BlogSlug } from "~/data/blog-data";
import { useTranslation } from "~/hooks/useTranslation";
import { type AltPorIdioma, altEn } from "~/lib/alt";

/**
 * The blog covers (2026-12-23). One hero and one colour world per picture, after the «What's
 * cookin'» grid of Humbleteam, with the brand colours in charge: blues, night and teal, and a few
 * warm notes. The series mixes stock photos, objects made with AI and the night scenes of October.
 * Only the invoicing one carries a headline. Sources and credits: portafolio-axium/taller-blog/
 * 2026-12-v4. The file is named after the slug.
 */

/**
 * Measured on each photo: `tone` picks the colour of the «read article» cursor, `background` is the
 * colour shown while the photo loads.
 */
const MEASURED = covers as Record<
  BlogSlug,
  { tone: string; background: string }
>;

/** What each photo shows (SEO-75: with alt="" Google took it for decoration) */
const ALT: Record<BlogSlug, AltPorIdioma> = {
  "automatizacion-de-procesos-con-ia": {
    es: "Esferas de metal pulido que ruedan solas, en fila, por una pista azul curva",
    en: "Polished metal spheres rolling on their own, one behind the other, along a curved blue track",
    pt: "Esferas de metal polido que rolam sozinhas, em fila, por uma pista azul curva",
  },
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": {
    es: "Tres globos de chat suspendidos en el aire: uno de vidrio, uno de plástico azul y uno tallado en madera",
    en: "Three chat bubbles hanging in the air: one in glass, one in blue plastic and one carved in wood",
    pt: "Três balões de chat suspensos no ar: um de vidro, um de plástico azul e um talhado em madeira",
  },
  "ejemplos-de-software-a-medida": {
    es: "Llaves antiguas y modernas, todas distintas, sobre un fieltro azul, con sombras largas",
    en: "Old and modern keys, every one different, on blue felt with long shadows",
    pt: "Chaves antigas e modernas, todas diferentes, sobre um feltro azul, com sombras longas",
  },
  "cuanto-cuesta-un-software-a-medida-en-peru": {
    es: "Las piezas de un reloj mecánico desarmado, flotando en orden sobre un fondo amarillo",
    en: "The parts of a mechanical watch taken apart, floating in order against a yellow background",
    pt: "As peças de um relógio mecânico desmontado, flutuando em ordem sobre um fundo amarelo",
  },
  "software-a-medida-o-software-enlatado": {
    es: "Una botella de vidrio azul hecha a mano entre dos filas de latas de conserva iguales, sobre fondo rojo",
    en: "A handmade blue glass bottle between two rows of identical food cans, on a red background",
    pt: "Uma garrafa de vidro azul feita à mão entre duas fileiras de latas de conserva iguais, sobre fundo vermelho",
  },
  "como-elegir-una-empresa-de-desarrollo-de-software": {
    es: "La fachada azul de un edificio de oficinas de noche, con casi todas las ventanas encendidas y unas pocas a oscuras",
    en: "The blue façade of an office building at night, with most windows lit and a few in the dark",
    pt: "A fachada azul de um prédio de escritórios à noite, com quase todas as janelas acesas e algumas às escuras",
  },
  "cuanto-cuesta-desarrollar-una-app-en-peru": {
    es: "Una moto con una carga atada atrás cruza la ciudad de noche, con las luces en movimiento",
    en: "A motorbike with a load strapped on the back crosses the city at night, the lights streaking past",
    pt: "Uma moto com uma carga presa atrás cruza a cidade à noite, com as luzes em movimento",
  },
  "cuanto-cuesta-un-erp-a-medida-en-peru": {
    es: "Un barco cargado de contenedores de colores visto desde arriba, sobre un mar azul",
    en: "A ship loaded with coloured containers seen from above on a blue sea",
    pt: "Um navio carregado de contêineres coloridos visto de cima, sobre um mar azul",
  },
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": {
    es: "Un globo de chat de vidrio verde que sirve de alcancía, con monedas doradas adentro y otras que caen",
    en: "A green glass chat bubble used as a money box, with gold coins inside and more falling in",
    pt: "Um balão de chat de vidro verde que serve de cofrinho, com moedas douradas dentro e outras caindo",
  },
  "agentes-de-ia-en-produccion": {
    es: "Una sala de operaciones a oscuras, con los monitores encendidos y alguien que pasa",
    en: "A dark operations room with the monitors on and someone walking past",
    pt: "Uma sala de operações às escuras, com os monitores ligados e alguém passando",
  },
  "facturacion-electronica-tienda-online": {
    es: "Una bolsa de compra pasa de mano en mano sobre el mostrador de una tienda",
    en: "A shopping bag changes hands over a shop counter",
    pt: "Uma sacola de compras passa de mão em mão sobre o balcão de uma loja",
  },
  "antes-de-publicar-tu-web": {
    es: "Alguien revisa una web en el monitor y marca la última casilla de una lista en papel",
    en: "Someone reviews a website on a monitor and ticks the last box on a paper checklist",
    pt: "Alguém revisa um site no monitor e marca a última caixa de uma lista em papel",
  },
  "transformacion-digital": {
    es: "Un cuaderno de cuentas abierto en el aire, cuyas hojas de papel se vuelven láminas de vidrio de colores",
    en: "A ledger open in mid-air, its paper pages turning into sheets of coloured glass",
    pt: "Um livro-caixa aberto no ar, cujas folhas de papel viram lâminas de vidro colorido",
  },
  "ia-en-el-negocio": {
    es: "Un puesto de frutas de estructura azul, con manzanas, naranjas y plátanos en filas exactas",
    en: "A fruit stand with a blue frame, its apples, oranges and bananas in exact rows",
    pt: "Uma banca de frutas de estrutura azul, com maçãs, laranjas e bananas em fileiras exatas",
  },
};

/** The covers with the short headline of the article on top, over the empty side of the photo; the thumbnails go without it. */
const WITH_HEADLINE: BlogSlug[] = ["facturacion-electronica-tienda-online"];

export const isDarkCover = (slug: BlogSlug) => MEASURED[slug].tone === "oscuro";

export function PortadaBlog({
  slug,
  sizes = "(min-width: 1024px) 33vw, 84vw",
  priority,
}: {
  slug: string;
  /** how wide it is painted: a card by default */
  sizes?: string;
  priority?: boolean;
}) {
  const { locale, t } = useTranslation("blog");
  const alt = ALT[slug as BlogSlug];
  if (!alt) return <div className="aspect-[4/3] w-full bg-ink" />;
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden [container-type:inline-size]"
      style={{ backgroundColor: MEASURED[slug as BlogSlug].background }}
    >
      <Image
        src={`/blog/cover-${slug}.jpg`}
        alt={altEn(alt, locale)}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
      {WITH_HEADLINE.includes(slug as BlogSlug) && (
        <p className="absolute top-[5.5cqw] left-[5cqw] hidden max-w-[50cqw] text-cover-sm text-white @[10rem]:block">
          {t(`posts.${slug}.portada`)}
        </p>
      )}
    </div>
  );
}
