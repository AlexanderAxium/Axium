"use client";

import { type RefObject, useEffect } from "react";

/**
 * Marks an element with `data-offscreen` while it is out of view, so its infinite CSS animations can be
 * paused with `[data-offscreen] …{animation-play-state:paused}`. Chrome keeps ticking an infinite CSS
 * animation that is thousands of pixels away: on the prototype home the CTA shine and the About orbit
 * cost ~18 % of an idle phone's main thread from any scroll position (measured 2026-12-12).
 */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => el.toggleAttribute("data-offscreen", !e?.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
