"use client";

import Image from "next/image";
import covers from "~/data/blog-covers.json";
import type { BlogSlug } from "~/data/blog-data";
import { useTranslation } from "~/hooks/useTranslation";
import { type AltPorIdioma, altEn } from "~/lib/alt";

/**
 * The blog covers (2026-12-23). Alexander passed the «What's cookin'» grid of Humbleteam: one hero
 * per picture, one colour world of its own, and a mix of real scenes, objects in mid-air, abstract
 * pieces and one silhouette. They replace the night photos of October and December. Each one is the
 * topic of its article, with no text on top. How they were made: portafolio-axium/taller-blog/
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
    es: "Esferas de metal pulido que ruedan solas, en fila, por una pista naranja curva",
    en: "Polished metal spheres rolling on their own, one behind the other, along a curved orange track",
    pt: "Esferas de metal polido que rolam sozinhas, em fila, por uma pista laranja curva",
  },
  "chatbot-de-whatsapp-api-plataforma-o-a-medida": {
    es: "Tres globos de chat suspendidos en el aire: uno de vidrio, uno de plástico verde y uno tallado en madera",
    en: "Three chat bubbles hanging in the air: one in glass, one in green plastic and one carved in wood",
    pt: "Três balões de chat suspensos no ar: um de vidro, um de plástico verde e um talhado em madeira",
  },
  "ejemplos-de-software-a-medida": {
    es: "Llaves antiguas y modernas, todas distintas, sobre un fieltro violeta, con sombras largas",
    en: "Old and modern keys, every one different, on purple felt with long shadows",
    pt: "Chaves antigas e modernas, todas diferentes, sobre um feltro violeta, com sombras longas",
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
    es: "La fachada azul de un edificio al anochecer, con decenas de ventanas apagadas y una sola encendida",
    en: "The blue façade of a building at nightfall, with dozens of dark windows and a single one lit",
    pt: "A fachada azul de um prédio ao anoitecer, com dezenas de janelas apagadas e uma só acesa",
  },
  "cuanto-cuesta-desarrollar-una-app-en-peru": {
    es: "Un repartidor en moto avanza al atardecer con una app de mapas en el celular del manubrio",
    en: "A courier rides a motorbike at sunset with a map app on the phone on the handlebar",
    pt: "Um entregador avança de moto ao entardecer com um app de mapas no celular do guidão",
  },
  "cuanto-cuesta-un-erp-a-medida-en-peru": {
    es: "Un patio de contenedores de colores visto desde arriba, en filas exactas, con un camión que cruza",
    en: "A yard of coloured containers seen from above, in exact rows, with a truck driving across",
    pt: "Um pátio de contêineres coloridos visto de cima, em fileiras exatas, com um caminhão que cruza",
  },
  "cuanto-cuesta-un-chatbot-de-whatsapp-con-ia": {
    es: "Un globo de chat de vidrio verde que sirve de alcancía, con monedas doradas adentro y otras que caen",
    en: "A green glass chat bubble used as a money box, with gold coins inside and more falling in",
    pt: "Um balão de chat de vidro verde que serve de cofrinho, com moedas douradas dentro e outras caindo",
  },
  "agentes-de-ia-en-produccion": {
    es: "Hormigas en fila sobre una superficie magenta, cada una con su propio trozo de hoja verde",
    en: "Ants in a line across a magenta surface, each one carrying its own piece of green leaf",
    pt: "Formigas em fila sobre uma superfície magenta, cada uma com seu próprio pedaço de folha verde",
  },
  "facturacion-electronica-tienda-online": {
    es: "Una bolsa de compras roja en el aire, de la que sale una larga cinta de papel de boleta, sobre fondo rosa",
    en: "A red shopping bag in mid-air with a long ribbon of receipt paper coming out, on a pink background",
    pt: "Uma sacola de compras vermelha no ar, da qual sai uma longa fita de papel de recibo, sobre fundo rosa",
  },
  "antes-de-publicar-tu-web": {
    es: "La silueta de una mano a punto de presionar un gran botón rojo, sobre fondo amarillo verdoso",
    en: "The silhouette of a hand about to press a big red button, on a yellow-green background",
    pt: "A silhueta de uma mão prestes a apertar um grande botão vermelho, sobre fundo amarelo-esverdeado",
  },
  "transformacion-digital": {
    es: "Un cuaderno de cuentas abierto en el aire, cuyas hojas de papel se vuelven láminas de vidrio de colores",
    en: "A ledger open in mid-air, its paper pages turning into sheets of coloured glass",
    pt: "Um livro-caixa aberto no ar, cujas folhas de papel viram lâminas de vidro colorido",
  },
  "ia-en-el-negocio": {
    es: "Una esfera de vidrio tornasolado entre los limones de un puesto de mercado",
    en: "An iridescent glass sphere among the lemons of a market stall",
    pt: "Uma esfera de vidro iridescente entre os limões de uma banca de mercado",
  },
};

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
  const { locale } = useTranslation("blog");
  const alt = ALT[slug as BlogSlug];
  if (!alt) return <div className="aspect-[4/3] w-full bg-ink" />;
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden"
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
    </div>
  );
}
