"use client";

import { type RefObject, useEffect } from "react";

/**
 * A ticker that drifts on its own (the portfolio carousel of the prototype home).
 *
 * The track holds the set of cards twice (the second set is the clone). The drift is a Web Animation on
 * the compositor, so a drifting carousel costs the main thread nothing: moving it from requestAnimationFrame
 * cost ~23 % of an idle phone's main thread (measured 2026-12-12). JavaScript runs only while something
 * changes: easing to a stop on hover or focus and back, a drag, and the coast after it. A drag never fires
 * the link underneath. Paused offscreen; nothing at all with reduced motion (the CSS turns the viewport
 * into a plain scroller).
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

    let setW = 0;
    let anim: Animation | null = null;
    let rate = 1; // playback rate the drift eases toward and holds
    let target = 1;
    let visible = true;
    let raf = 0;
    let down = false;
    let dragging = false;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0; // px/s while coasting after a drag
    let blockClick = false;

    const duration = () => (setW / pxPerSecond) * 1000;
    const offsetNow = () => {
      if (!anim || setW <= 0) return 0;
      const t = Number(anim.currentTime ?? 0);
      return ((((t / duration()) * setW) % setW) + setW) % setW;
    };
    const setOffset = (px: number) => {
      if (!anim || setW <= 0) return;
      const o = ((px % setW) + setW) % setW;
      anim.currentTime = (o / setW) * duration();
    };

    const build = () => {
      const keep = offsetNow();
      setW = measure();
      anim?.cancel();
      anim = null;
      if (setW <= 0) return;
      anim = tr.animate(
        [
          { transform: "translate3d(0,0,0)" },
          { transform: `translate3d(${-setW}px,0,0)` },
        ],
        { duration: duration(), iterations: Number.POSITIVE_INFINITY }
      );
      setOffset(keep);
      anim.playbackRate = rate;
      if (!visible || dragging) anim.pause();
    };

    // JS frames only while easing the speed or coasting after a drag
    const step = (() => {
      let last = 0;
      const frame = (now: number) => {
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
        last = now;
        let busy = false;
        if (vel !== 0 && anim) {
          setOffset(offsetNow() + vel * dt);
          vel *= Math.exp(-dt * 3.2);
          if (Math.abs(vel) < 4) vel = 0;
          busy = true;
        }
        if (Math.abs(target - rate) > 0.01) {
          rate += (target - rate) * Math.min(1, dt * 4);
          busy = true;
        } else rate = target;
        if (anim && !dragging) {
          if (target === 0 && rate < 0.01) anim.pause();
          else {
            anim.updatePlaybackRate(Math.max(rate, 0.01));
            if (vel === 0 && visible && anim.playState !== "running")
              anim.play();
          }
        }
        if (busy) raf = requestAnimationFrame(frame);
        else {
          raf = 0;
          last = 0;
        }
      };
      return () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };
    })();

    build();
    const ro = new ResizeObserver(() => build());
    ro.observe(tr);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (!anim) return;
      if (visible && !dragging && vel === 0) anim.play();
      else if (!visible) anim.pause();
    });
    io.observe(vp);

    const onEnter = () => {
      target = 0;
      step();
    };
    // only keyboard focus holds the carousel: a mouse press also focuses the link under it
    const keyboardFocusInside = () => {
      const el = document.activeElement;
      return !!el && vp.contains(el) && el.matches(":focus-visible");
    };
    const onLeave = () => {
      if (!keyboardFocusInside()) {
        target = 1;
        step();
      }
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
        anim?.pause();
        vp.setPointerCapture(e.pointerId);
      }
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      setOffset(offsetNow() - dx);
      vel = (-dx / Math.max(1, now - lastT)) * 1000;
      lastX = e.clientX;
      lastT = now;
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
      step();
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
      if (!(e.target as HTMLElement).matches(":focus-visible")) return;
      target = 0;
      rate = 0;
      vel = 0;
      anim?.pause();
      const card = (e.target as HTMLElement).closest<HTMLElement>(cardSelector);
      if (!card) return;
      const offset = offsetNow();
      const left = card.offsetLeft - offset;
      const pad = 24;
      if (left < pad) setOffset(offset + left - pad);
      else if (left + card.offsetWidth > vp.clientWidth - pad)
        setOffset(offset + left + card.offsetWidth - (vp.clientWidth - pad));
    };
    const onBlur = (e: FocusEvent) => {
      if (!vp.contains(e.relatedTarget as Node | null)) {
        target = 1;
        step();
      }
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
      anim?.cancel();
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
