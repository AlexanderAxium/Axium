"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { SERVICIOS } from "~/components/axium/servicios-seis";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * Services as a drifting ticker of tall photo cards, after designindc.com ("Beyond Websites"),
 * 2026-12-12. Each card is a real stock photo (Unsplash) with the service title on top; device
 * screens are filled with real captures of Axium projects (see public/images/servicios/FUENTES.md).
 *
 * Behaviour: drifts on its own, eases to a stop on hover or focus, can be dragged (with inertia),
 * and a drag never fires the link underneath. Card size and track height come from CSS, so nothing
 * moves when the script starts. With reduced motion it is a plain horizontal scroller.
 */

const IMG: Record<(typeof SERVICIOS)[number]["id"], string> = {
  web: "/images/servicios/web.webp",
  apps: "/images/servicios/apps.webp",
  software: "/images/servicios/software.webp",
  ia: "/images/servicios/ia.webp",
  cloud: "/images/servicios/cloud.webp",
  marca: "/images/servicios/marca.webp",
};

const SPEED = 34; // px per second
const CSS = `
.svc-track{--svc-w:72vw;--svc-gap:12px}
@media (min-width:640px){.svc-track{--svc-w:clamp(260px,25vw,370px);--svc-gap:18px}}
.svc-card{width:var(--svc-w);aspect-ratio:3/4}
.svc-desc{opacity:0;transform:translateY(8px);transition:opacity .45s ease,transform .45s cubic-bezier(.22,1,.36,1)}
@media (hover:hover){.svc-card:hover .svc-desc,.svc-card:focus-visible .svc-desc{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  .svc-viewport{overflow-x:auto;scroll-snap-type:x mandatory}
  .svc-card{scroll-snap-align:start}
  .svc-clone{display:none}
}
`;

