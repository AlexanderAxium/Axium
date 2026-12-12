"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { titularDe } from "~/data/portafolio-titulares";
import { useDriftCarousel } from "~/hooks/useDriftCarousel";
import { useTranslation } from "~/hooks/useTranslation";
import { getCaseContent } from "~/lib/case-translations";

/**
 * Portfolio as a drifting carousel of large square cards, after orizon.co ("Recent work"), 2026-12-12.
 * Each card: the case cover full bleed, the client name on top and, at the bottom, the one-line headline
 * over a progressive frosted blur that fades into dark ("glass degradado").
 *
 * The blur is baked into two blurred copies of the cover masked with gradients, not backdrop-filter:
 * the track moves every frame, and sixteen cards with stacked backdrop filters would recompute the
 * blur on every frame. The copies move with their card and cost nothing extra once rasterized.
 */

// the first cases of the portfolio order (CASE_ORDER in src/lib/case-translations.ts)
const CASOS = [
  "rematch",
  "lumiolearn",
  "bookit",
  "vendiq",
  "aurore",
  "alyer",
  "anjsports",
  "maintech",
] as const;

const SPEED = 30; // px per second
const SIZES = "(min-width: 640px) 42vw, 84vw";
const CSS = `
.pf-track{--pf-w:84vw;--pf-gap:12px}
@media (min-width:640px){.pf-track{--pf-w:clamp(320px,41vw,600px);--pf-gap:24px}}
.pf-card{width:var(--pf-w);aspect-ratio:1/1}
.pf-blur-1{filter:blur(8px);-webkit-mask-image:linear-gradient(to bottom,transparent 52%,#000 72%);mask-image:linear-gradient(to bottom,transparent 52%,#000 72%)}
.pf-blur-2{filter:blur(26px);-webkit-mask-image:linear-gradient(to bottom,transparent 68%,#000 88%);mask-image:linear-gradient(to bottom,transparent 68%,#000 88%)}
@media (prefers-reduced-motion:reduce){
  .pf-viewport{overflow-x:auto;scroll-snap-type:x mandatory}
  .pf-card{scroll-snap-align:start}
  .pf-clone{display:none}
}
`;

export function PortafolioCarrusel({
  tone = "black",
}: {
  tone?: "black" | "light";
}) {
  const { t, locale } = useTranslation("landing");
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const light = tone === "light";

  useDriftCarousel({
    viewport,
    track,
    count: CASOS.length,
    cardSelector: ".pf-card",
    speed: SPEED,
  });

  const casos = CASOS.flatMap((slug) => {
    const c = getCaseContent(slug, locale);
    return c
      ? [
          {
            slug,
            nombre: c.title,
            imagen: c.image,
            titular: titularDe(slug, locale, c.title),
            sector: c.industry,
          },
        ]
      : [];
  });

  const card = (c: (typeof casos)[number], clone: boolean) => (
    <Link
      key={`${c.slug}${clone ? "-c" : ""}`}
      href={`/casos-de-exito/${c.slug}`}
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
          sizes={SIZES}
          quality={80}
          draggable={false}
          className="pf-blur-1 select-none object-cover"
        />
        <Image
          src={c.imagen}
          alt=""
          aria-hidden
          fill
          sizes={SIZES}
          quality={80}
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-black/80 via-black/45 to-transparent"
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
          {casos.map((c) => card(c, true))}
        </div>
      </div>

      <div className="container-section">
        <div className="content-section pt-8 pb-20 lg:pb-32">
          <Link
            href="/portafolio"
            className={`group inline-flex items-center gap-2 text-[16px] transition-colors ${light ? "text-[#060C20]/70 hover:text-[#060C20]" : "text-white/70 hover:text-white"}`}
          >
            {t("portfolio.verTodos")}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
