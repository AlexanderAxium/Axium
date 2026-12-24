# Portadas del blog, vuelta 4: la serie de color (2026-12-23)

Alexander pasó la sección «What's cookin'» de humbleteam.com: «son top tier, así quiero que generes imágenes para mi
blog, misma calidad y estilo, combina imágenes abstractas con reales y colores diversos». De la referencia se tomó la receta, nunca una composición, y sus imágenes no se pasaron a la IA.

## Lo medido en la referencia (9 imágenes)
- Un protagonista por imagen, 50 a 70 % del alto, sin utilería.
- Un mundo de color por imagen (fondo, luz y sombras en la misma familia) y a lo sumo un acento.
- Luz media de 0,16 a 0,81; las nuestras de antes estaban casi todas bajo 0,2.
- Cuatro familias mezcladas: foto real con movimiento, objeto suspendido con sol duro, abstracción en materia real, silueta.
- Materia visible: vidrio grueso, polvo, metal rayado, grano.

## La corrección del mismo día
Alexander, al ver las 14: «está bien, pero no descuides los colores principales, y este estilo [la noche azul de octubre]
estaba bueno para replicar en algunos; no todo generado por IA, algunos en stock o retocados». Regla de la serie desde
entonces: **mandan los azules de Axium, la noche y el turquesa; los colores cálidos son notas (3 o 4 de 14), y la serie
mezcla foto de banco, objeto generado y escena de noche.**

## Las 14
| Portada | Idea | De dónde sale | Color |
|---|---|---|---|
| automatizacion-de-procesos-con-ia | Esferas que ruedan solas por una pista | IA, tono retocado (naranja a azul) | azul de marca |
| chatbot-de-whatsapp-api-plataforma-o-a-medida | Tres globos de chat: vidrio, plástico de molde, madera tallada | IA, tono retocado | turquesa y azul |
| ejemplos-de-software-a-medida | Cada llave se hizo para una cerradura | IA, tono retocado (lila a azul) | azul claro |
| cuanto-cuesta-un-software-a-medida-en-peru | Un reloj desarmado: de qué está hecho | IA | amarillo |
| software-a-medida-o-software-enlatado | Latas iguales y una botella soplada a mano | IA | rojo y cobalto |
| como-elegir-una-empresa-de-desarrollo-de-software | Muchas oficinas encendidas: cuál elegir | foto real | azul noche y amarillo |
| cuanto-cuesta-desarrollar-una-app-en-peru | Un reparto que cruza la ciudad de noche | foto real | noche y turquesa |
| cuanto-cuesta-un-erp-a-medida-en-peru | Toda la carga ordenada en un solo barco | foto real | azul de marca |
| cuanto-cuesta-un-chatbot-de-whatsapp-con-ia | Un globo de chat que es alcancía | IA | esmeralda y oro |
| agentes-de-ia-en-produccion | La sala de operaciones que trabaja de noche | escena de octubre | noche azul |
| facturacion-electronica-tienda-online | La venta en el mostrador, con su titular | escena de octubre | noche azul |
| antes-de-publicar-tu-web | La última casilla antes de publicar | escena de octubre, web real de Vendiq en la pantalla | noche azul |
| transformacion-digital | Un cuaderno cuyas hojas se vuelven vidrio | IA | celeste |
| ia-en-el-negocio | Un puesto de frutas en orden exacto | foto real | azul y fruta |

## Créditos de las fotos (Unsplash)
- como-elegir…: Szabolcs Varnai, https://unsplash.com/photos/a-very-tall-building-with-lots-of-windows-dLSvBBurNNk
- cuanto-cuesta-desarrollar-una-app…: Jorge Garcia, https://unsplash.com/photos/a-man-riding-a-motorcycle-down-a-street-at-night-CWg3f1eCLEY
- cuanto-cuesta-un-erp…: Venti Views, https://unsplash.com/photos/aerial-view-of-boat-on-water-1cqIcrWFQBI
- ia-en-el-negocio: Florian Müller, https://unsplash.com/photos/fruit-stand-with-assorted-fresh-produce-b2IPHvCsBVQ

## Cómo se hace
`_base.txt` + `escenas/<slug>.txt` + `_foto|_objeto|_abstracto.txt` (según `lista.txt`) con `generar.py 2 <slug>…`
(`gpt-image-2.5-flare`, 2432×1824, alta, 2 versiones; 2 780 tokens por imagen, unos 0,083 USD). Después `acabado.py`:
encuadre, exposición, tono y un mismo grano para toda la serie (0,0125; con 0,0085 tres fondos lisos daban bandas), y deja
`medidas.json` (tono del cursor y color de carga), que se copia a `src/data/blog-covers.json`.

`acabado2.py` es la segunda vuelta: lleva un tono a otro sin volver a generar (reglas por centro de color, ancho y destino,
en coma flotante, con caja opcional para un solo objeto), encuadra las fotos de banco desde el original de 4000 px y pone
el mismo grano. Las tres escenas de octubre son las `portada-*.jpg` sin tocar.

## Lo que se descartó
- Agentes de IA como estelas de luz violeta: es el fondo de pantalla típico de «tecnología».
- La cinta de boleta con el extremo dentado: el modelo pone los dientes en el lado largo. Se pide «cut straight across» y
  rayitas grises en vez de texto.
- Fotos de banco con una cara reconocible, marcas o letreros en otro idioma: se busca otra, no se tapa.
- Pasar la botella de cobalto a ámbar por retoque: los reflejos del vidrio en el piso quedan con manchas.
- Llaves sin jerarquía sobre violeta oscuro: hace falta una que mande y un fondo claro.

Verificado: 0 caras; 0 textos reales (4 lecturas falsas con confianza mínima en engranajes, una llave y las rayitas de la
boleta, miradas al 100 %); 0 bandas en las 14; manos al 100 %. 18 llamadas, 36 imágenes, unos 3 USD.

## 2026-12-24: la guía única de software a medida

Las guías de costo, ejemplos y enlatado se unieron en `cuanto-cuesta-un-software-a-medida-en-peru` (las otras dos redirigen).
Portada nueva: una computadora antigua con un saco azul de sastre a medio coser, sobre amarillo (gpt-image-2.5-flare, toma
`traje-2`, mismo acabado de la serie). Prompt, tomas y texto: `~/Documents/SAAS/_trabajo/guia-software-2026-12-24/`.
