"use client";

import Link from "next/link";
import { useRef } from "react";
import { SERVICIOS } from "~/components/axium/servicios-seis";
import { SERVICE_PHOTOS } from "~/data/service-photos";
import { useDragScroll } from "~/hooks/useDragScroll";
import { usePrefetchOnIntent } from "~/hooks/usePrefetchOnIntent";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Services as a row of tall photo cards, after designindc.com ("Beyond Websites"), 2026-12-12. The photos
 * are the 2026-12-24 series (~/data/service-photos): one subject, one colour, real work on the screens.
 *
 * Behaviour: it does not move on its own (Alexander, 2026-12-12: "only with scroll or dragging"). It is a
 * native horizontal scroller, so trackpad, touch and keyboard work as usual, and a mouse can drag it
 * (useDragScroll). Card size comes from CSS, so nothing moves when the script starts.
 */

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
    const photo = SERVICE_PHOTOS[s.id];
    const onDark = photo.title === "white";
    return (
      <Link
        key={s.id}
        href={s.href}
        {...intent(s.href)}
        draggable={false}
        className="svc-card group relative block shrink-0 overflow-hidden rounded-tile bg-surface-deep outline-none ring-signal focus-visible:ring-2"
      >
        <img
          src={photo.src}
          alt=""
          width={900}
          height={1200}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045]"
        />
        {onDark && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-ink/30 via-ink/10 to-transparent"
          />
        )}
        <span
          aria-hidden
          className="svc-desc pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 via-black/35 to-transparent"
        />
        <h3
          className={`absolute inset-x-0 top-0 mx-auto max-w-[18ch] px-5 sm:max-w-[15ch] pt-6 text-center text-card-title sm:pt-7 ${onDark ? "on-photo text-white" : "text-ink"}`}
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
