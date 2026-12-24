import type { IdServicio } from "~/data/servicios-paginas";
import type { AltPorIdioma } from "~/lib/alt";

/**
 * One photo per service (2026-12-24): one subject, one dominant colour and hard light, after the
 * service cards of designindc.com. Every screen and poster shows a real Axium project. Sources and
 * credits: public/images/servicios/FUENTES.md.
 *
 * `title` is the colour that reads on the calm area at the top of the photo.
 */
type ServicePhoto = {
  src: string;
  title: "white" | "ink";
  alt: AltPorIdioma;
};

const photo = (
  id: IdServicio,
  title: ServicePhoto["title"],
  alt: AltPorIdioma
): ServicePhoto => ({
  src: `/images/servicios/card-${id}.webp`,
  title,
  alt,
});

export const SERVICE_PHOTOS: Record<IdServicio, ServicePhoto> = {
  web: photo("web", "white", {
    es: "Laptop sobre un cubo azul, con la web de la fundación Volver a Vivir en la pantalla",
    en: "Laptop on a blue cube showing the website of the Volver a Vivir foundation",
    pt: "Notebook sobre um cubo azul, com o site da fundação Volver a Vivir na tela",
  }),
  tiendas: photo("tiendas", "white", {
    es: "Dos manos entregan un paquete; encima, un celular con la tienda de perfumes Aurore",
    en: "Two hands offer a parcel with a phone on top showing the Aurore perfume store",
    pt: "Duas mãos entregam um pacote; em cima, um celular com a loja de perfumes Aurore",
  }),
  apps: photo("apps", "white", {
    es: "Celular sobre una cancha azul, junto a una pelota, con la reserva de canchas de Rematch",
    en: "Phone on a blue court next to a ball, showing court booking in Rematch",
    pt: "Celular sobre uma quadra azul, ao lado de uma bola, com a reserva de quadras da Rematch",
  }),
  software: photo("software", "ink", {
    es: "Una mujer de espaldas en un almacén revisa los pedidos de su sistema en una tablet",
    en: "Seen from behind in a warehouse, a woman checks the orders of her system on a tablet",
    pt: "Uma mulher de costas em um depósito confere os pedidos do seu sistema em um tablet",
  }),
  sistemasWeb: photo("sistemasWeb", "ink", {
    es: "Una mujer trabaja de pie con su laptop sobre un fondo claro",
    en: "A woman works on her laptop, standing against a light background",
    pt: "Uma mulher trabalha em pé com seu notebook sobre um fundo claro",
  }),
  empresariales: photo("empresariales", "white", {
    es: "Tres contenedores apilados, amarillo, rojo y azul, contra el cielo despejado",
    en: "Three stacked containers, yellow, red and blue, against a clear sky",
    pt: "Três contêineres empilhados, amarelo, vermelho e azul, contra o céu limpo",
  }),
  ia: photo("ia", "white", {
    es: "Un robot blanco observa con curiosidad una flor naranja que sostiene entre los dedos",
    en: "A white robot looks with curiosity at an orange flower it holds between its fingers",
    pt: "Um robô branco observa com curiosidade uma flor laranja que segura entre os dedos",
  }),
  cloud: photo("cloud", "white", {
    es: "Una mano sostiene una nube atada a una cuerda, como si fuera un globo",
    en: "A hand holds a cloud tied to a string, as if it were a balloon",
    pt: "Uma mão segura uma nuvem amarrada a um barbante, como se fosse um balão",
  }),
  marca: photo("marca", "ink", {
    es: "Afiche de la marca Dakota Fit en una pared naranja, con una mujer que pasa caminando",
    en: "Poster of the Dakota Fit brand on an orange wall while a woman walks by",
    pt: "Cartaz da marca Dakota Fit em uma parede laranja, com uma mulher que passa andando",
  }),
  iot: photo("iot", "white", {
    es: "Un sensor inalámbrico blanco sujeto a una tubería industrial amarilla",
    en: "A white wireless sensor clamped to a yellow industrial pipe",
    pt: "Um sensor sem fio branco preso a uma tubulação industrial amarela",
  }),
};
