"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { Preguntas } from "~/components/axium/preguntas";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselProgress,
} from "~/components/ui/carousel";
import {
  HEROE,
  LAMINAS_MARCA,
  MARCAS,
  PIEZAS_META,
  PIEZAS_REDES,
  SILLON,
  VIDEO_MARCA,
} from "~/data/pagina-marca";
import { useTranslation } from "~/hooks/useTranslation";
import { altEn } from "~/lib/alt";

/**
 * Marca y crecimiento, tercera ronda (2026-11-17). Alexander, sobre la versión corta: una rejilla bento
 * como la de superside.com (tarjetas de distinto tamaño: una foto-mockup a sangre y otras en color pleno
 * con piezas flotando), sin precios, y una historia que se entienda bajando, con un botón al final de
 * cada bloque:
 *   1. héroe: qué hacemos (la jugadora con el post de Rematch)
 *   2. qué hacemos: el bento (contenido para redes, Meta Ads, video y reels, identidad de marca)
 *   3. así se ven: seis piezas reales
 *   4. qué incluye cada plan (Básico y con Meta Ads, tal cual el flyer, sin montos)
 *   5. cómo empezar: tres pasos
 * y las preguntas y el formulario. Cada botón lleva al formulario y le dice qué eligió la persona
 * (evento `axium:interes`, que CaseContactCTA pone en el mensaje si está vacío).
 */

const NOCHE = "#060C20";
const AZUL = "#0068C2";
const LIMA = "#B5DF01";
const CREMA = "#F1EBE1";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
const h2Cls = "titulo-seccion text-[#060C20]";
const CURVA = "ease-[cubic-bezier(.22,1,.36,1)]";
const BOTON = `inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors duration-300 ${CURVA}`;

const sinMovimiento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Un botón que lleva al formulario y le dice qué eligió la persona */
function Llamado({
  texto,
  interes,
  tono,
  className = "",
}: {
  texto: string;
  interes: string;
  tono: "oscuro" | "claro" | "contorno";
  className?: string;
}) {
  const color =
    tono === "oscuro"
      ? "bg-[#060C20] text-white hover:bg-[#0B1838]"
      : tono === "claro"
        ? "bg-white text-[#060C20] hover:bg-white/90"
        : "border border-white/40 text-white hover:bg-white/10";
  return (
    <Link
      href="#contacto"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("axium:interes", { detail: interes })
        )
      }
      className={`${BOTON} ${color} ${className}`}
    >
      {texto}
    </Link>
  );
}

/**
 * La foto del héroe en un <picture>: la apaisada desde md (a fondo completo, detrás del texto) y la
 * vertical en el teléfono (arriba, con el texto debajo). Con dos <Image priority> se bajarían las dos.
 */
function FotoHeroe({ alt }: { alt: string }) {
  const comun = {
    alt,
    fill: true,
    priority: true,
    quality: 85,
    sizes: "100vw",
  };
  const {
    props: { srcSet: escritorio },
  } = getImageProps({ ...comun, src: HEROE.escritorio.src });
  const {
    props: { srcSet: telefono, ...resto },
  } = getImageProps({ ...comun, src: HEROE.telefono.src });
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={escritorio} sizes="140vw" />
      <source srcSet={telefono} sizes="100vw" />
      {/* biome-ignore lint/a11y/useAltText: el alt viene en `resto` */}
      <img
        {...resto}
        fetchPriority="high"
        className="object-cover object-top md:object-[right_center]"
      />
    </picture>
  );
}