export function ServiciosCarrusel({
  tone = "black",
}: {
  tone?: "black" | "light";
}) {
  const { t } = useTranslation("landing");
  const K = "home.serviciosSeis";
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const light = tone === "light";

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // one loop = distance from the first card to its first clone
    const measure = () => {
      const a = tr.children[0] as HTMLElement | undefined;
      const b = tr.children[SERVICIOS.length] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    let setW = measure();
    let offset = 0;
    let speed = 1; // eased multiplier of SPEED
    let target = 1;
    let vel = 0; // px/s while coasting after a drag
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let down = false;
    let dragging = false;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let blockClick = false;

    const ro = new ResizeObserver(() => {
      setW = measure();
    });
    ro.observe(tr);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    });
    io.observe(vp);

    const wrap = () => {
      if (setW > 0) offset = ((offset % setW) + setW) % setW;
      tr.style.transform = `translate3d(${-offset}px,0,0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible && !dragging) {
        speed += (target - speed) * Math.min(1, dt * 4);
        vel *= Math.exp(-dt * 3.2);
        if (Math.abs(vel) < 4) vel = 0;
        offset += (SPEED * speed + vel) * dt;
        wrap();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onEnter = () => {
      target = 0;
    };
    const onLeave = () => {
      if (!vp.contains(document.activeElement)) target = 1;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      down = true;
      dragging = false;
      startX = lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      if (!dragging && Math.abs(e.clientX - startX) > 6) {
        dragging = true;
        vp.setPointerCapture(e.pointerId);
      }
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      offset -= dx;
      vel = (-dx / Math.max(1, now - lastT)) * 1000;
      lastX = e.clientX;
      lastT = now;
      wrap();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (dragging) {
        blockClick = true;
        vel = Math.max(-2400, Math.min(2400, vel));
        if (vp.hasPointerCapture(e.pointerId))
          vp.releasePointerCapture(e.pointerId);
      }
      dragging = false;
      if (e.pointerType !== "mouse") target = 1;
    };
    const onClick = (e: MouseEvent) => {
      if (blockClick) {
        e.preventDefault();
        e.stopPropagation();
        blockClick = false;
      }
    };
    // keyboard: stop and bring the focused card fully into view
    const onFocus = (e: FocusEvent) => {
      target = 0;
      speed = 0;
      vel = 0;
      const card = (e.target as HTMLElement).closest<HTMLElement>(".svc-card");
      if (!card) return;
      const left = card.offsetLeft - offset;
      const pad = 24;
      if (left < pad) offset += left - pad;
      else if (left + card.offsetWidth > vp.clientWidth - pad)
        offset += left + card.offsetWidth - (vp.clientWidth - pad);
      wrap();
    };
    const onBlur = (e: FocusEvent) => {
      if (!vp.contains(e.relatedTarget as Node | null)) target = 1;
    };

    vp.addEventListener("pointerenter", onEnter);
    vp.addEventListener("pointerleave", onLeave);
    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", onUp);
    vp.addEventListener("pointercancel", onUp);
    vp.addEventListener("click", onClick, true);
    vp.addEventListener("focusin", onFocus);
    vp.addEventListener("focusout", onBlur);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      vp.removeEventListener("pointerenter", onEnter);
      vp.removeEventListener("pointerleave", onLeave);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", onUp);
      vp.removeEventListener("pointercancel", onUp);
      vp.removeEventListener("click", onClick, true);
      vp.removeEventListener("focusin", onFocus);
      vp.removeEventListener("focusout", onBlur);
    };
  }, []);

  const card = (s: (typeof SERVICIOS)[number], clone: boolean) => (
    <Link
      key={`${s.id}${clone ? "-c" : ""}`}
      href={s.href}
      draggable={false}
      tabIndex={clone ? -1 : undefined}
      aria-hidden={clone || undefined}
      className={`svc-card group relative block shrink-0 overflow-hidden rounded-[18px] bg-[#1a2033] outline-none ring-[#7ecfc3] focus-visible:ring-2 ${clone ? "svc-clone" : ""}`}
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
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-black/65 via-black/25 to-transparent"
      />
      <span
        aria-hidden
        className="svc-desc pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/75 via-black/35 to-transparent"
      />
      <h3
        className="absolute inset-x-0 top-0 mx-auto max-w-[15ch] px-5 pt-6 text-center text-[22px] leading-[1.12] tracking-[-0.02em] text-white sm:pt-7 sm:text-[25px]"
        style={{
          fontFamily: "var(--font-family-heading)",
          textShadow: "0 1px 14px rgba(0,0,0,.35)",
        }}
      >
        {t(`${K}.items.${s.id}.titulo`)}
      </h3>
      <span className="svc-desc absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-left text-[14px] leading-[1.5] text-white/90 sm:p-6">
        <span className="line-clamp-3">{t(`${K}.items.${s.id}.texto`)}</span>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#0a1020]"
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

  return (
    <section
      id="servicios"
      data-nav-theme={light ? "light" : "dark"}
      className={
        light ? "bg-[#F2F4F8] text-[#060C20]" : "bg-[#04050a] text-white"
      }
    >
      <style>{CSS}</style>
      <div className="container-section">
        <div className="content-section pt-20 md:pt-28">
          <div className="aparecer flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <h2
              className="titulo-seccion max-w-[17ch]"
              style={{ fontFamily: "var(--font-family-heading)" }}
            >
              {t(`${K}.titulo`)}
            </h2>
            <p
              className={`max-w-[40ch] text-[16px] leading-[1.6] md:text-[17px] lg:pb-2 ${light ? "text-[#060C20]/65" : "text-white/60"}`}
            >
              {t(`${K}.bajada`)}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={viewport}
        className="svc-viewport mt-12 cursor-grab touch-pan-y overflow-hidden pb-20 select-none active:cursor-grabbing md:mt-16 lg:pb-32"
      >
        <div
          ref={track}
          className="svc-track flex w-max gap-[var(--svc-gap)] px-[var(--svc-gap)] will-change-transform"
        >
          {SERVICIOS.map((s) => card(s, false))}
          {SERVICIOS.map((s) => card(s, true))}
        </div>
      </div>
    </section>
  );
}
