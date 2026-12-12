---
version: 1
name: Axium web
description: Sistema de diseño de la web pública de Axium (axium.com.pe). Sacado de lo que la web ya usaba el 2026-12-12.
colors:
  ink: "#060C20"
  ink-hover: "#0B1838"
  brand: "#0072CF"
  mark: "#0092D1"
  signal: "#7ECFC3"
  canvas-soft: "#F2F4F8"
  canvas-deep: "#04050A"
  surface-deep: "#0B0F1A"
  field-deep: "#0D1A30"
  placeholder: "#7F8AA3"
rounded:
  field-inner: 7px
  thumb: 14px
  tile: 18px
  card: 20px
shadows:
  lift: "0 10px 30px -14px rgb(6 12 32 / 0.55)"
  lift-hover: "0 18px 40px -14px rgb(6 12 32 / 0.6)"
typeRoles:
  # Responsive role classes defined in src/app/globals.css (Tailwind tokens cannot carry breakpoints).
  # Sizes: base / sm 640 / md 768 / lg 1024 / xl 1280. Only the steps that change are listed.
  titulo-seccion: { family: heading, size: "32 / md 42 / lg 52", lineHeight: 1.05, tracking: -0.03em }
  text-hero: { family: heading, size: "clamp(36px,10vw,48px) / sm 64 / xl 78", lineHeight: 1.02, tracking: -0.035em }
  text-hero-lead: { size: 17, lineHeight: 1.45 }
  text-lead: { size: "16 / md 17", lineHeight: 1.6 }
  text-copy: { size: 16, lineHeight: 1.55 }
  text-copy-sm: { size: 15, lineHeight: 1.45 }
  text-card-copy: { size: "16 / sm 18", lineHeight: 1.45 }
  text-small: { size: 14, lineHeight: 1.5 }
  text-caption: { size: 13, lineHeight: 1.5 }
  text-eyebrow: { size: 12, tracking: 0.08em, transform: uppercase }
  text-button: { size: 15, weight: 500 }
  text-button-lg: { size: 16, weight: 500 }
  text-card-title: { family: heading, size: "22 / sm 25", lineHeight: 1.12, tracking: -0.02em }
  text-step-title: { family: heading, size: "26 / lg 28", lineHeight: 1.1, tracking: -0.02em }
  text-post-title: { family: heading, size: "19 / md 20", lineHeight: 1.3 }
  text-case-name: { family: heading, size: "26 / sm 34", lineHeight: 1, tracking: -0.03em }
  text-metric: { family: heading, size: "56 / sm 80", lineHeight: 0.9, tracking: -0.04em }
  text-cover: { family: heading, size: 6.4cqw, lineHeight: 1.02, tracking: -0.035em }
  text-cover-sm: { family: heading, size: 5.8cqw, lineHeight: 1.02, tracking: -0.035em }
  legacy: "text-display, text-heading-1/2/3, text-overline, text-body(-lg/-sm), text-label, text-pill: the older scale, still used across the site"
components:
  button-primary: { backgroundColor: "{colors.ink}", textColor: "#FFFFFF", typography: "{typeRoles.text-button}", rounded: full, height: 48px, hover: "{colors.ink-hover}" }
  button-outline: { borderColor: "{colors.ink} 20%", textColor: "{colors.ink}", typography: "{typeRoles.text-button}", rounded: full, height: 48px }
  button-hero: { component: cta-shine, typography: "{typeRoles.text-button-lg}", height: "52px / sm 56px" }
  button-see-all: { backgroundColor: "{colors.ink}", textColor: "#FFFFFF", typography: "{typeRoles.text-button-lg}", rounded: full, shadow: "{shadows.lift}", icon: "{colors.signal} circle" }
  case-card: { rounded: "{rounded.card}", placeholder: "{colors.surface-deep}", focusRing: "{colors.signal}" }
  service-card: { rounded: "{rounded.tile}", placeholder: "{colors.surface-deep}", focusRing: "{colors.signal}" }
  hero-thumb: { rounded: "{rounded.thumb}", placeholder: "{colors.placeholder} 15%" }
  field-dark: { backgroundColor: "{colors.field-deep}", rounded: "{rounded.field-inner}", frame: "1px gradient border, rounded-lg" }
