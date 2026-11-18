"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { Preguntas } from "~/components/axium/preguntas";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselProgress,
} from "~/components/ui/carousel";
import {
  ALYER,
  HEROE,
  MARCAS,
  PIEZAS_REDES,
  VIDEO_MARCA,
} from "~/data/pagina-marca";
import { useTranslation } from "~/hooks/useTranslation";
import { altEn } from "~/lib/alt";

/**
 * Marca y crecimiento, versión corta (2026-11-17, segunda ronda). Alexander vio la primera («muy grande
 * y enredado») y pidió algo más corto, creativo sin exagerar y profesional, sobre las páginas de
 * servicio de Superside (social media creative, ad creative y branding services, que comparten el
 * mismo esquema: héroe con foto, el problema con su pieza, los servicios en tarjetas con imagen y el
 * cierre), con los dos planes de redes de su flyer tal cual. Es la única página de servicio que no
 * usa el molde (pagina-servicio.tsx).
 *
 * Cuatro bloques, cada uno una idea y una imagen:
 *   1. héroe a fondo completo: la foto de la jugadora con el post de Rematch en el celular
 *   2. redes cada mes: el vídeo del celular (lo rehace el editor de vídeo) y seis piezas reales
 *   3. los dos planes del flyer, con precio
 *   4. branding por proyecto: Alyer en grande, cinco marcas más y el Paquete Lanzamiento
 * y después las preguntas frecuentes y el formulario.
 */

const NOCHE = "#060C20";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
const h2Cls = "titulo-seccion text-[#060C20]";
const CURVA = "ease-[cubic-bezier(.22,1,.36,1)]";

const sinMovimiento = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * La foto del héroe en un <picture>: la apaisada desde md (a fondo completo, detrás del texto) y la
 * vertical en el teléfono (arriba, con el texto debajo). Con dos <Image priority> el navegador bajaría
 * las dos (lección de case-producto, 2026-10-23).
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
      <source media="(min-width: 768px)" srcSet={escritorio} sizes="100vw" />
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

