"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink, buttonClass } from "~/components/axium/button";
import type { CasoCarrusel } from "~/components/axium/portafolio-carrusel-datos";
import { useDriftCarousel } from "~/hooks/useDriftCarousel";
import { usePrefetchOnIntent } from "~/hooks/usePrefetchOnIntent";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Portfolio as a drifting carousel of large square cards, after orizon.co ("Recent work"), 2026-12-12.
 * Each card: the case cover full bleed, the client name on top and, at the bottom, the one-line headline
 * over a progressive frosted blur that fades into dark ("glass degradado").
 *
 * The blur is a small transparent image per cover, drawn once by scripts/bake-carousel-glass.mjs. It used to
 * be two live copies of the cover with filter: blur() and a gradient mask: Safari froze up to 246 ms when the
 * carousel came into view (measured 2026-12-23), Chrome hid it. No filter, mask or backdrop-filter anywhere on
 * the track: it moves every frame, and each of them is paid again on sixteen cards.
 */

const SPEED = 30; // px per second
const SIZES = "(min-width: 640px) 42vw, 84vw";
const CLOSING_IMAGE = "/images/proyects/jcpingenieros/jcp-portada-monitor.jpg";
const CSS = `
.pf-track{--pf-w:84vw;--pf-gap:12px}
@media (min-width:640px){.pf-track{--pf-w:clamp(320px,41vw,600px);--pf-gap:24px}}
.pf-card{width:var(--pf-w);aspect-ratio:1/1}
/* phone: the cover on top (4:3, as it was made) and the text on its own panel below it, never over the cover */
@media (max-width:639.98px){.pf-card{aspect-ratio:auto;height:calc(var(--pf-w)*.75 + 172px)}.pf-cover{bottom:172px}}
@media (prefers-reduced-motion:reduce){
  .pf-viewport{overflow-x:auto;scroll-snap-type:x mandatory}
  .pf-card{scroll-snap-align:start}
  .pf-clone{display:none}
}
`;

export function PortafolioCarrusel({
  casos: datos,
  total,
  tone = "light",
}: {
  /** from casosCarrusel(), computed on the server */
  casos: CasoCarrusel[];
  /** how many projects /portafolio holds (real count, never rounded up) */
  total: number;
  tone?: "black" | "light";
}) {
  const { t, locale } = useTranslation("landing");
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const light = tone === "light";

  useDriftCarousel({
    viewport,
    track,
    count: datos.length + 1, // + the closing card
    cardSelector: ".pf-card",
    speed: SPEED,
  });

  const idioma =
    (["es", "en", "pt"] as const).find((l) => l === locale) ?? "es";
  const casos = datos.map((c) => ({ ...c, ...c.textos[idioma] }));

  const intent = usePrefetchOnIntent();
  const card = (c: (typeof casos)[number], clone: boolean) => (
    <Link
      key={`${c.slug}${clone ? "-c" : ""}`}
      href={`/casos-de-exito/${c.slug}`}
      {...intent(`/casos-de-exito/${c.slug}`)}
      draggable={false}
      tabIndex={clone ? -1 : undefined}
      aria-hidden={clone || undefined}
      aria-label={clone ? undefined : `${c.nombre}: ${c.titular}`}
      className={`pf-card group relative block shrink-0 overflow-hidden rounded-card bg-surface-deep outline-none ring-signal focus-visible:ring-2 ${clone ? "pf-clone" : ""}`}
    >
      {/* the cover and its frosted strip scale together, so the blur stays aligned */}
      <div className="pf-cover absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] sm:group-hover:scale-[1.04]">
        <Image
          src={c.imagen}
          alt=""
          style={{ objectPosition: c.position }}
          fill
          sizes={SIZES}
          quality={80}
          draggable={false}
          className="select-none object-cover"
        />
        <img
          src={c.vidrio}
          alt=""
          aria-hidden
          width={480}
          height={163}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-x-0 bottom-0 h-[34%] w-full select-none max-sm:hidden"
        />
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-black/55 via-black/20 to-transparent max-sm:hidden"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/75 via-black/35 to-transparent max-sm:hidden"
      />

      <span className="on-photo absolute top-0 left-0 p-8 text-case-name text-white max-sm:hidden">
        {c.nombre}
      </span>

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 max-sm:h-[172px] sm:gap-5 sm:p-8">
        <span className="flex min-w-0 flex-col gap-2 max-sm:self-start">
          <span className="text-eyebrow text-white/75">{c.sector}</span>
          <span className="text-case-name text-white sm:hidden">
            {c.nombre}
          </span>
          <span className="max-w-[34ch] text-card-copy text-white">
            {c.titular}
          </span>
        </span>
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-black/30 text-white ring-1 ring-white/25 ring-inset transition-colors duration-300 group-hover:bg-white group-hover:text-ink"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </span>
    </Link>
  );

  // closing card, after orizon.co: the work count bottom-left, an outline pill bottom-right
  const closing = (clone: boolean) => (
    <Link
      key={clone ? "pf-more-c" : "pf-more"}
      href="/portafolio"
      {...intent("/portafolio")}
      draggable={false}
      tabIndex={clone ? -1 : undefined}
      aria-hidden={clone || undefined}
      className={`pf-card group relative block shrink-0 overflow-hidden rounded-card bg-surface-deep outline-none ring-signal focus-visible:ring-2 ${clone ? "pf-clone" : ""}`}
    >
      <div className="absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
        <Image
          src={CLOSING_IMAGE}
          alt=""
          fill
          sizes={SIZES}
          quality={80}
          draggable={false}
          className="select-none object-cover"
        />
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/80 via-black/40 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
        <span className="flex flex-col text-white">
          <span className="text-metric">{total}</span>
          <span className="mt-1 text-lead text-white/75">
            {t("highlights.cierreProyectos")}
          </span>
        </span>
        <span className={buttonClass({ variant: "outline", tone: "dark" })}>
          {t("highlights.cierreBoton")}
        </span>
      </span>
    </Link>
  );

  return (
    <section
      id="casos"
      data-nav-theme={light ? "light" : "dark"}
      className={light ? "bg-white text-ink" : "bg-canvas-deep text-white"}
    >
      <style>{CSS}</style>
      <div className="container-section">
        <div className="content-section pt-20 md:pt-28">
          <div className="aparecer flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 className="titulo-seccion">{t("highlights.title")}</h2>
            <p
              className={`max-w-[40ch] text-lead lg:pb-2 lg:text-right ${light ? "text-ink/65" : "text-white/60"}`}
            >
              {t("highlights.introCarrusel")}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={viewport}
        className="pf-viewport mt-12 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:mt-16"
      >
        <div
          ref={track}
          className="pf-track flex w-max gap-[var(--pf-gap)] px-[var(--pf-gap)] will-change-transform"
        >
          {casos.map((c) => card(c, false))}
          {closing(false)}
          {casos.map((c) => card(c, true))}
          {closing(true)}
        </div>
      </div>

      <div className="container-section">
        <div className="content-section pt-8 pb-20 lg:pb-32">
          <ButtonLink
            href="/portafolio"
            {...intent("/portafolio")}
            tone={light ? "light" : "dark"}
          >
            {t("portfolio.verTodos")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