---

# Axium: sistema de diseño de la web

> Azul noche y blanco, una sola tipografía de titulares, fotos de trabajo real. El color fuerte se gana su lugar.

**Alcance:** la web pública de Axium (portada, servicios, casos, blog, contacto). El panel interno usa los
tokens de shadcn (`primary`, `secondary`, `accent`…) y su modo oscuro: **no son los de esta página**.

**De dónde salió:** el 2026-12-12 Axium no tenía DESIGN.md. Los valores se sacaron de lo que la web ya usaba
(la sonda contó 1.801 valores escritos a mano en `src`, 179 de ellos el azul noche), agrupando los repetidos.
Nada se rediseñó: el objetivo de esta primera versión es que cada decisión tenga un solo lugar.

## Resumen

Axium se lee como un estudio técnico serio y cercano: lienzo blanco o gris muy claro, texto en azul noche
(`ink`), secciones oscuras puntuales en casi negro (`canvas-deep`) o en `ink`, y titulares en GuarujaTitle con
interletrado negativo. El cuerpo va en Gilroy. Las imágenes son trabajo real (capturas, piezas, afiches) en
contexto; nunca fondos abstractos.

## Color

| Token | Valor | Rol | Dónde sí | Dónde no |
|---|---|---|---|---|
| `ink` | #060C20 | Texto sobre claro, botón principal, fondo de sección oscura | Titulares, cuerpo (con opacidad 60 a 75 %), botones rellenos | Como gris: para texto secundario se usa `ink` con opacidad, no otro gris |
| `ink-hover` | #0B1838 | Hover del botón relleno | Solo ahí | |
| `brand` | #0072CF | El azul de marca: enlaces, realces, brillo del CTA del héroe | Un uso por sección como máximo | Fondos grandes |
| `mark` | #0092D1 | El celeste del isotipo | Piezas del logo, ilustraciones de portadas | Texto, botones |
| `signal` | #7ECFC3 | Verde agua: anillo de foco y el círculo de la flecha del botón «ver todos» | Foco visible, un detalle por componente | Texto (no da contraste sobre blanco) |
| `canvas-soft` | #F2F4F8 | Banda gris clara y tarjetas sobre blanco | Servicios en tono claro, tarjetas de fases | |
| `canvas-deep` | #04050A | Sección casi negra | Héroe y carruseles en tono oscuro | |
| `surface-deep` | #0B0F1A | Lo que se ve detrás de una foto mientras carga | Tarjetas de casos y servicios | |
| `field-deep` | #0D1A30 | Fondo de campo de formulario oscuro | Formulario de contacto | |
| `placeholder` | #7F8AA3 | Esqueleto de imagen (al 15 %) | Miniaturas del héroe | |

Contrastes (WCAG, calculados): blanco sobre `ink` 19,4:1; `ink` al 65 % sobre blanco 6,2:1; `signal` sobre
blanco 1,8:1 (por eso nunca va como texto); `ink` sobre `signal` 10,7:1 (la flecha del botón).

