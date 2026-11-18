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
import { HEROE, MARCAS, OTRAS_MARCAS, VIDEO_MARCA } from "~/data/pagina-marca";
import { useTranslation } from "~/hooks/useTranslation";
import { altEn } from "~/lib/alt";

/**
 * Marca y crecimiento, cuarta ronda (2026-11-18). La marca es la protagonista y las redes, el apoyo; sin
 * planes cerrados (cada empresa empieza por lo que le conviene) y con el relato y los espaciados de
 * superside.com/social-media-creative, medidos a 1440 y 390:
 *   1. héroe: qué hacemos, con la marca primero
 *   2. el problema y la prueba: la marca se ve en todas partes; cuatro marcas, una fila grande por marca
 *   3. qué más hacemos: redes, video y Meta Ads, en una franja compacta
 *   4. por dónde empezar según tu caso: tres situaciones, cada una con su botón
 * y las preguntas y el formulario. Cada botón le dice al formulario qué eligió la persona
 * (evento `axium:interes`, que CaseContactCTA pone en el mensaje).
 *
 * Espaciados (Superside → aquí): aire vertical de sección 88–128 px en escritorio y 44–64 en el teléfono
 * (→ 128 y 56); titular a texto 32 y 16 (→ 32 y 16); encabezado a contenido 80 y 40-48 (→ 80 y 40);
 * separación del bento 16 (→ 16); texto hasta 600 px (→ 600).
 */

const NOCHE = "#060C20";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
const CURVA = "ease-[cubic-bezier(.22,1,.36,1)]";
const BOTON = `inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors duration-300 ${CURVA}`;
/** el aire vertical de cada sección y el del encabezado al contenido, medidos en Superside */
const AIRE = "py-14 md:py-24 lg:py-32";
const A_CONTENIDO = "mt-10 lg:mt-20";
const A_BOTON = "mt-10 lg:mt-16";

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
  tono: "oscuro" | "claro";
  className?: string;
}) {
  return (
    <Link
      href="#contacto"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("axium:interes", { detail: interes })
        )
      }
      className={`${BOTON} ${
        tono === "oscuro"
          ? "bg-[#060C20] text-white hover:bg-[#0B1838]"
          : "bg-white text-[#060C20] hover:bg-white/90"
      } max-[400px]:w-full ${className}`}
    >
      {texto}
    </Link>
  );
}

/** El encabezado de cada sección: titular, texto de hasta 600 px y su aire */
function Encabezado({
  titulo,
  texto,
  claro,
}: {
  titulo: string;
  texto?: string;
  claro?: boolean;
}) {
  return (
    <div>
      <h2
        className={`titulo-seccion max-w-[20ch] ${claro ? "text-white" : "text-[#060C20]"}`}
        style={titular}
      >
        {titulo}
      </h2>
      {texto && (
        <p
          className={`mt-4 max-w-[600px] text-[16px] leading-[1.6] lg:mt-8 lg:text-[18px] ${
            claro ? "text-white/80" : "text-[#060C20]/75"
          }`}
        >
          {texto}
        </p>
      )}
    </div>
  );
}

function Seccion({
  id,
  fondo,
  oscuro,
  children,
}: {
  id?: string;
  fondo: string;
  oscuro?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-nav-theme={oscuro ? "dark" : "light"}
      className={`scroll-mt-16 ${oscuro ? "text-white" : ""}`}
      style={{ backgroundColor: fondo }}
    >
      <div className="container-section">
        <div className={`content-section ${AIRE}`}>{children}</div>
      </div>
    </section>
  );
}

/** La foto del héroe en un <picture>: la apaisada desde md y la vertical en el teléfono */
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

/** El vídeo del celular: se pide recién cuando se acerca a la pantalla, sin movimiento reducido */
function VideoCelular({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mover, setMover] = useState(false);
  const [chico, setChico] = useState(false);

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
      className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B1430] md:aspect-[2/1]"
    >
      <Image
        src={VIDEO_MARCA.poster}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="scale-[1.4] object-cover"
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
          className="absolute inset-0 size-full scale-[1.4] object-cover"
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

