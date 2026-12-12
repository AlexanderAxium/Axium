"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { CasoCarrusel } from "~/components/axium/portafolio-carrusel-datos";
import { useDriftCarousel } from "~/hooks/useDriftCarousel";
import { usePrefetchOnIntent } from "~/hooks/usePrefetchOnIntent";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Portfolio as a drifting carousel of large square cards, after orizon.co ("Recent work"), 2026-12-12.
 * Each card: the case cover full bleed, the client name on top and, at the bottom, the one-line headline
 * over a progressive frosted blur that fades into dark ("glass degradado").
 *
 * The blur is two tiny copies of the cover (128 and 48 px wide), stretched over the card and masked with
 * gradients: upscaling already softens them, so they need only a small filter. Not backdrop-filter: the
 * track moves every frame, and a large blur radius on sixteen moving cards costs GPU time on each one.
 */

const SPEED = 30; // px per second
const SIZES = "(min-width: 640px) 42vw, 84vw";
const CLOSING_IMAGE = "/images/proyects/jcpingenieros/jcp-portada-monitor.jpg";
const CSS = `
.pf-track{--pf-w:84vw;--pf-gap:12px}
@media (min-width:640px){.pf-track{--pf-w:clamp(320px,41vw,600px);--pf-gap:24px}}
.pf-card{width:var(--pf-w);aspect-ratio:1/1}
.pf-blur-1{filter:blur(3px);-webkit-mask-image:linear-gradient(to bottom,transparent 68%,#000 84%);mask-image:linear-gradient(to bottom,transparent 68%,#000 84%)}
.pf-blur-2{filter:blur(5px);-webkit-mask-image:linear-gradient(to bottom,transparent 80%,#000 95%);mask-image:linear-gradient(to bottom,transparent 80%,#000 95%)}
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
      className={`pf-card group relative block shrink-0 overflow-hidden rounded-[20px] bg-[#0b0f1a] outline-none ring-[#7ecfc3] focus-visible:ring-2 ${clone ? "pf-clone" : ""}`}
    >
      {/* the cover and its two blurred copies scale together, so the blur stays aligned */}
      <div className="absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]">
        <Image
          src={c.imagen}
          alt=""
          fill
          sizes={SIZES}
          quality={80}
          draggable={false}
          className="select-none object-cover"
        />
        <Image
          src={c.imagen}
          alt=""
          aria-hidden
          fill
          sizes="64px"
          quality={60}
          draggable={false}
          className="pf-blur-1 select-none object-cover"
        />
        <Image
          src={c.imagen}
          alt=""
          aria-hidden
          fill
          sizes="24px"
          quality={60}
          draggable={false}
          className="pf-blur-2 select-none object-cover"
        />
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-black/55 via-black/20 to-transparent"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black/75 via-black/35 to-transparent"
      />

      <span
        className="absolute top-0 left-0 p-6 text-[26px] leading-none tracking-[-0.03em] text-white sm:p-8 sm:text-[34px]"
        style={{
          fontFamily: "var(--font-family-heading)",
          textShadow: "0 1px 16px rgba(0,0,0,.35)",
        }}
      >
        {c.nombre}
      </span>

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8">
        <span className="flex flex-col gap-2">
          <span className="text-[12px] tracking-[0.08em] text-white/60 uppercase">
            {c.sector}
          </span>
          <span className="max-w-[34ch] text-[16px] leading-[1.45] text-white sm:text-[18px]">
            {c.titular}
          </span>
        </span>
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-[#0a1020]"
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
      className={`pf-card group relative block shrink-0 overflow-hidden rounded-[20px] bg-[#1b1d22] outline-none ring-[#7ecfc3] focus-visible:ring-2 ${clone ? "pf-clone" : ""}`}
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
          <span
            className="text-[56px] leading-[0.9] tracking-[-0.04em] sm:text-[80px]"
            style={{ fontFamily: "var(--font-family-heading)" }}
          >
            {total}
          </span>
          <span className="mt-1 text-[15px] text-white/75 sm:text-[17px]">
            {t("highlights.cierreProyectos")}
          </span>
        </span>
        <span className="inline-flex min-h-11 items-center rounded-full border border-white/70 px-5 text-[12px] tracking-[0.12em] text-white uppercase transition-colors duration-300 group-hover:bg-white group-hover:text-[#060C20] sm:px-6 sm:text-[13px]">
          {t("highlights.cierreBoton")}
        </span>
      </span>
    </Link>
  );

  return (
    <section
      id="casos"
      data-nav-theme={light ? "light" : "dark"}
      className={light ? "bg-white text-[#060C20]" : "bg-[#04050a] text-white"}
    >
      <style>{CSS}</style>
      <div className="container-section">
        <div className="content-section pt-20 md:pt-28">
          <div className="aparecer flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2
              className="titulo-seccion"
              style={{ fontFamily: "var(--font-family-heading)" }}
            >
              {t("highlights.title")}
            </h2>
            <p
              className={`max-w-[40ch] text-[16px] leading-[1.6] md:text-[17px] lg:pb-2 lg:text-right ${light ? "text-[#060C20]/65" : "text-white/60"}`}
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
          <Link
            href="/portafolio"
            {...intent("/portafolio")}
            className={`group inline-flex min-h-14 items-center gap-4 rounded-full py-2 pr-2 pl-7 text-[16px] font-medium transition-[transform,box-shadow,background-color] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 sm:text-[17px] ${light ? "bg-[#060C20] text-white shadow-[0_10px_30px_-12px_rgba(6,12,32,.55)] hover:shadow-[0_18px_40px_-14px_rgba(6,12,32,.6)]" : "bg-white text-[#060C20] hover:bg-white/90"}`}
          >
            {t("portfolio.verTodos")}
            <span
              aria-hidden
              className={`grid size-10 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${light ? "bg-[#7ecfc3] text-[#060C20]" : "bg-[#060C20] text-white"}`}
            >
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
