"use client";

import { type RefObject, useEffect } from "react";

/**
 * A ticker that drifts on its own, used by the services and portfolio carousels of the prototype home.
 *
 * The track holds the set of cards twice (the second set is the clone). It eases to a stop on hover or
 * focus, can be dragged with inertia, and a drag never fires the link underneath. It pauses offscreen
 * and does nothing with reduced motion (the CSS turns the viewport into a plain scroller).
 */
export function useDriftCarousel({
  viewport,
  track,
  count,
  cardSelector,
  speed: pxPerSecond = 34,
}: {
  viewport: RefObject<HTMLElement | null>;
  track: RefObject<HTMLElement | null>;
  /** number of cards in one set (the clone set follows it) */
  count: number;
  /** selector of a card, to bring a focused card into view */
  cardSelector: string;
  speed?: number;
}) {
  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // one loop = distance from the first card to its first clone
    const measure = () => {
      const a = tr.children[0] as HTMLElement | undefined;
      const b = tr.children[count] as HTMLElement | undefined;
      return a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    let setW = measure();
    let offset = 0;
    let speed = 1; // eased multiplier of pxPerSecond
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
        offset += (pxPerSecond * speed + vel) * dt;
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
      const card = (e.target as HTMLElement).closest<HTMLElement>(cardSelector);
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
  }, [viewport, track, count, cardSelector, pxPerSecond]);
}
