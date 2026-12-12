# Portadas del blog con OpenAI (2026-12-12)

Pedido de Alexander: «genera imágenes con openai o de stock para todos los blogs que no tienen portada». Eran 9 entradas
que solo tenían el titular sobre azul noche. Se siguió la receta aprobada de `2026-10/` (`_estilo.txt` + `_evitar.txt` +
la estructura COMPOSITION / LIGHT / CAMERA / AVOID) para que las nuevas sean de la misma familia: oscuras, frías, con
grano y un solo acento cobalto #0072CF. Ninguna se sacó de stock: con la receta salieron todas bien generadas.

Cada escena sale del tema del artículo, y las cuatro de «cuánto cuesta» salen de su propio objeto (software, app, ERP,
chatbot), sin calculadoras ni billetes.

| Escena (prompt) | Elegida | Portada final | Por qué esa |
|---|---|---|---|
| `automatizacion.txt` | `automatizacion-2.png` | `portada-automatizacion-de-procesos-con-ia.jpg` | La cinta con cajas corriendo solas en una sala vacía. La 2 tiene la fila más larga y se lee mejor como flujo; la 1 tapa la mitad con una sola caja |
| `whatsapp-caminos.txt` | `whatsapp-caminos-1.png` | `portada-chatbot-de-whatsapp-api-plataforma-o-a-medida.jpg` | Una clienta que escribe por el teléfono en el bus de noche. En la 1 el teléfono es más grande y se entiende a 400 px |
| `casos.txt` | `casos-2.png` | `portada-ejemplos-de-software-a-medida.jpg` | Una calle de negocios distintos (café, salón, aula, tienda), uno de ellos en cobalto. En la 2 los interiores son más grandes y se distinguen mejor |
| `etapas.txt` | `etapas-2.png` | `portada-cuanto-cuesta-un-software-a-medida-en-peru.jpg` | Unas manos ordenan tarjetas en blanco como etapas, y la última es cobalto. Las dos eran casi iguales; la 2 tiene más aire y sus manos se revisaron al 100 % |
| `medida.txt` | `medida-1.png` | `portada-software-a-medida-o-software-enlatado.jpg` | Un sastre marca con tiza delante de un perchero de sacos idénticos: «a medida» frente a «enlatado» sin decirlo. En la 1 el contraste con el perchero se lee mejor |
| `reunion.txt` | `reunion-1.png` | `portada-como-elegir-una-empresa-de-desarrollo-de-software.jpg` | Primera reunión, con el documento y la pluma tapada todavía sin firmar. En la 1 la persona de enfrente está más difusa y queda más aire arriba. Las hojas están desenfocadas: no se lee nada |
| `app.txt` | `app-1.png` | `portada-cuanto-cuesta-desarrollar-una-app-en-peru.jpg` | Cinco teléfonos de prueba y una sola pantalla con luz cobalto lisa. En la 1 la mano se ve natural; en la 2 sale cortada de forma rara |
| `erp.txt` | `erp-1.png` | `portada-cuanto-cuesta-un-erp-a-medida-en-peru.jpg` | Desde la oficina del entrepiso se ve todo el almacén: el negocio entero desde un solo lugar. La 1 tiene el monitor más discreto y la puerta del muelle al anochecer |
| `chatbot-costo.txt` → `chatbot-costo-b.txt` | `chatbot-costo-b-1.png` | `portada-cuanto-cuesta-un-chatbot-de-whatsapp-con-ia.jpg` | La tienda cerrada de noche donde solo el teléfono sigue encendido: atiende solo. **La primera tanda se descartó** porque se veía desde la calle y el teléfono quedaba diminuto; a 400 px era «una tienda oscura con un punto azul». Se rehízo con un encuadre más cerrado (50 mm, el teléfono a un cuarto del alto) |

**Verificación:** OCR con Vision y detector de caras en los 20 crudos y en los 9 JPG finales: 0 textos y 0 caras. Las
manos, las hojas, los interiores y las pantallas se revisaron recortados al 100 %. En `bandas.py` (JPEG 75) pasan las 9.
`hoja-final.jpg` pone las 9 nuevas al lado de las 5 de 2026-10.

**Finales:** 1600×1200, JPEG 82 progresivo, entre 71 y 214 KB.

**Gasto:** `gpt-image-2.5-flare`, 2048×1536, calidad alta, n=2. Fueron 10 llamadas y 20 imágenes: **44 460 tokens de
salida y 6 208 de entrada**, apuntados en `~/Documents/AXIUM-SAC/00-empresa/finanzas/gasto-imagenes.md`.

**Lección:** en una escena de noche con una sola fuente de luz, el objeto que la emite tiene que ocupar al menos un
cuarto del alto. Visto «desde lejos», se pierde en la miniatura del blog. Se mide mirando la hoja a 400 px, no el PNG
a 2048.
