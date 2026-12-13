# Portadas del blog, vuelta 3 (2026-12-12)

Por qué hubo una tercera vuelta:
- **Vuelta 1** (`2026-12/`): a Alexander le gustó el estilo oscuro, pero dos escenas «no tienen sentido» (tarjetas en blanco, teléfono con luz lisa). Además pidió que no fuera solo azul.
- **Vuelta 2** (`2026-12-v2/`): las escenas se entendían, pero de día, claras, con paredes azules. Alexander: «no me gusta. me gusta como antes el estilo oscuro. solo digo que se podía variar un poco con los acentos».
- **Vuelta 3:** el estilo oscuro de la 1, las escenas concretas de la 2 y **un acento de color distinto en cada portada** sobre una base azul noche.

Receta: `_estilo.txt` + `escenas/<n>.txt` + `_evitar.txt`, pegados en `crudos/<n>.txt`. El estilo sigue siendo el de octubre (noche, frío, grano, una sola fuente de luz); cambian dos reglas: el acento lo nombra cada escena en su bloque `ACCENT`, y el sujeto tiene que verse iluminado aunque sea una miniatura.

| Portada | Escena | Acento | Prueba en frío (qué adivina alguien sin el título) | Elegida |
|---|---|---|---|---|
| automatizacion-de-procesos-con-ia | Cuarto de empaque de noche y sin nadie: cinta con cajas que avanzan (movidas) y una impresora que suelta sola una etiqueta en blanco | Ámbar (lámpara de trabajo) | «De noche, sin nadie, los pedidos se procesan solos»: automatización de envíos | automatizacion-1 (la fila de cajas se lee como flujo y la impresora se ve) |
| chatbot-de-whatsapp-api-plataforma-o-a-medida | Zapatería al cerrar: la dueña atiende a una clienta al fondo; adelante, el teléfono en su soporte con la conversación real de Dialo | Verde (pantalla y su reflejo en el mostrador) | «Mientras la dueña atiende, el teléfono del negocio contesta los chats» | whatsapp-api-1 (la acción del fondo no queda tapada por el teléfono) |
| como-elegir-una-empresa-de-desarrollo-de-software | Mesa bajo una lámpara: dos carpetas cerradas (gris y azul) y una terracota abierta con bocetos de pantallas | Terracota (la carpeta elegida) | «Alguien compara propuestas y revisa una»: elegir proveedor | elegir-empresa-1 (carpeta al centro; Vision 0 lecturas en el crudo) |
| cuanto-cuesta-desarrollar-una-app-en-peru | Cenital: una mano dibuja seis pantallas de app unidas con flechas, en tinta cobalto, bajo un flexo | Cobalto | «Están diseñando una app antes de construirla» | app-costo-1 (bocetos más variados, manos naturales) |
| cuanto-cuesta-un-chatbot-de-whatsapp-con-ia | Panadería cerrada de noche, sillas sobre las mesas, persiana a medio bajar; adelante, el teléfono con la conversación real de Dialo | Verde (pantalla y su reflejo) | «El negocio está cerrado y el teléfono sigue atendiendo»: un bot que contesta solo | chatbot-costo-1 (el teléfono ocupa ~45 % del alto, la 2 lo deja más chico) |
| cuanto-cuesta-un-erp-a-medida-en-peru | Desde el entrepiso, al anochecer: mostrador de ventas, estantes y muelle con montacargas, unidos por líneas pintadas en el piso | Mostaza (montacargas y líneas) | «Una distribuidora donde ventas, almacén y despacho están conectados» | erp-2 (**en la 1 la persona detrás del mostrador mira a cámara**; Vision no la marca por chica, se vio al 100 %) |
| cuanto-cuesta-un-software-a-medida-en-peru | Pared azul noche con post-its coral en cuatro columnas (una por módulo), una mano agrega uno; bocetos en la mesa | Coral | «Un equipo planifica un proyecto por partes»: el alcance de un software | software-costo-2 (Vision 0 lecturas en el crudo; la 1 tenía bocetos que leía como «00») |
| ejemplos-de-software-a-medida | Tríptico nocturno: mecánico con tablet junto al capó, recepción con teclado, bodega con lector de códigos | Ámbar (una lámpara por panel) | «Tres negocios distintos, cada uno con su herramienta» | ejemplos-2 (en la 1 al mecánico se le ve la cabeza; en la 2 queda fuera de cuadro) |
| software-a-medida-o-software-enlatado | Sastre que marca con tiza y alfileres el hombro de un saco, frente a un perchero de camisas idénticas en plástico | Cobalto (el saco) | «Un traje a medida contra ropa de percha» | medida-1 (las dos manos con la tiza y los alfileres se leen mejor) |

