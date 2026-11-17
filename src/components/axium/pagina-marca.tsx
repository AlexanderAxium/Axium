"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { RetoHecho } from "~/components/axium/pagina-servicio";
import { Preguntas } from "~/components/axium/preguntas";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselProgress,
} from "~/components/ui/carousel";
import { LOGOS_STACK } from "~/data/logos-stack";
import {
  ALYER_FOTO,
  ALYER_MOSAICO,
  FEED_REMATCH,
  IDENTIDADES,
  LANZAMIENTO,
  MAS_MARCAS,
  MINIATURAS,
  PIEZAS,
  PIEZAS_AXIUM,
  VIDEO_MARCA,
} from "~/data/pagina-marca";
import { PAGINAS_SERVICIO, rutaServicio } from "~/data/servicios-paginas";
import { useTranslation } from "~/hooks/useTranslation";
import { altEn } from "~/lib/alt";

/**
 * Marca y crecimiento (2026-11-17), con superside.com/social-media-creative de referencia
 * (Alexander: «me gusta mucho»). Es la única página de servicio que no usa el molde
 * (pagina-servicio.tsx): el resto sigue igual.
 *
 * De Superside se tomó la estructura, no su retórica ni su aspecto: el héroe con la pieza en
 * movimiento a un lado y, debajo, un índice de lo que se hace con su miniatura; la retícula de
 * tarjetas de distinto tamaño donde cada servicio enseña su trabajo; el proceso con el título fijo a
 * la izquierda y los pasos en una línea; y el cierre con foto. No se tomó: los logos de clientes, el
 * testimonio con cifras, la tipografía itálica, sus colores ni los artículos (no tenemos el dato o
 * no es nuestro). Todo lo que se ve es trabajo real de Axium (data/pagina-marca.ts), salvo dos fotos
 * del tema hechas con OpenAI en publicidad y medición.
 *
 * El orden responde las preguntas del visitante:
 *   1. ¿qué hacen y es para mí? → héroe con el vídeo de tres marcas en un celular, y el índice
 *   2. ¿qué me pueden hacer exactamente? → seis tarjetas, cada una con su trabajo
 *   3. ¿lo han hecho de verdad? → Alyer en detalle
 *   4. ¿qué más? → cuatro marcas más, cada una con su caso
 *   5. ¿con qué trabajan? → herramientas
 *   6. ¿cómo sería? → cuatro pasos y lo que te llevas en cada uno
 *   7. ¿y la web? → el puente al servicio de webs
 *   8. dudas y contacto
 */

const NOCHE = "#060C20";
const AZUL = "#0072CF";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
const h2Cls = "titulo-seccion text-[#060C20]";

const GRANO = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

function Grano({ opacidad = 0.07 }: { opacidad?: number }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-overlay"
      style={{ backgroundImage: GRANO, opacity: opacidad }}
    />
  );
}

const sinMovimiento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * El vídeo del héroe. Primero se pinta el póster (es lo primero que se ve y cuenta para la carga);
 * después, si no se pidió movimiento reducido, el vídeo encima. Se pausa fuera de pantalla y, en
 * pantallas angostas, baja el de 720 px.
 */
