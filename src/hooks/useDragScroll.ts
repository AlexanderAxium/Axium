"use client";

import { type RefObject, useEffect } from "react";

/**
 * Lets a mouse drag a native horizontal scroller, with a short coast after release. Touch and trackpad
 * already scroll it natively, so only the mouse is handled. Snap is paused while dragging (it fights the
 * pointer) and restored when the coast ends; a drag never fires the link underneath.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false;
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0; // px per ms
    let raf = 0;
    let blockClick = false;
    const snap = getComputedStyle(el).scrollSnapType;

    const coast = () => {
      let prev = performance.now();
      const step = (now: number) => {
        const dt = now - prev;
        prev = now;
        el.scrollLeft -= vel * dt;
        vel *= Math.exp(-dt / 220);
        if (Math.abs(vel) > 0.02) raf = requestAnimationFrame(step);
        else el.style.scrollSnapType = snap;
      };
      raf = requestAnimationFrame(step);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      cancelAnimationFrame(raf);
      down = true;
      dragging = false;
      startX = lastX = e.clientX;
      startLeft = el.scrollLeft;
      lastT = performance.now();
      vel = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      if (!dragging && Math.abs(e.clientX - startX) > 6) {
        dragging = true;
        el.style.scrollSnapType = "none";
        el.setPointerCapture(e.pointerId);
      }
      if (!dragging) return;
      const now = performance.now();
      vel = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (!dragging) return;
      dragging = false;
      blockClick = true;
      if (el.hasPointerCapture(e.pointerId))
        el.releasePointerCapture(e.pointerId);
      vel = Math.max(-3, Math.min(3, vel));
      coast();
    };
    const onClick = (e: MouseEvent) => {
      if (!blockClick) return;
      e.preventDefault();
      e.stopPropagation();
      blockClick = false;
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, [ref]);
}