/** El vídeo del celular: primero el póster; el vídeo solo sin movimiento reducido, y en pausa fuera de pantalla */
function VideoCelular({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mover, setMover] = useState(false);
  const [chico, setChico] = useState(false);

  // el vídeo (y su póster) se piden recién cuando la tarjeta se acerca a la pantalla
  useEffect(() => {
    const el = ref.current;
    if (!el || sinMovimiento()) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        setChico(window.innerWidth < 768);
        setMover(true);
        io.disconnect();
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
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
      className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B1430]"
    >
      <Image
        src={VIDEO_MARCA.poster}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="scale-[1.45] object-cover"
      />
      {mover && (
        <video
          ref={video}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          poster={VIDEO_MARCA.poster}
          className="absolute inset-0 size-full scale-[1.45] object-cover"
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

/** Un visto dibujado (no un ícono de librería) para las listas de los planes */
function Visto({ claro }: { claro?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`mt-[3px] size-[18px] shrink-0 ${claro ? "text-[#8ECBC4]" : "text-[#0068C2]"}`}
    >
      <circle cx="10" cy="10" r="9.25" fill="currentColor" opacity=".16" />
      <path
        d="M6 10.4 8.7 13 14 7.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** El encabezado de una tarjeta del bento */
function Cabeza({
  titulo,
  texto,
  claro,
}: {
  titulo: string;
  texto: string;
  claro?: boolean;
}) {
  return (
    <>
      <h3
        className="text-[24px] leading-[1.15] tracking-[-0.02em] text-balance md:text-[28px]"
        style={titular}
      >
        {titulo}
      </h3>
      <p
        className={`mt-3 max-w-[42ch] text-[15.5px] leading-[1.55] md:text-[16.5px] ${
          claro ? "text-white/90" : "text-[#060C20]/80"
        }`}
      >
        {texto}
      </p>
    </>
  );
}

function Seccion({
  id,
  fondo,
  children,
}: {
  id?: string;
  fondo: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-nav-theme="light"
      className="scroll-mt-16"
      style={{ backgroundColor: fondo }}
    >
      <div className="container-section">
        <div className="content-section py-20 md:py-28">{children}</div>
      </div>
    </section>
  );
}

export function PaginaMarca() {
  const { t, locale } = useTranslation("services");
  const K = "paginas.marca";
  const V = `${K}.v4`;
  const C = "paginasComun";
  const S = `${V}.servicios`;

  const lista = (clave: string, max = 12) => {
    const out: number[] = [];
    for (let i = 0; i < max; i++) {
      if (t(`${clave}.${i}`) === `${clave}.${i}`) break;
      out.push(i);
    }
    return out;
  };
  const textos = (clave: string) => lista(clave).map((i) => t(`${clave}.${i}`));
  const existe = (clave: string) => t(clave) !== clave;
  const interes = (k: string) => t(`${V}.interes.${k}`);

  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      {/* 1 · Héroe a fondo completo: en escritorio el texto a la izquierda sobre un degradado navy (0,92 → 0
          entre el 0 % y el 58 %); en el teléfono la foto arriba y el texto debajo, sobre navy */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden text-white md:flex md:min-h-[720px] md:items-center lg:min-h-[780px]"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="relative aspect-[3/4] w-full md:absolute md:inset-0 md:aspect-auto">
          <FotoHeroe alt={t(`${V}.heroeAlt`)} />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[38%] md:hidden"
            style={{
              background: `linear-gradient(180deg, rgba(6,12,32,0) 0%, ${NOCHE} 100%)`,
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,12,32,.92) 0%, rgba(6,12,32,.72) 32%, rgba(6,12,32,0) 58%)",
            }}
          />
        </div>
        <div className="container-section relative w-full">
          <div className="content-section -mt-16 pb-14 md:mt-0 md:py-36">
            <div className="md:max-w-[56%] lg:max-w-[52%]">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex flex-wrap gap-2 text-[13px] text-white/70 md:mb-8"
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
                <span className="text-white/90">{t(`${K}.nombre`)}</span>
              </nav>
              <h1
                className="max-w-[16ch] text-[clamp(40px,4.6vw,70px)] leading-[1.02] tracking-[-0.035em]"
                style={titular}
              >
                {t(`${K}.titulo`)}
              </h1>
              <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.6] text-white/85 md:text-[18px]">
                {t(`${V}.bajada`)}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3 max-[400px]:flex-col max-[400px]:items-stretch">
                <Llamado
                  texto={t(`${V}.cta.plan`)}
                  interes={interes("plan")}
                  tono="claro"
                />
                <Link
                  href="#servicios"
                  className={`${BOTON} border border-white/35 text-white hover:bg-white/10`}
                >
                  {t(`${V}.cta.ver`)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Qué hacemos: el bento, cuatro servicios reales en tarjetas de distinto tamaño */}
      <Seccion id="servicios" fondo="#FFFFFF">
        <h2 className={h2Cls} style={titular}>
          {t(`${S}.titulo`)}
        </h2>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Contenido para redes: la foto-mockup a sangre */}
          <article className="relative flex flex-col overflow-hidden rounded-[20px] bg-[#2A2118] p-6 text-white md:col-span-2 md:min-h-[540px] md:p-8">
            <div className="relative order-2 -mx-6 mt-6 aspect-[4/3] md:absolute md:inset-0 md:order-none md:m-0 md:aspect-auto">
              <Image
                src={SILLON}
                alt={t(`${S}.redes.alt`)}
                fill
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="object-cover object-[68%_center] md:object-[72%_center]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 hidden md:block"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(28,20,12,.78) 0%, rgba(28,20,12,.45) 34%, rgba(28,20,12,0) 60%, rgba(28,20,12,.55) 100%)",
                }}
              />
            </div>
            <div className="relative order-1 max-w-[34ch]">
              <Cabeza
                titulo={t(`${S}.redes.titulo`)}
                texto={t(`${S}.redes.texto`)}
                claro
              />
            </div>
            <Llamado
              texto={t(`${S}.redes.cta`)}
              interes={interes("redes")}
              tono="claro"
              className="relative order-3 mt-6 w-full sm:w-fit md:mt-auto"
            />
          </article>

          {/* Campañas en Meta Ads: azul de Axium con tres piezas flotando en fila (media fila del bento) */}
          <article
            className="relative flex min-h-[460px] flex-col overflow-hidden rounded-[20px] p-6 text-white md:col-span-2 md:min-h-[540px] md:p-8"
            style={{ backgroundColor: AZUL }}
          >
            <Cabeza
              titulo={t(`${S}.meta.titulo`)}
              texto={t(`${S}.meta.texto`)}
              claro
            />
            <div
              aria-hidden="true"
              className="relative mt-6 h-[240px] sm:h-[300px]"
            >
              {PIEZAS_META.map((src, i) => (
                <span
                  key={src}
                  className={`absolute bottom-0 aspect-[4/5] overflow-hidden rounded-[10px] shadow-[0_20px_40px_-18px_rgba(6,12,32,.55)] ${
                    i === 1
                      ? "left-1/2 z-10 w-[62%] -translate-x-1/2 sm:w-[40%]"
                      : i === 0
                        ? "bottom-5 left-[2%] hidden w-[32%] sm:block"
                        : "right-[2%] bottom-5 hidden w-[32%] sm:block"
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 260px, 220px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <Llamado
              texto={t(`${S}.meta.cta`)}
              interes={interes("meta")}
              tono="claro"
              className="relative mt-6 w-full sm:w-fit"
            />
          </article>

          {/* Video y reels: lima de Rematch con el vídeo del celular */}
          <article
            className="relative flex min-h-[460px] flex-col overflow-hidden rounded-[20px] p-6 text-[#060C20] md:min-h-[540px] md:p-8"
            style={{ backgroundColor: LIMA }}
          >
            <Cabeza
              titulo={t(`${S}.reels.titulo`)}
              texto={t(`${S}.reels.texto`)}
            />
            <div className="-mx-6 mt-6 flex flex-1 items-end md:-mx-8">
              <VideoCelular alt={t(`${S}.reels.alt`)} />
            </div>
            <Llamado
              texto={t(`${S}.reels.cta`)}
              interes={interes("reels")}
              tono="oscuro"
              className="mt-6 w-full"
            />
          </article>

          {/* Identidad de marca: crema de Aurore con tres piezas reales y las seis marcas, cada una a su caso */}
          <article
            className="grid overflow-hidden rounded-[20px] p-6 text-[#060C20] md:p-8 lg:col-span-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-8 lg:p-10"
            style={{ backgroundColor: CREMA }}
          >
            <div className="flex flex-col">
              <Cabeza
                titulo={t(`${S}.marca.titulo`)}
                texto={t(`${S}.marca.texto`)}
              />
              <p className="mt-6 text-[14px] text-[#060C20]/70">
                {t(`${S}.marca.hicimos`)}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {MARCAS.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={`/casos-de-exito/${m.slug}`}
                      className="inline-flex min-h-11 items-center text-[16px] font-medium underline decoration-[#060C20]/25 underline-offset-4 hover:decoration-[#060C20]"
                    >
                      {m.cliente}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 hidden lg:mt-auto lg:block">
                <Llamado
                  texto={t(`${S}.marca.cta`)}
                  interes={interes("marca")}
                  tono="oscuro"
                  className="w-fit"
                />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-2.5 lg:mt-0 lg:-my-4 lg:-mr-4 lg:grid-cols-[2fr_1fr] lg:grid-rows-2 lg:gap-3">
              {LAMINAS_MARCA.map((l, i) => (
                <span
                  key={l.src}
                  className={`relative overflow-hidden rounded-[12px] ${
                    i === 0
                      ? "col-span-2 aspect-[3/2] bg-[#0A0A0B] lg:col-span-1 lg:row-span-2 lg:aspect-auto"
                      : i === 1
                        ? "aspect-[4/3] bg-[#B5DF01] lg:aspect-auto"
                        : "aspect-[4/3] lg:aspect-auto"
                  }`}
                >
                  <Image
                    src={l.src}
                    alt={altEn(l.alt, locale)}
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 50vw, 100vw"
                        : "(min-width: 1024px) 25vw, 50vw"
                    }
                    className={i === 2 ? "object-cover" : "object-contain"}
                  />
                </span>
              ))}
            </div>
            <Llamado
              texto={t(`${S}.marca.cta`)}
              interes={interes("marca")}
              tono="oscuro"
              className="mt-6 w-full lg:hidden"
            />
          </article>
        </div>
      </Seccion>

      {/* 3 · Así se ven: seis piezas reales sin montos (ni la del vídeo, ni la del héroe, ni las de Meta Ads) */}
      <Seccion id="piezas" fondo="#F3F7FB">
        <h2 className={h2Cls} style={titular}>
          {t(`${V}.piezas.titulo`)}
        </h2>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-[#060C20]/75 md:text-[18px]">
          {t(`${V}.piezas.texto`)}
        </p>
        <Carousel
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            dragFree: true,
            breakpoints: { "(min-width: 768px)": { active: false } },
          }}
          aria-label={t(`${V}.piezas.titulo`)}
          className="mt-10 md:mt-14"
        >
          <div className="max-md:mr-[calc((100%_-_100vw)/2)]">
            <CarouselContent className="-ml-3 md:ml-0 md:grid md:grid-cols-3 md:gap-3 lg:grid-cols-6">
              {PIEZAS_REDES.map((p) => (
                <CarouselItem
                  key={p.src}
                  className="basis-[62%] cursor-grab touch-pan-y pl-3 select-none active:cursor-grabbing md:cursor-auto md:pl-0 md:select-auto"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-white">
                    <Image
                      src={p.src}
                      alt={altEn(p.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 24vw, (min-width: 768px) 45vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
              <div aria-hidden="true" className="w-4 shrink-0 md:hidden" />
            </CarouselContent>
          </div>
          <CarouselProgress
            deslizante
            className="mt-6 h-0.5 w-full overflow-hidden rounded-full bg-[#060C20]/10 md:hidden"
            barClassName="rounded-full bg-[#060C20]/70"
          />
        </Carousel>
        <Link
          href="#planes"
          className={`${BOTON} mt-10 bg-[#060C20] text-white hover:bg-[#0B1838] max-[400px]:w-full`}
        >
          {t(`${V}.piezas.cta`)}
        </Link>
      </Seccion>

      {/* 4 · Qué incluye cada plan: el flyer tal cual, sin montos */}
      <Seccion id="planes" fondo="#FFFFFF">
        <h2 className={h2Cls} style={titular}>
          {t(`${V}.planes.titulo`)}
        </h2>
        <p className="mt-5 text-[17px] text-[#060C20]/75 md:text-[18px]">
          {t(`${V}.planes.texto`)}
        </p>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:gap-5">
          {(["basico", "meta"] as const).map((plan) => {
            const kp = `${V}.planes.${plan}`;
            const oscuro = plan === "meta";
            return (
              <article
                key={plan}
                className={`flex flex-col rounded-[20px] p-6 md:p-9 ${
                  oscuro
                    ? "bg-[#060C20] text-white"
                    : "bg-[#F3F7FB] text-[#060C20]"
                }`}
              >
                <h3
                  className="text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[30px]"
                  style={titular}
                >
                  {t(`${kp}.nombre`)}
                </h3>
                <ul
                  className={`mt-6 flex flex-col gap-3 border-t pt-6 text-[16px] leading-[1.45] md:mb-7 ${
                    oscuro ? "border-white/12" : "border-[#060C20]/10"
                  }`}
                >
                  {textos(`${kp}.items`).map((it) => (
                    <li key={it} className="flex gap-3">
                      <Visto claro={oscuro} />
                      {it}
                    </li>
                  ))}
                </ul>
                <p
                  className={`mt-7 rounded-[12px] px-4 py-3 text-[14.5px] leading-[1.5] md:mt-auto ${
                    oscuro
                      ? "bg-white/[0.07] text-white/85"
                      : "bg-white text-[#060C20]/75"
                  }`}
                >
                  {t(`${kp}.nota`)}
                </p>
                <Llamado
                  texto={t(`${kp}.cta`)}
                  interes={interes(plan === "meta" ? "conMeta" : "basico")}
                  tono={oscuro ? "claro" : "oscuro"}
                  className="mt-6 w-full"
                />
              </article>
            );
          })}
        </div>
      </Seccion>

      {/* 5 · Cómo empezar: tres pasos y el botón al formulario */}
      <section
        data-nav-theme="dark"
        className="text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="container-section">
          <div className="content-section grid gap-10 py-20 md:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16">
            <div>
              <h2 className="titulo-seccion" style={titular}>
                {t(`${V}.empezar.titulo`)}
              </h2>
            </div>
            <div>
              <ol className="grid gap-4 md:grid-cols-3">
                {textos(`${V}.empezar.pasos`).map((p) => (
                  <li
                    key={p}
                    className="rounded-[16px] bg-white/[0.06] p-5 ring-1 ring-white/10 md:p-6"
                  >
                    <p className="text-[16.5px] leading-[1.5] text-white/90">
                      {p}
                    </p>
                  </li>
                ))}
              </ol>
              <Llamado
                texto={t(`${V}.empezar.cta`)}
                interes={interes("plan")}
                tono="claro"
                className="mt-8 max-[400px]:w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6 · Preguntas frecuentes y el formulario */}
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