**Pendiente de decidir:** `brand` (#0072CF) y `mark` (#0092D1) son dos azules parecidos con roles distintos.
Si se quiere un solo azul, se decide mirando las dos versiones lado a lado; no se unifica a ciegas.

## Tipografía

Dos familias: **GuarujaTitle** (`font-heading`, titulares) y **Gilroy** (cuerpo). Pesos: 400 y 500.

Los tamaños son **clases de rol** definidas en `src/app/globals.css`, porque cada rol cambia de tamaño por
pantalla y un token de Tailwind no lleva breakpoints. La tabla completa está en `typeRoles` arriba. Reglas:

- Un `text-[17px]` suelto no existe: si hace falta un tamaño nuevo, se agrega el rol aquí y en `globals.css`.
- El título de sección es uno solo para todo el sitio: `titulo-seccion` (pedido de Alexander, 2026-10-23).
- La escala vieja (`text-body`, `text-pill`, `text-heading-3`…) sigue en uso en el resto del sitio. Se migra
  archivo por archivo con el trinquete (ver Cómo iterar), nunca de golpe.

## Composición

- Ancho: `container-section` (relleno lateral 16/24/32/64 px) + `content-section` (máximo 1536 px).
- Los carruseles a sangre arrancan alineados con el título: relleno lateral `max(relleno, (100% − 1536px) / 2)`.
- Secciones: 80 px arriba en celular, 112 px en escritorio; el CTA de cierre de una sección, 32 px debajo.

## Profundidad

Casi plana. La profundidad viene de la foto y del contraste de bandas (blanco, `canvas-soft`, `ink`), no de
sombras. Hay una sola sombra, `lift`, para el botón relleno que flota sobre fondo claro, y `lift-hover`.

## Formas

| Componente | Radio |
|---|---|
| Botones y píldoras | `rounded-full` |
| Tarjeta de caso (cuadrada) | `rounded-card` (20 px) |
| Tarjeta de servicio (alta) | `rounded-tile` (18 px) |
| Miniaturas del héroe | `rounded-thumb` (14 px) |
| Campo con marco degradado | marco `rounded-lg` (8 px) con 1 px de relleno, campo `rounded-field-inner` (7 px) |

## Componentes

- **Botón principal:** `ink`, texto blanco, `text-button`, alto 48 px, píldora; hover `ink-hover`.
- **Botón contorno:** borde `ink` al 20 %, texto `ink`; hover fondo `ink` al 4 %.
- **CTA del héroe (`cta-shine`):** borde con luz que recorre (`brand` → `signal`), relleno blanco o `ink`.
- **«Ver todos los proyectos»:** relleno `ink`, `text-button-lg`, sombra `lift`, círculo `signal` con flecha
  que gira 45° en hover.
- **Tarjeta de caso:** foto a sangre, nombre arriba (`text-case-name`), sector (`text-eyebrow`) y titular
  (`text-card-copy`) abajo sobre un desenfoque degradado.
- **Tarjeta de cierre del carrusel:** foto de dispositivos, cifra real (`text-metric`) y píldora de contorno.

## Sí y no

- Sí: cifras reales (45 proyectos, no «+400»). No: cifras infladas ni testimonios inventados.
- Sí: fotos de trabajo real en contexto, con personas de stock que nunca se presentan como clientes.
- Sí: `ink` con opacidad para jerarquía de texto. No: grises de Tailwind (`gray-500`) en lo nuevo.
- No: guiones largos en el copy; tuteo neutro, sin voseo.

## Pantallas

Celular primero (390 px). Lo que cambia: el héroe pasa de `clamp` a 64 px en 640 y 78 px en 1280; los
carruseles muestran una tarjeta y media en celular; los títulos de sección suben de 32 a 52 px.

## Cómo iterar

1. Un valor nuevo se agrega aquí, se exporta y recién ahí se usa:
   `node ~/.claude/skills/web-creativa/herramientas-sistema/export-theme.mjs DESIGN.md --static > src/app/theme.css`.
2. Antes de entregar: `pnpm design:check` (la sonda con trinquete). Falla si alguna categoría sube respecto de
   `.design-system-base.json`. Al limpiar un archivo, se vuelve a guardar la base más baja con
   `pnpm design:save`.
3. Al tocar un archivo viejo, se deja limpio lo de ese archivo.

## Lo que falta

- Unificar la escala vieja de texto con los roles nuevos (hoy conviven).
- Decidir si `brand` y `mark` quedan como dos azules.
- Los fondos de carga de cada portada del blog (`portada-blog.tsx`) son el tono de su foto: son datos de la
  imagen, no del sistema, y se quedan como están.
- Los degradados del héroe y del formulario de contacto todavía llevan sus colores escritos dentro.
