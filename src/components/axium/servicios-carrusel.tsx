"use client";

import Link from "next/link";
import { useRef } from "react";
import { SERVICIOS } from "~/components/axium/servicios-seis";
import { useDragScroll } from "~/hooks/useDragScroll";
import { usePrefetchOnIntent } from "~/hooks/usePrefetchOnIntent";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Services as a row of tall photo cards, after designindc.com ("Beyond Websites"), 2026-12-12. Each card
 * is a real stock photo (Unsplash) with the service title on top; device screens are filled with real
 * captures of Axium projects (see public/images/servicios/FUENTES.md).
 *
 * Behaviour: it does not move on its own (Alexander, 2026-12-12: "only with scroll or dragging"). It is a
 * native horizontal scroller, so trackpad, touch and keyboard work as usual, and a mouse can drag it
 * (useDragScroll). Card size comes from CSS, so nothing moves when the script starts.
 */

const IMG: Record<(typeof SERVICIOS)[number]["id"], string> = {
  web: "/images/servicios/web.webp",
  apps: "/images/servicios/apps.webp",
  software: "/images/servicios/software.webp",
  ia: "/images/servicios/ia.webp",
  cloud: "/images/servicios/cloud.webp",
  marca: "/images/servicios/marca.webp",
};

/**
 * Title tone per photo: white over a dark veil by default, white over a navy veil on a blue sky, and ink with
 * no veil on a bright wall.
 */
type PhotoTone = "dark" | "sky" | "bright";
const PHOTO_TONE: Partial<Record<(typeof SERVICIOS)[number]["id"], PhotoTone>> =
  { cloud: "sky", marca: "bright" };
const VEIL: Record<PhotoTone, string | null> = {
  dark: "from-black/65 via-black/25",
  sky: "from-ink/50 via-ink/20",
  bright: null,
};

const CSS = `
.svc-track{--svc-w:72vw;--svc-gap:12px}
@media (min-width:640px){.svc-track{--svc-w:clamp(260px,25vw,370px);--svc-gap:18px}}
.svc-card{width:var(--svc-w);aspect-ratio:3/4}
.svc-desc{opacity:0;transform:translateY(8px);transition:opacity .45s ease,transform .45s cubic-bezier(.22,1,.36,1)}
@media (hover:hover){.svc-card:hover .svc-desc,.svc-card:focus-visible .svc-desc{opacity:1;transform:none}}
/* the first card lines up with the heading: the .container-section padding (16/24/32/64 px) inside a 1536 px max width */
.svc-viewport{--svc-pad:16px;--svc-edge:max(var(--svc-pad),calc((100% - 1536px) / 2));padding-inline:var(--svc-edge);scrollbar-width:none;scroll-snap-type:x proximity;scroll-padding-inline:var(--svc-edge)}
@media (min-width:640px){.svc-viewport{--svc-pad:24px}}
@media (min-width:1024px){.svc-viewport{--svc-pad:32px}}
@media (min-width:1280px){.svc-viewport{--svc-pad:64px}}
.svc-viewport::-webkit-scrollbar{display:none}
.svc-card{scroll-snap-align:start}
`;

export function ServiciosCarrusel({
  tone = "black",
}: {
  tone?: "black" | "light";
}) {
  const { t } = useTranslation("landing");
  const K = "home.serviciosSeis";
  const viewport = useRef<HTMLDivElement>(null);
  const light = tone === "light";

  useDragScroll(viewport);

  const intent = usePrefetchOnIntent();
  const card = (s: (typeof SERVICIOS)[number]) => {
    const photo = PHOTO_TONE[s.id] ?? "dark";
    const veil = VEIL[photo];
    return (
      <Link
        key={s.id}
        href={s.href}
        {...intent(s.href)}
        draggable={false}
        className="svc-card group relative block shrink-0 overflow-hidden rounded-tile bg-surface-deep outline-none ring-signal focus-visible:ring-2"
      >
        <img
          src={IMG[s.id]}
          alt=""
          width={720}
          height={960}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
        />
        {veil && (
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b to-transparent ${veil}`}
          />
        )}
        <span
          aria-hidden
          className="svc-desc pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 via-black/35 to-transparent"
        />
        <h3
          className={`absolute inset-x-0 top-0 mx-auto max-w-[18ch] px-5 sm:max-w-[15ch] pt-6 text-center text-card-title sm:pt-7 ${photo === "bright" ? "text-ink" : "on-photo text-white"}`}
        >
          {t(`${K}.items.${s.id}.titulo`)}
        </h3>
        <span className="svc-desc absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left text-small text-white/90 sm:p-6">
          <span className="line-clamp-3">{t(`${K}.items.${s.id}.texto`)}</span>
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 11 11 3M5 3h6v6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>
      </Link>
    );
  };

  return (
    <section
      id="servicios"
      data-nav-theme={light ? "light" : "dark"}
      className={
        light ? "bg-canvas-soft text-ink" : "bg-canvas-deep text-white"
      }
    >
      <style>{CSS}</style>
      <div className="container-section">
        <div className="content-section pt-20 md:pt-28">
          <div className="aparecer flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2 className="titulo-seccion max-w-[17ch]">{t(`${K}.titulo`)}</h2>
            <p
              className={`max-w-[40ch] text-lead lg:pb-2 ${light ? "text-ink/65" : "text-white/60"}`}
            >
              {t(`${K}.bajada`)}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={viewport}
        className="svc-viewport svc-track mt-12 flex cursor-grab gap-[var(--svc-gap)] overflow-x-auto overscroll-x-contain pb-20 select-none active:cursor-grabbing md:mt-16 lg:pb-32"
      >
        {SERVICIOS.map((s) => card(s))}
      </div>
    </section>
  );
}