/**
 * El vídeo de la sección de redes. Primero el póster; después, si no se pidió movimiento reducido, el
 * vídeo encima, que se pausa fuera de pantalla. En pantallas angostas baja el de 720 px.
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
      className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#E9E1D6]"
    >
      <Image
        src={VIDEO_MARCA.poster}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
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

export function PaginaMarca() {
  const { t, locale } = useTranslation("services");
  const K = "paginas.marca";
  const V = `${K}.v3`;
  const C = "paginasComun";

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

  const boton =
    "inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors duration-300";

  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      {/* 1 · Héroe a fondo completo: en escritorio el texto va a la izquierda sobre un degradado navy (0,92 → 0
          entre el 0 % y el 58 %); en el teléfono la foto va arriba y el texto debajo, sobre navy */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden text-white md:flex md:min-h-[720px] md:items-center lg:min-h-[780px]"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="relative aspect-[3/4] w-full md:absolute md:inset-0 md:aspect-auto">
          <FotoHeroe alt={t(`${V}.heroeAlt`)} />
          {/* teléfono: la foto se funde en el navy del texto */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[38%] md:hidden"
            style={{
              background: `linear-gradient(180deg, rgba(6,12,32,0) 0%, ${NOCHE} 100%)`,
            }}
          />
          {/* escritorio: el degradado medido en la simulación */}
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
                <Link
                  href="#contacto"
                  className={`${boton} bg-white text-[#060C20] hover:bg-white/90 ${CURVA}`}
                >
                  {t(`${C}.cta`)}
                </Link>
                <Link
                  href="#planes"
                  className={`${boton} border border-white/35 text-white hover:bg-white/10 ${CURVA}`}
                >
                  {t(`${V}.verPlanes`)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Redes cada mes: el vídeo del celular y seis piezas reales */}
      <section data-nav-theme="light" className="bg-white">
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
              <div>
                <h2 className={`${h2Cls} max-w-[16ch]`} style={titular}>
                  {t(`${V}.redes.titulo`)}
                </h2>
                <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-[#060C20]/75 md:text-[18px]">
                  {t(`${V}.redes.texto`)}
                </p>
              </div>
              <div className="mx-auto w-full max-w-[600px] lg:mr-0">
                <VideoCelular alt={t(`${V}.redes.videoAlt`)} />
              </div>
            </div>

            {/* las piezas: en fila en escritorio, en una tira arrastrable en el teléfono */}
            <Carousel
              opts={{
                align: "start",
                containScroll: "trimSnaps",
                dragFree: true,
                breakpoints: { "(min-width: 768px)": { active: false } },
              }}
              aria-label={t(`${V}.redes.nota`)}
              className="mt-12 md:mt-16"
            >
              <div className="max-md:mr-[calc((100%_-_100vw)/2)]">
                <CarouselContent className="-ml-3 md:ml-0 md:grid md:grid-cols-3 md:gap-3 lg:grid-cols-6">
                  {PIEZAS_REDES.map((p) => (
                    <CarouselItem
                      key={p.src}
                      className="basis-[62%] cursor-grab touch-pan-y pl-3 select-none active:cursor-grabbing md:cursor-auto md:pl-0 md:select-auto"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-[#F3F7FB]">
                        <Image
                          src={p.src}
                          alt={altEn(p.alt, locale)}
                          fill
                          sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 62vw"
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
            <p className="mt-5 text-[14px] text-[#060C20]/70">
              {t(`${V}.redes.nota`)}
            </p>
          </div>
        </div>
      </section>

      {/* 3 · Los dos planes del flyer, tal cual */}
      <section
        id="planes"
        data-nav-theme="light"
        className="scroll-mt-16 bg-[#F3F7FB]"
      >
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <h2 className={h2Cls} style={titular}>
              {t(`${V}.planes.titulo`)}
            </h2>
            <p className="mt-4 text-[17px] text-[#060C20]/75 md:text-[18px]">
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
                        : "bg-white text-[#060C20] ring-1 ring-[#060C20]/[0.07]"
                    }`}
                  >
                    <h3
                      className="text-[22px] leading-[1.2] md:text-[24px]"
                      style={titular}
                    >
                      {t(`${kp}.nombre`)}
                    </h3>
                    <p className="mt-5 flex items-baseline gap-2">
                      <span
                        className="text-[44px] leading-none tracking-[-0.03em] tabular-nums md:text-[52px]"
                        style={titular}
                      >
                        {t(`${kp}.precio`)}
                      </span>
                      <span
                        className={`text-[16px] ${oscuro ? "text-white/75" : "text-[#060C20]/70"}`}
                      >
                        {t(`${V}.planes.alMes`)}
                      </span>
                    </p>
                    <ul
                      className={`mt-7 flex flex-col gap-3 border-t pt-7 text-[16px] leading-[1.45] ${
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
                          : "bg-[#F3F7FB] text-[#060C20]/75"
                      }`}
                    >
                      {t(`${kp}.nota`)}
                    </p>
                    <Link
                      href="#contacto"
                      className={`${boton} mt-6 w-full ${CURVA} ${
                        oscuro
                          ? "bg-white text-[#060C20] hover:bg-white/90"
                          : "bg-[#060C20] text-white hover:bg-[#0B1838]"
                      }`}
                    >
                      {t(`${V}.planes.cta`)}
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Branding por proyecto: Alyer en grande, cinco marcas más y el Paquete Lanzamiento */}
      <section
        id="proyecto"
        data-nav-theme="light"
        className="scroll-mt-16 bg-white"
      >
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <h2 className={h2Cls} style={titular}>
              {t(`${V}.branding.titulo`)}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.6] text-[#060C20]/75 md:text-[18px]">
              {t(`${V}.branding.texto`)}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-5 md:mt-14 md:gap-4 lg:grid-cols-3 lg:gap-5">
              <Link
                href={`/casos-de-exito/${ALYER.slug}`}
                className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#0A1128] p-6 text-white md:min-h-[520px] md:p-9 col-span-2 lg:row-span-2"
              >
                <Image
                  src={ALYER.src}
                  alt={altEn(ALYER.alt, locale)}
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.02] ${CURVA}`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(6,12,32,0) 30%, rgba(6,12,32,.6) 58%, rgba(6,12,32,.94) 100%)",
                  }}
                />
                <span className="relative">
                  <span className="block text-[14px] text-white/80">Alyer</span>
                  <span
                    className="mt-2 block max-w-[24ch] text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[34px]"
                    style={titular}
                  >
                    {t(`${K}.detalle.titulo`)}
                  </span>
                  <span className="mt-3 block max-w-[52ch] text-[15.5px] leading-[1.55] text-white/85">
                    {t(`${V}.branding.alyer`)}
                  </span>
                  <span className="mt-5 inline-block text-[15px] font-medium underline decoration-white/40 underline-offset-4 group-hover:decoration-white">
                    {t(`${C}.verCaso`)}
                  </span>
                </span>
              </Link>

              {MARCAS.map((m, i) => (
                <Link
                  key={m.slug}
                  href={`/casos-de-exito/${m.slug}`}
                  className={`group flex flex-col ${i === MARCAS.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
                >
                  <span
                    className="relative block aspect-[16/10] overflow-hidden rounded-[16px] bg-[#F3F7FB]"
                    style={m.fondo ? { backgroundColor: m.fondo } : undefined}
                  >
                    <Image
                      src={m.src}
                      alt={altEn(m.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className={`transition-transform duration-700 group-hover:scale-[1.03] ${CURVA} ${
                        m.fondo ? "object-contain p-[14%]" : "object-cover"
                      }`}
                      style={{ objectPosition: m.encuadre }}
                    />
                  </span>
                  <span className="mt-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <span className="text-[16px] font-medium text-[#060C20]">
                      {m.cliente}
                    </span>
                    <span className="text-[14px] text-[#060C20]/70">
                      {t(`${V}.branding.rubros.${m.slug}`)}
                    </span>
                  </span>
                </Link>
              ))}
            </div>

            {/* el paquete para quien empieza de cero */}
            <div className="mt-10 flex flex-col gap-5 rounded-[20px] bg-[#F3F7FB] p-6 md:mt-14 md:flex-row md:items-center md:justify-between md:p-9">
              <p className="max-w-[56ch] text-[17px] leading-[1.55] text-[#060C20]">
                {t(`${V}.branding.lanzamiento`)}
              </p>
              <Link
                href="#contacto"
                className={`${boton} shrink-0 bg-[#060C20] text-white hover:bg-[#0B1838] ${CURVA}`}
              >
                {t(`${V}.branding.ctaLanzamiento`)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5 · Preguntas frecuentes y contacto */}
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