Los acentos quedan así: ámbar 2, verde 2, cobalto 2, terracota, mostaza y coral, siempre sobre la misma base azul noche.

## Pantallas (las dos de WhatsApp)

El teléfono se generó con la pantalla en clave verde `#00FF00` y `montaje/montar.py` (nuevo; el de la v2 no se guardó) le monta `montaje/conversacion.png`, la conversación real de Dialo:
1. la pantalla es el componente verde más grande; se miden sus cuatro esquinas y su proporción (2,43 y 2,35);
2. la conversación se lleva a esa proporción **sin estirarla**: solo se agregan filas de fondo en el hueco vacío entre la última burbuja y la caja de respuesta;
3. se transforma con perspectiva y entra a través de la máscara de la pantalla, así que la muesca y las esquinas del bisel quedan como las dibujó el modelo;
4. al borde del bisel se le quita el verde, y el resplandor de clave verde sobre el mostrador se convierte en un verde WhatsApp más suave (es el acento de la portada);
5. se le pone grano a la pantalla (sigma mínimo 1,8: con 1,0 el fondo liso del chat daba bandas en JPEG 75).

## Verificación (en `verificacion/`)

- `verificar.py`: Vision de macOS, caras (imagen entera y 4 recortes a 2×) y texto (imagen entera y 6 recortes a 2×). El texto que cae dentro de la pantalla montada se cuenta aparte: es la conversación real compuesta en código. Probado con trampas: la portada de octubre con la web en el monitor (101 textos) y una foto de equipo (14 caras).
- **Caras: 0 en los 18 crudos y en los 9 finales.** Además, revisión al 100 %: así apareció la cara diminuta de erp-1, que Vision no detecta.
- **Texto generado:** 0 en 6 finales. En 3 (elegir, app, software) Vision devuelve 5 lecturas con la confianza mínima (0,3): «000», «=0», «177». Recortadas al 100 % (`ocr-finales-falsos-positivos.jpg` y `ocr-bocetos-falsos-positivos.jpg`), son las tres bolitas de navegación de los bocetos, una fila de círculo con rayas y la columna de post-its. No hay letras ni dígitos.
- **Manos:** revisadas al 100 % en elegir, app, software, medida, ejemplos y la zapatería: cinco dedos y bien apoyadas.
- **Bandas** (`bandas.py`, JPEG 75): pasan las 9 (`bandas.txt`).
- **A 390 px** (`a-390px.jpg`): se entienden las 9. La más floja es el tríptico, por lo angosto de cada panel.
- `hoja-final.jpg`: las 9 junto a las 5 de octubre.

**Finales:** 1600×1200, JPEG 82 progresivo, de 123 a 185 KB, en `finales/portada-<slug>.jpg`.

**Gasto:** `gpt-image-2.5-flare`, 2048×1536, calidad alta, n=2. Fueron 9 llamadas y 18 imágenes, con 40 014 tokens de salida y 9 214 de entrada (~1,25 USD), apuntadas en `~/Documents/AXIUM-SAC/00-empresa/finanzas/gasto-imagenes.md`. No se rehizo ninguna.