function VideoCelular({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mover, setMover] = useState(false);
  const [chico, setChico] = useState(false);

  useEffect(() => {
    if (sinMovimiento()) return;
    setChico(window.innerWidth < 768);
    setMover(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    const v = video.current;
    if (!mover || !el || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [mover]);

  return (
    <div
      ref={ref}
      className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#E9E1D6] ring-1 ring-white/10"
    >
      <Image
        src={VIDEO_MARCA.poster}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover"
      />
      {mover && (
        <video
          ref={video}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={VIDEO_MARCA.poster}
          className="absolute inset-0 size-full object-cover"
        >
          {chico ? (
            <source src={VIDEO_MARCA.mp4Chico} type="video/mp4" />
          ) : (
            <>
              <source src={VIDEO_MARCA.webm} type="video/webm" />
              <source src={VIDEO_MARCA.mp4} type="video/mp4" />
            </>
          )}
        </video>
      )}
    </div>
  );
}

/** Identidad visual: elige una marca y se ven su paleta y su tipografía, tal como están en su manual */
function Identidades({
  etiqueta,
  locale,
}: { etiqueta: string; locale: string }) {
  const [activa, setActiva] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div className="mt-6 flex flex-1 flex-col">
      <div
        role="tablist"
        aria-label={etiqueta}
        className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap"
      >
        {IDENTIDADES.map((m, i) => (
          <button
            key={m.marca}
            type="button"
            role="tab"
            id={`${uid}-t${i}`}
            aria-selected={activa === i}
            aria-controls={`${uid}-p`}
            onClick={() => setActiva(i)}
            className={`h-11 shrink-0 rounded-full px-4 text-[14px] font-medium transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
              activa === i
                ? "bg-[#060C20] text-white"
                : "bg-white text-[#060C20]/75 ring-1 ring-[#060C20]/10 hover:text-[#060C20]"
            }`}
          >
            {m.marca}
          </button>
        ))}
      </div>
      <div
        id={`${uid}-p`}
        role="tabpanel"
        aria-labelledby={`${uid}-t${activa}`}
        className="flex flex-1 flex-col"
      >
        <Tira
          etiqueta={IDENTIDADES[activa]?.marca ?? ""}
          piezas={(IDENTIDADES[activa]?.laminas ?? []).map((l) => (
            <Pieza
              key={l.src}
              src={l.src}
              alt={altEn(l.alt, locale)}
              forma="aspect-square"
            />
          ))}
        />
        <div className="mt-5 hidden flex-1 grid-cols-2 gap-3 md:grid">
          {[0, 1].map((j) => (
            <div
              key={j}
              className="relative aspect-square overflow-hidden rounded-[12px] bg-[#E7ECF3]"
            >
              {IDENTIDADES.map((m, i) => {
                const lamina = m.laminas[j as 0 | 1];
                return (
                  <Image
                    key={lamina.src}
                    src={lamina.src}
                    alt={activa === i ? altEn(lamina.alt, locale) : ""}
                    aria-hidden={activa === i ? undefined : true}
                    fill
                    sizes="(min-width: 1024px) 26vw, 50vw"
                    className={`object-cover transition-opacity duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                      activa === i ? "opacity-100" : "opacity-0"
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Una pieza dentro de una tira o una retícula */
function Pieza({
  src,
  alt,
  forma,
  fondo,
  contener,
}: {
  src: string;
  alt: string;
  forma: string;
  fondo?: string;
  contener?: "logo" | "entera";
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[12px] bg-black/5 ${forma}`}
      style={fondo ? { backgroundColor: fondo } : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="80vw"
        className={
          contener === "logo"
            ? "object-contain p-[16%]"
            : contener === "entera"
              ? "object-contain"
              : "object-cover"
        }
      />
    </div>
  );
}

/**
 * Redes y contenido: seis piezas del feed de Rematch en su cuadrícula, sin dibujar una interfaz de
 * Instagram alrededor (el crítico, 2026-11-17: un perfil a medias se lee como interfaz inventada).
 */
function FeedRejilla({ alt }: { alt: string }) {
  return (
    <>
      <Tira
        etiqueta={alt}
        piezas={FEED_REMATCH.map((src) => (
          <Pieza key={src} src={src} alt="" forma="aspect-[4/5]" />
        ))}
      />
      <div
        className="hidden grid-cols-3 gap-1.5 overflow-hidden rounded-[12px] md:grid lg:grid-cols-6"
        role="img"
        aria-label={alt}
      >
        {FEED_REMATCH.map((src) => (
          <div key={src} className="relative aspect-[4/5] bg-white/10">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 12vw, 30vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </>
  );
}

/** Publicidad: tres piezas publicadas de Axium, cada una con un objetivo y su llamado */
function PiezasCampana({ alts }: { alts: string[] }) {
  return (
    <>
      <Tira
        etiqueta={alts.join(" ")}
        piezas={PIEZAS_AXIUM.map((src, i) => (
          <Pieza key={src} src={src} alt={alts[i] ?? ""} forma="aspect-[4/5]" />
        ))}
      />
      <div className="hidden grid-cols-3 gap-2 md:grid">
        {PIEZAS_AXIUM.map((src, i) => (
          <div
            key={src}
            className="relative aspect-[4/5] overflow-hidden rounded-[8px] bg-white/10"
          >
            <Image
              src={src}
              alt={alts[i] ?? ""}
              fill
              sizes="(min-width: 1024px) 12vw, 30vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * SEO y medición: cómo está armado el informe del mes, con sus tres partes (las del paso «Medir y
 * mejorar») y las herramientas con que se mide. Sin cifras: no hay un informe real que enseñar.
 */
function Informe({
  titulo,
  partes,
  fuentes,
}: {
  titulo: string;
  partes: { titulo: string; texto: string }[];
  fuentes: string;
}) {
  return (
    <div className="rounded-[12px] bg-white p-5 text-[#060C20] shadow-[0_24px_48px_-28px_rgba(6,12,32,.45)]">
      <p className="text-[17px] font-medium" style={titular}>
        {titulo}
      </p>
      <ul className="mt-3">
        {partes.map((p) => (
          <li
            key={p.titulo}
            className="border-t border-[#060C20]/10 py-3 last:pb-0"
          >
            <p className="text-[14.5px] font-medium">{p.titulo}</p>
            <p className="mt-1 text-[14px] leading-[1.5] text-[#060C20]/70">
              {p.texto}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#060C20]/10 pt-4 text-[13px] text-[#060C20]/70">
        <span>{fuentes}</span>
        <span className="flex items-center gap-2.5">
          {(["googleanalytics", "googlesearchconsole"] as const).map((slug) => (
            <span
              key={slug}
              role="img"
              aria-label={
                slug === "googleanalytics"
                  ? "Google Analytics"
                  : "Search Console"
              }
              className="size-5"
              style={{
                backgroundColor: LOGOS_STACK[slug]?.hex,
                maskImage: `url(/images/logos-stack/${slug}.svg)`,
                WebkitMaskImage: `url(/images/logos-stack/${slug}.svg)`,
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

/** Una tarjeta de «qué hacemos»: título y texto, y su trabajo debajo */
function Tarjeta({
  id,
  titulo,
  texto,
  tono = "claro",
  className = "",
  children,
}: {
  id: string;
  titulo: string;
  texto: string;
  tono?: "claro" | "azul" | "noche";
  className?: string;
  children: React.ReactNode;
}) {
  const fondo =
    tono === "azul"
      ? "bg-[#0068C2] text-white"
      : tono === "noche"
        ? "bg-[#060C20] text-white"
        : "bg-[#F3F7FB] text-[#060C20]";
  const suave = tono === "claro" ? "text-[#060C20]/70" : "text-white/95";
  return (
    <article
      id={id}
      className={`relative flex scroll-mt-24 flex-col overflow-hidden rounded-[20px] p-5 md:p-7 ${fondo} ${className}`}
    >
      <h3
        className="text-[24px] leading-[1.15] tracking-[-0.02em] md:text-[28px]"
        style={titular}
      >
        {titulo}
      </h3>
      <p className={`mt-3 max-w-[46ch] text-[15.5px] leading-[1.6] ${suave}`}>
        {texto}
      </p>
      {children}
    </article>
  );
}

/** El título de cada grupo (por proyecto o cada mes), con su bajada debajo */
function Grupo({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <div>
      <h2 className={h2Cls} style={titular}>
        {titulo}
      </h2>
      <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-[#060C20]/70 md:text-[17px]">
        {texto}
      </p>
    </div>
  );
}

/** El botón que cierra cada bloque y lleva al formulario */
function Llamado({ texto }: { texto: string }) {
  return (
    <Link
      href="#contacto"
      className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-[#060C20] px-6 text-[15px] font-medium text-white transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-[#0B1838] max-[400px]:w-full"
    >
      {texto}
    </Link>
  );
}

/**
 * Las piezas de una tarjeta en el celular: un carrusel de una pieza al 78 % del ancho, que se arrastra
 * (Embla, como «Más marcas»), para que se lean; en tableta y escritorio va la retícula de la tarjeta.
 */
function Tira({ etiqueta, piezas }: { etiqueta: string; piezas: ReactNode[] }) {
  return (
    <Carousel
      opts={{ align: "start", containScroll: "trimSnaps", dragFree: true }}
      aria-label={etiqueta}
      className="-mx-5 mt-6 md:hidden"
    >
      <CarouselContent className="ml-3">
        {piezas.map((pz, i) => (
          <CarouselItem
            // biome-ignore lint/suspicious/noArrayIndexKey: las piezas son fijas y no cambian de orden
            key={i}
            className="basis-[78%] cursor-grab touch-pan-y pl-2 select-none active:cursor-grabbing"
          >
            {pz}
          </CarouselItem>
        ))}
        <div aria-hidden="true" className="w-5 shrink-0" />
      </CarouselContent>
      <CarouselProgress
        deslizante
        className="mx-5 mt-4 h-0.5 overflow-hidden rounded-full bg-current/15"
        barClassName="rounded-full bg-current/70"
      />
    </Carousel>
  );
}

/**
 * Cómo trabajamos, con el título fijo a la izquierda y los pasos sobre una línea que se enciende al
 * bajar, cada nodo una sola vez (el «How we work» de Superside, con nuestros cuatro pasos).
 */
function Proceso({
  titulo,
  bajada,
  tellevas,
  pasos,
}: {
  titulo: string;
  bajada: string;
  tellevas: string;
  pasos: { titulo: string; texto: string; entrega?: string }[];
}) {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [hasta, setHasta] = useState(-1);
  useEffect(() => {
    if (sinMovimiento()) {
      setHasta(pasos.length - 1);
      return;
    }
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          const i = refs.current.indexOf(e.target as HTMLLIElement);
          setHasta((h) => Math.max(h, i));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -35% 0px" }
    );
    for (const el of refs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, [pasos.length]);

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-clip text-white"
      style={{ backgroundColor: NOCHE }}
    >
      <Grano opacidad={0.05} />
      <div className="container-section relative">
        <div className="content-section grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="titulo-seccion max-w-[14ch]" style={titular}>
              {titulo}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-[1.6] text-white/70 md:text-[17px]">
              {bajada}
            </p>
          </div>
          <ol className="relative">
            {pasos.map((p, i) => {
              const encendido = i <= hasta;
              return (
                <li
                  key={p.titulo}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0 md:gap-x-7"
                >
                  {/* el tramo de línea hasta el siguiente nodo */}
                  {i < pasos.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-[44px] bottom-0 left-[21.5px] w-px bg-white/15"
                    >
                      <span
                        className="block w-full origin-top bg-[#0092D1] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
                        style={{
                          height: "100%",
                          transform: `scaleY(${i < hasta ? 1 : 0})`,
                        }}
                      />
                    </span>
                  )}
                  <span
                    className={`flex size-11 items-center justify-center rounded-full text-[15px] tabular-nums ring-1 transition-colors duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      encendido
                        ? "bg-[#0092D1]/15 text-white ring-[#0092D1]"
                        : "text-white/60 ring-white/20"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="pt-2">
                    <h3 className="text-[21px] leading-[1.25] font-medium md:text-[23px]">
                      {p.titulo}
                    </h3>
                    <p className="mt-2.5 max-w-[48ch] text-[15.5px] leading-[1.65] text-white/70">
                      {p.texto}
                    </p>
                    {p.entrega && (
                      <p className="mt-3 text-[14.5px] text-white/60">
                        {tellevas}{" "}
                        <span className="text-white/90">{p.entrega}</span>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function PaginaMarca() {
  const { t, locale } = useTranslation("services");
  const K = "paginas.marca";
  const V = `${K}.v2`;
  const C = "paginasComun";
  const datos = PAGINAS_SERVICIO.marca;
  const { detalle } = datos;
  const KD = `${K}.detalle`;

  const lista = (clave: string, max = 10) => {
    const out: number[] = [];
    for (let i = 0; i < max; i++) {
      const v = t(`${clave}.${i}`);
      if (v === `${clave}.${i}`) break;
      out.push(i);
    }
    return out;
  };
  const textos = (clave: string) => lista(clave).map((i) => t(`${clave}.${i}`));
  const existe = (clave: string) => t(clave) !== clave;

  const hacemos = lista(`${K}.hacemos`).map((i) => ({
    id: `hacemos-${i}`,
    titulo: t(`${K}.hacemos.${i}.titulo`),
    texto: t(`${K}.hacemos.${i}.texto`),
  }));
  const h = (i: number) =>
    hacemos[i] ?? { id: `hacemos-${i}`, titulo: "", texto: "" };

  const capas = lista(`${K}.stack.capas`).map((i) => {
    const kc = `${K}.stack.capas.${i}`;
    return {
      nombre: t(`${kc}.nombre`),
      items: lista(`${kc}.items`).map((j) => ({
        nombre: t(`${kc}.items.${j}.nombre`),
        slug: existe(`${kc}.items.${j}.slug`)
          ? t(`${kc}.items.${j}.slug`)
          : undefined,
      })),
    };
  });

  const chip =
    "rounded-full border px-3 py-1 text-[13.5px] leading-[1.4] whitespace-nowrap";

  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      {/* 1 · Héroe: lo que hacemos a la izquierda, el vídeo de tres marcas a la derecha, y el índice */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <Grano />
        <div className="container-section relative">
          <div className="content-section grid items-center gap-10 pt-28 pb-10 md:pt-36 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-14">
            <div>
              <nav
                aria-label="Breadcrumb"
                className="mb-8 flex flex-wrap gap-2 text-[13px] text-white/60"
              >
                <Link
                  href="/"
                  className="-my-3.5 inline-flex min-h-11 items-center hover:text-white"
                >
                  {t(`${C}.inicio`)}
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  href="/#servicios"
                  className="-my-3.5 inline-flex min-h-11 items-center hover:text-white"
                >
                  {t(`${C}.servicios`)}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-white/85">{t(`${K}.nombre`)}</span>
              </nav>
              <h1
                className="max-w-[15ch] text-[clamp(40px,6vw,76px)] leading-[1.02] tracking-[-0.035em]"
                style={titular}
              >
                {t(`${K}.titulo`)}
              </h1>
              <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-white/75 md:text-[18px]">
                {t(`${K}.bajada`)}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3 max-[400px]:flex-col max-[400px]:items-stretch">
                <Link
                  href="#contacto"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-[15px] font-medium text-[#060C20] transition-colors ease-[cubic-bezier(.22,1,.36,1)] hover:bg-white/90"
                >
                  {t(`${C}.cta`)}
                </Link>
                <Link
                  href="#proyecto"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[15px] font-medium text-white transition-colors ease-[cubic-bezier(.22,1,.36,1)] hover:bg-white/10"
                >
                  {t(`${C}.verCasos`)}
                </Link>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[560px] lg:mr-0">
              <VideoCelular alt={t(`${V}.videoAlt`)} />
            </div>
          </div>

          {/* dos entradas según lo que trae el visitante: una marca por hacer o clientes cada mes */}
          <nav
            aria-label={t(`${V}.grupos.proyecto.titulo`)}
            className="content-section relative grid gap-3 pb-14 sm:grid-cols-2 md:pb-20"
          >
            {(["proyecto", "mes"] as const).map((g, i) => (
              <a
                key={g}
                href={`#${g === "proyecto" ? "por-proyecto" : "cada-mes"}`}
                className="group flex items-center gap-4 rounded-[12px] bg-white/[0.06] p-3 pr-5 ring-1 ring-white/10 transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-white/[0.11]"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-[8px] bg-white/10">
                  <Image
                    src={MINIATURAS[i] ?? ""}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-[16px] leading-[1.3] font-medium text-white">
                    {t(`${V}.entradas.${i}.titulo`)}
                  </span>
                  <span className="mt-1 block text-[14px] leading-[1.4] text-white/70">
                    {t(`${V}.entradas.${i}.texto`)}
                  </span>
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2 · Por proyecto: la marca (identidad, manual y piezas, y el paquete de lanzamiento) */}
      <section data-nav-theme="light" className="bg-white">
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            {/* Por proyecto */}
            <div id="por-proyecto" className="scroll-mt-24">
              <Grupo
                titulo={t(`${V}.grupos.proyecto.titulo`)}
                texto={t(`${V}.grupos.proyecto.texto`)}
              />
              <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                <Tarjeta
                  id={h(0).id}
                  titulo={h(0).titulo}
                  texto={h(0).texto}
                  className="md:col-span-2"
                >
                  <Identidades
                    etiqueta={t(`${V}.identidadTabs`)}
                    locale={locale}
                  />
                </Tarjeta>
                <Tarjeta
                  id={h(1).id}
                  titulo={h(1).titulo}
                  texto={h(1).texto}
                  className="md:col-span-2 lg:col-span-1"
                >
                  <Tira
                    etiqueta={h(1).titulo}
                    piezas={PIEZAS.map((pz) => (
                      <Pieza
                        key={pz.src}
                        src={pz.src}
                        alt={altEn(pz.alt, locale)}
                        forma="aspect-[4/5]"
                      />
                    ))}
                  />
                  <div className="mt-6 hidden flex-1 grid-cols-3 gap-2 md:grid lg:grid-cols-1">
                    {PIEZAS.map((pz) => (
                      <div
                        key={pz.src}
                        className="relative aspect-[3/4] overflow-hidden rounded-[12px] bg-[#E7ECF3] lg:aspect-auto lg:min-h-[96px] lg:flex-1"
                      >
                        <Image
                          src={pz.src}
                          alt={altEn(pz.alt, locale)}
                          fill
                          sizes="(min-width: 1024px) 26vw, 30vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </Tarjeta>
                <Tarjeta
                  id={h(5).id}
                  titulo={h(5).titulo}
                  texto={h(5).texto}
                  tono="noche"
                  className="md:col-span-2 lg:col-span-3"
                >
                  <Tira
                    etiqueta={h(5).titulo}
                    piezas={LANZAMIENTO.map((img, i) => (
                      <figure key={img.src}>
                        <Pieza
                          src={img.src}
                          alt={altEn(img.alt, locale)}
                          forma="aspect-[4/5]"
                          fondo={img.contener}
                          contener={
                            img.logo
                              ? "logo"
                              : img.contener
                                ? "entera"
                                : undefined
                          }
                        />
                        <figcaption className="mt-2.5 text-[13.5px] text-white/70">
                          {t(`${V}.lanzamiento.etiquetas.${i}`)}
                        </figcaption>
                      </figure>
                    ))}
                  />
                  <div className="mt-7 hidden grid-cols-3 gap-3 md:grid">
                    {LANZAMIENTO.map((img, i) => (
                      <figure key={img.src} className="flex flex-col">
                        <div
                          className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-white/5 lg:aspect-[16/10]"
                          style={
                            img.contener
                              ? { backgroundColor: img.contener }
                              : undefined
                          }
                        >
                          <Image
                            src={img.src}
                            alt={altEn(img.alt, locale)}
                            fill
                            sizes="(min-width: 1024px) 30vw, 30vw"
                            className={
                              img.logo
                                ? "object-contain p-[16%]"
                                : img.contener
                                  ? "object-contain"
                                  : "object-cover"
                            }
                            style={{ objectPosition: img.encuadre }}
                          />
                        </div>
                        <figcaption className="mt-2.5 text-[13.5px] text-white/70">
                          {t(`${V}.lanzamiento.etiquetas.${i}`)}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  <p className="mt-4 text-[14px] text-white/70">
                    {t(`${V}.lanzamiento.nota`)}
                  </p>
                  <Link
                    href="#contacto"
                    className="mt-7 inline-flex h-12 w-fit items-center justify-center rounded-full bg-white px-6 text-[15px] font-medium text-[#060C20] transition-colors duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-white/90 max-[400px]:w-full"
                  >
                    {t(`${V}.ctaLanzamiento`)}
                  </Link>
                </Tarjeta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Alyer en detalle: su foto fundida en el navy, el reto y lo hecho, y el mosaico */}
      <section
        id="proyecto"
        data-nav-theme="dark"
        className="relative scroll-mt-16 overflow-hidden text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <Grano opacidad={0.05} />
        <div className="container-section relative">
          <div className="content-section py-20 md:py-28">
            {
              <div className="relative overflow-hidden rounded-[20px] bg-[#0A1128] ring-1 ring-white/10">
                <div className="relative aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[64%]">
                  <Image
                    src={ALYER_FOTO.src}
                    alt={t(`${KD}.titulo`)}
                    fill
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: ALYER_FOTO.encuadre }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 lg:hidden"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 45%, #0A1128 100%)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 hidden lg:block"
                    style={{
                      background:
                        "linear-gradient(90deg, #0A1128 0%, rgba(10,17,40,.82) 22%, rgba(10,17,40,.25) 55%, rgba(10,17,40,.05) 100%)",
                    }}
                  />
                </div>
                <div className="relative px-5 pt-2 pb-8 md:px-10 md:pb-10 lg:px-12 lg:pt-14 lg:pb-12">
                  <p className="text-[14px] text-white/60">
                    {t(`${C}.detalle`)}
                  </p>
                  <h2
                    className="titulo-seccion mt-3 max-w-[18ch]"
                    style={titular}
                  >
                    {t(`${KD}.titulo`)}
                  </h2>
                  <RetoHecho
                    partes={(["reto", "hicimos"] as const).map((k) => ({
                      titulo: t(`${C}.${k}`),
                      texto: t(`${KD}.${k}`),
                    }))}
                  />
                </div>
              </div>
            }

            {
              <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {ALYER_MOSAICO.map((img) => (
                  <div
                    key={img.src}
                    className={`relative overflow-hidden rounded-[12px] bg-white/5 ${
                      img.ancho === 2
                        ? "col-span-2 aspect-[2/1]"
                        : "aspect-square"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={altEn(img.alt, locale)}
                      fill
                      sizes={
                        img.ancho === 2
                          ? "(min-width: 1024px) 50vw, 100vw"
                          : "(min-width: 1024px) 25vw, 50vw"
                      }
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            }

            <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[14px] text-white/60">
                  {t(`${C}.incluyo`)}
                </span>
                {textos(`${KD}.incluyo`).map((s) => (
                  <span
                    key={s}
                    className={`${chip} border-white/20 text-white/85`}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <Link
                href={`/casos-de-exito/${detalle.caso}`}
                className="inline-flex h-11 w-fit shrink-0 items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#060C20] transition-colors ease-[cubic-bezier(.22,1,.36,1)] hover:bg-white/90"
              >
                {t(`${C}.verCaso`)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Más marcas: cuatro casos con branding, cada uno a su ficha */}
      <section data-nav-theme="light" className="bg-white">
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <h2 className={h2Cls} style={titular}>
              {t(`${V}.mas`)}
            </h2>
            <Carousel
              opts={{
                align: "start",
                containScroll: "trimSnaps",
                dragFree: true,
                breakpoints: { "(min-width: 1024px)": { active: false } },
              }}
              aria-label={t(`${V}.mas`)}
              className="mt-10 md:mt-14"
            >
              <div className="max-lg:mr-[calc((100%_-_100vw)/2)]">
                <CarouselContent className="-ml-3 lg:ml-0 lg:grid lg:grid-cols-4 lg:gap-5">
                  {MAS_MARCAS.map((m) => {
                    const kc = `${K}.${m.textos.clave}.${m.textos.i}`;
                    return (
                      <CarouselItem
                        key={m.slug}
                        className="basis-[82%] cursor-grab touch-pan-y pl-3 select-none active:cursor-grabbing sm:basis-[46%] lg:cursor-auto lg:pl-0 lg:select-auto"
                      >
                        <Link
                          href={`/casos-de-exito/${m.slug}`}
                          className="group flex h-full flex-col"
                          draggable={false}
                        >
                          <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-[#F3F7FB]">
                            <Image
                              src={m.portada}
                              alt={`${m.cliente}: ${t(`${kc}.titulo`)}`}
                              fill
                              sizes="(min-width: 1024px) 25vw, 80vw"
                              draggable={false}
                              className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                              style={{ objectPosition: m.encuadre }}
                            />
                          </div>
                          <p className="mt-5 flex items-baseline justify-between gap-3">
                            <span className="text-[17px] font-medium text-[#060C20]">
                              {m.cliente}
                            </span>
                            <span
                              className="text-[13px]"
                              style={{ color: AZUL }}
                            >
                              {t(`${kc}.categoria`)}
                            </span>
                          </p>
                          <h3 className="mt-2 text-[16px] leading-[1.45] text-[#060C20]/75">
                            {t(`${kc}.titulo`)}
                          </h3>
                          <span className="mt-4 text-[14px] font-medium text-[#060C20] underline decoration-[#060C20]/25 underline-offset-4 group-hover:decoration-[#060C20]">
                            {t(`${C}.verCaso`)}
                          </span>
                        </Link>
                      </CarouselItem>
                    );
                  })}
                  <div
                    aria-hidden="true"
                    className="w-4 shrink-0 sm:w-6 lg:hidden"
                  />
                </CarouselContent>
              </div>
              <CarouselProgress
                deslizante
                className="mt-8 h-0.5 w-full overflow-hidden rounded-full bg-[#060C20]/10 lg:hidden"
                barClassName="rounded-full bg-[#060C20]/70"
              />
            </Carousel>
            <Llamado texto={t(`${V}.ctaProyecto`)} />
          </div>
        </div>
      </section>

      {/* 5 · Cada mes: el marketing (redes, publicidad y SEO con su informe), con su forma de cobro */}
      <section
        data-nav-theme="light"
        className="border-t border-[#060C20]/10 bg-white"
      >
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            {/* Cada mes */}
            <div id="cada-mes" className="scroll-mt-24">
              <Grupo
                titulo={t(`${V}.grupos.mes.titulo`)}
                texto={t(`${V}.grupos.mes.texto`)}
              />
              <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:gap-5">
                <Tarjeta
                  id={h(2).id}
                  titulo={h(2).titulo}
                  texto={h(2).texto}
                  tono="azul"
                  className="md:col-span-2"
                >
                  <div className="mt-6 flex flex-1 flex-col justify-end">
                    <FeedRejilla alt={t(`${V}.redesAlt`)} />
                  </div>
                </Tarjeta>
                <Tarjeta id={h(3).id} titulo={h(3).titulo} texto={h(3).texto}>
                  <div className="mt-6 flex flex-1 flex-col justify-end">
                    <PiezasCampana alts={textos(`${V}.publicidadAlt`)} />
                  </div>
                </Tarjeta>
                <Tarjeta
                  id={h(4).id}
                  titulo={h(4).titulo}
                  texto={h(4).texto}
                  tono="noche"
                >
                  <div className="mt-6 flex flex-1 flex-col justify-end">
                    <Informe
                      titulo={t(`${V}.informe.titulo`)}
                      fuentes={t(`${V}.informe.fuentes`)}
                      partes={lista(`${V}.informe.partes`).map((i) => ({
                        titulo: t(`${V}.informe.partes.${i}.titulo`),
                        texto: t(`${V}.informe.partes.${i}.texto`),
                      }))}
                    />
                  </div>
                </Tarjeta>
              </div>
              <p className="mt-5 text-[14px] text-[#060C20]/70">
                {t(`${V}.notaMes`)}
              </p>
              <Llamado texto={t(`${V}.ctaMes`)} />
            </div>
          </div>
        </div>
      </section>

      {/* 6 · Herramientas y entregables: una lista por filas, el nombre de cada grupo a la izquierda */}
      {capas.length > 0 && (
        <section data-nav-theme="light" className="bg-[#F6F7FA]">
          <div className="container-section">
            <div className="content-section py-20 md:py-28">
              <h2 className={`${h2Cls} max-w-[16ch]`} style={titular}>
                {t(`${K}.secciones.stack`)}
              </h2>
              <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.6] text-[#060C20]/70 md:text-[17px]">
                {t(`${V}.herramientasBajada`)}
              </p>
              <dl className="mt-10 border-b border-[#060C20]/12 md:mt-14">
                {[
                  ...capas.map((c) => ({
                    nombre: c.nombre,
                    items: c.items.map((it) => it.nombre),
                  })),
                  {
                    nombre: t(`${V}.entregables.nombre`),
                    items: textos(`${V}.entregables.items`),
                  },
                ].map((c) => (
                  <div
                    key={c.nombre}
                    className="grid gap-2 border-t border-[#060C20]/12 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8 md:py-7"
                  >
                    <dt
                      className="text-[14px] font-medium md:pt-1"
                      style={{ color: AZUL }}
                    >
                      {c.nombre}
                    </dt>
                    <dd className="flex flex-wrap gap-x-8 gap-y-1.5 text-[17px] leading-[1.4] text-[#060C20] md:text-[20px]">
                      {c.items.map((it) => (
                        <span key={it}>{it}</span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* 7 · Cómo trabajamos */}
      <Proceso
        titulo={t(`${K}.secciones.proceso`)}
        bajada={t(`${V}.procesoBajada`)}
        tellevas={t(`${C}.tellevas`)}
        pasos={lista(`${K}.pasos`).map((i) => ({
          titulo: t(`${K}.pasos.${i}.titulo`),
          texto: t(`${K}.pasos.${i}.texto`),
          entrega: existe(`${K}.pasos.${i}.entrega`)
            ? t(`${K}.pasos.${i}.entrega`)
            : undefined,
        }))}
      />

      {/* 8 · El puente a webs, como un cierre con foto */}
      <section data-nav-theme="light" className="bg-white">
        <div className="container-section">
          <div className="content-section pt-20 md:pt-28">
            <Link
              href={rutaServicio(datos.relacionado)}
              className="group relative grid overflow-hidden rounded-[20px] text-white lg:min-h-[420px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
              style={{ backgroundColor: NOCHE }}
            >
              <div className="relative order-last flex flex-col justify-center p-5 md:p-10 lg:order-none lg:p-14">
                <h2 className="titulo-seccion max-w-[16ch]" style={titular}>
                  {t(`${K}.puente.titulo`)}
                </h2>
                <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-white/75 md:text-[17px]">
                  {t(`${K}.puente.texto`)}
                </p>
                <span className="mt-8 inline-flex h-12 w-fit items-center rounded-full bg-white px-6 text-[15px] font-medium text-[#060C20] transition-colors ease-[cubic-bezier(.22,1,.36,1)] group-hover:bg-white/90">
                  {t(`${C}.verServicio`)}
                </span>
              </div>
              <div className="relative aspect-[16/10] lg:aspect-auto">
                <Image
                  src="/images/proyects/rematch/rm-web.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.02]"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 9 · Preguntas frecuentes y contacto */}
      {existe(`${K}.faqs.0.q`) && (
        <Preguntas
          titulo={t(`${C}.faq`)}
          faqs={lista(`${K}.faqs`).map((i) => ({
            q: t(`${K}.faqs.${i}.q`),
            a: t(`${K}.faqs.${i}.a`),
          }))}
        />
      )}

      <CaseContactCTA />
    </div>
  );
}
