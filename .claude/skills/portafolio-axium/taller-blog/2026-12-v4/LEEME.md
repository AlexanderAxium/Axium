# Portadas del blog, vuelta 4: la serie de color (2026-12-23)

Alexander pasó la sección «What's cookin'» de humbleteam.com: «son top tier, así quiero que generes imágenes para mi
blog, misma calidad y estilo, combina imágenes abstractas con reales y colores diversos». Reemplaza a las vueltas 1 a 3
(noche azul). De la referencia se tomó la receta, nunca una composición, y sus imágenes no se pasaron a la IA.

## Lo medido en la referencia (9 imágenes)
- Un protagonista por imagen, 50 a 70 % del alto, sin utilería.
- Un mundo de color por imagen (fondo, luz y sombras en la misma familia) y a lo sumo un acento.
- Luz media de 0,16 a 0,81; las nuestras de antes estaban casi todas bajo 0,2.
- Cuatro familias mezcladas: foto real con movimiento, objeto suspendido con sol duro, abstracción en materia real, silueta.
- Materia visible: vidrio grueso, polvo, metal rayado, grano.

## Las 14
| Portada | Idea | Familia | Color |
|---|---|---|---|
| automatizacion-de-procesos-con-ia | Esferas que ruedan solas por una pista | abstracta | naranja |
| chatbot-de-whatsapp-api-plataforma-o-a-medida | Tres globos de chat: vidrio, plástico de molde, madera tallada | objeto | menta |
| ejemplos-de-software-a-medida | Cada llave se hizo para una cerradura | foto | lila |
| cuanto-cuesta-un-software-a-medida-en-peru | Un reloj desarmado: de qué está hecho | objeto | amarillo |
| software-a-medida-o-software-enlatado | Latas iguales y una botella soplada a mano | objeto | rojo y cobalto |
| como-elegir-una-empresa-de-desarrollo-de-software | Una ventana encendida entre muchas | foto | cobalto |
| cuanto-cuesta-desarrollar-una-app-en-peru | Un repartidor en Lima con la app en el manubrio | foto | coral y violeta |
| cuanto-cuesta-un-erp-a-medida-en-peru | Patio de contenedores visto desde arriba | foto | mosaico |
| cuanto-cuesta-un-chatbot-de-whatsapp-con-ia | Un globo de chat que es alcancía | objeto | esmeralda y oro |
| agentes-de-ia-en-produccion | Hormigas cortadoras: muchas, cada una con lo suyo | foto | magenta |
| facturacion-electronica-tienda-online | La boleta que sale de la bolsa | objeto | rosa |
| antes-de-publicar-tu-web | La mano a un centímetro del botón | silueta | amarillo ácido |
| transformacion-digital | Un cuaderno cuyas hojas se vuelven vidrio | objeto | celeste |
| ia-en-el-negocio | Una esfera tornasolada entre limones del mercado | foto + abstracta | turquesa y limón |

## Cómo se hace
`_base.txt` + `escenas/<slug>.txt` + `_foto|_objeto|_abstracto.txt` (según `lista.txt`) con `generar.py 2 <slug>…`
(`gpt-image-2.5-flare`, 2432×1824, alta, 2 versiones; 2 780 tokens por imagen, unos 0,083 USD). Después `acabado.py`:
encuadre, exposición, tono y un mismo grano para toda la serie (0,0125; con 0,0085 tres fondos lisos daban bandas), y deja
`medidas.json` (tono del cursor y color de carga), que se copia a `src/data/blog-covers.json`.

## Lo que se descartó
- Agentes de IA como estelas de luz violeta: es el fondo de pantalla típico de «tecnología».
- La cinta de boleta con el extremo dentado: el modelo pone los dientes en el lado largo. Se pide «cut straight across» y
  rayitas grises en vez de texto.
- Llaves sin jerarquía sobre violeta oscuro: hace falta una que mande y un fondo claro.

Verificado: 0 caras; 0 textos reales (4 lecturas falsas con confianza mínima en engranajes, una llave y las rayitas de la
boleta, miradas al 100 %); 0 bandas en las 14; manos al 100 %. 18 llamadas, 36 imágenes, unos 3 USD.