export function PaginaMarca() {
  const { t, locale } = useTranslation("services");
  const K = "paginas.marca";
  const V = `${K}.v5`;
  const C = "paginasComun";

  const lista = (clave: string, max = 12) => {
    const out: number[] = [];
    for (let i = 0; i < max; i++) {
      if (t(`${clave}.${i}`) === `${clave}.${i}`) break;
      out.push(i);
    }
    return out;
  };
  const existe = (clave: string) => t(clave) !== clave;
  const interes = (k: string) => t(`${V}.interes.${k}`);

  const casos = lista(`${V}.casos.items`).map((i) => ({
    situacion: t(`${V}.casos.items.${i}.situacion`),
    solucion: t(`${V}.casos.items.${i}.solucion`),
  }));
  // cada caso lleva a su botón: marca, redes o Meta Ads
  const botonesCaso = [
    { texto: t(`${V}.cta.marca`), interes: interes("marca") },
    { texto: t(`${V}.apoyo.redes.cta`), interes: interes("redes") },
    { texto: t(`${V}.apoyo.meta.cta`), interes: interes("meta") },
  ];

  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      {/* 1 · Héroe a fondo completo: en escritorio el texto a la izquierda sobre un degradado navy; en el
          teléfono la foto arriba y el texto debajo, sobre navy */}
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
              <p className="mt-4 max-w-[600px] text-[16px] leading-[1.6] text-white/85 lg:mt-8 lg:text-[18px]">
                {t(`${V}.bajada`)}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 max-[400px]:flex-col max-[400px]:items-stretch">
                <Llamado
                  texto={t(`${V}.cta.caso`)}
                  interes={interes("caso")}
                  tono="claro"
                />
                <Link
                  href="#marca"
                  className={`${BOTON} border border-white/35 text-white hover:bg-white/10`}
                >
                  {t(`${V}.cta.trabajo`)}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · El problema y la prueba: la marca se ve en todas partes; cuatro marcas que hicimos, una fila
          grande por marca, alternando imagen y texto (al modo de Superside) */}
      <Seccion id="marca" fondo="#FFFFFF">
        <Encabezado
          titulo={t(`${V}.marca.titulo`)}
          texto={t(`${V}.marca.texto`)}
        />
        <div className={`${A_CONTENIDO} flex flex-col gap-14 lg:gap-24`}>
          {MARCAS.map((m, i) => (
            <article
              key={m.slug}
              className={`grid items-start gap-6 lg:gap-16 ${
                i % 2 === 1
                  ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
                  : "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
              }`}
            >
              <Link
                href={`/casos-de-exito/${m.slug}`}
                className={`group relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[16px] ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
                style={{ backgroundColor: m.fondo }}
                aria-label={`${m.cliente}: ${t(`${V}.marca.verCaso`)}`}
              >
                {m.lamina ? (
                  <Image
                    src={m.lamina}
                    alt={altEn(m.alt, locale)}
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-[1.02] ${CURVA}`}
                  />
                ) : (
                  <span
                    className={`relative block transition-transform duration-700 group-hover:scale-[1.03] ${CURVA}`}
                    style={{ width: m.ancho, aspectRatio: m.proporcion }}
                  >
                    <Image
                      src={m.logo}
                      alt={altEn(m.alt, locale)}
                      fill
                      sizes="(min-width: 1024px) 40vw, 80vw"
                      className="object-contain"
                    />
                  </span>
                )}
              </Link>
              <div className={`lg:pt-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="text-[14px] text-[#060C20]/70">
                  {t(`${V}.marca.rubros.${m.slug}`)}
                </p>
                <h3
                  className="mt-2 text-[30px] leading-[1.1] tracking-[-0.025em] text-[#060C20] lg:text-[40px]"
                  style={titular}
                >
                  {m.cliente}
                </h3>
                <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#060C20]/75 lg:mt-6 lg:text-[18px]">
                  {t(`${V}.marca.items.${m.slug}`)}
                </p>
                <Link
                  href={`/casos-de-exito/${m.slug}`}
                  className="-my-3 mt-3 inline-flex min-h-11 items-center text-[15px] font-medium text-[#060C20] underline decoration-[#060C20]/25 underline-offset-4 hover:decoration-[#060C20] lg:mt-5"
                >
                  {t(`${V}.marca.verCaso`)}
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div
          className={`${A_BOTON} flex flex-col gap-6 border-t border-[#060C20]/10 pt-8 md:flex-row md:items-center md:justify-between`}
        >
          <p className="text-[15px] text-[#060C20]/75">
            {t(`${V}.marca.tambien`)}{" "}
            {OTRAS_MARCAS.map((m) => (
              <Link
                key={m.slug}
                href={`/casos-de-exito/${m.slug}`}
                className="-my-3.5 inline-flex min-h-11 items-center font-medium text-[#060C20] underline decoration-[#060C20]/25 underline-offset-4 hover:decoration-[#060C20]"
              >
                {m.cliente}
              </Link>
            ))}
            .
          </p>
          <Llamado
            texto={t(`${V}.cta.marca`)}
            interes={interes("marca")}
            tono="oscuro"
          />
        </div>
      </Seccion>

      {/* 3 · Qué más hacemos: redes, video y Meta Ads, de apoyo, en una franja compacta */}
      <Seccion id="redes" fondo="#F3F7FB">
        <Encabezado
          titulo={t(`${V}.apoyo.titulo`)}
          texto={t(`${V}.apoyo.texto`)}
        />
        <div className={`${A_CONTENIDO} grid gap-4 md:grid-cols-2`}>
          <article
            className="flex flex-col overflow-hidden rounded-[16px] p-5 text-white lg:p-6"
            style={{ backgroundColor: NOCHE }}
          >
            <h3
              className="text-[22px] leading-[1.15] tracking-[-0.02em] lg:text-[26px]"
              style={titular}
            >
              {t(`${V}.apoyo.reels.titulo`)}
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.55] text-white/85 lg:text-[16px]">
              {t(`${V}.apoyo.reels.texto`)}
            </p>
            <div className="-mx-5 -mb-5 mt-6 flex flex-1 items-end lg:-mx-6 lg:-mb-6">
              <VideoCelular alt={t(`${V}.apoyo.reels.alt`)} />
            </div>
          </article>
          <div className="flex flex-col gap-4">
            <article className="flex-1 rounded-[16px] bg-white p-5 text-[#060C20] ring-1 ring-[#060C20]/[0.06] lg:p-8">
              <h3
                className="text-[22px] leading-[1.15] tracking-[-0.02em] lg:text-[26px]"
                style={titular}
              >
                {t(`${V}.apoyo.redes.titulo`)}
              </h3>
              <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.55] text-[#060C20]/75 lg:text-[16px]">
                {t(`${V}.apoyo.redes.texto`)}
              </p>
            </article>
            <article className="flex-1 rounded-[16px] bg-white p-5 text-[#060C20] ring-1 ring-[#060C20]/[0.06] lg:p-8">
              <h3
                className="text-[22px] leading-[1.15] tracking-[-0.02em] lg:text-[26px]"
                style={titular}
              >
                {t(`${V}.apoyo.meta.titulo`)}
              </h3>
              <p className="mt-3 max-w-[48ch] text-[15.5px] leading-[1.55] text-[#060C20]/75 lg:text-[16px]">
                {t(`${V}.apoyo.meta.texto`)}
              </p>
            </article>
          </div>
        </div>
        <Link
          href="#empezar"
          className={`${BOTON} ${A_BOTON} bg-[#060C20] text-white hover:bg-[#0B1838] max-[400px]:w-full`}
        >
          {t(`${V}.cta.ver`)}
        </Link>
      </Seccion>

      {/* 4 · Por dónde empezar, según tu caso: cada situación con su botón (y así trabajamos: nos cuentas
          dónde está tu negocio y te recomendamos por dónde empezar) */}
      <Seccion id="empezar" fondo="#FFFFFF">
        <Encabezado
          titulo={t(`${V}.casos.titulo`)}
          texto={t(`${V}.casos.texto`)}
        />
        <div className={`${A_CONTENIDO} grid gap-4 md:grid-cols-3`}>
          {casos.map((c, i) => {
            const b = botonesCaso[i];
            return (
              <article
                key={c.situacion}
                className="flex flex-col rounded-[16px] bg-[#F3F7FB] p-5 lg:p-6"
              >
                <h3
                  className="text-[21px] leading-[1.2] tracking-[-0.015em] text-[#060C20] text-balance lg:text-[24px]"
                  style={titular}
                >
                  {c.situacion}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.55] text-[#060C20]/75 lg:mt-4 lg:text-[16px]">
                  {c.solucion}
                </p>
                {b && (
                  <div className="mt-6 lg:mt-auto lg:pt-8">
                    <Llamado
                      texto={b.texto}
                      interes={b.interes}
                      tono="oscuro"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Seccion>

      {/* 5 · Preguntas frecuentes y el formulario */}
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
