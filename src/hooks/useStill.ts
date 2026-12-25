"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/**
 * Whether the visitor asked for less motion, safe to use for what is RENDERED (classes, styles, elements).
 *
 * `useReducedMotion` of motion already answers `true` in the first render of the browser, while the server rendered
 * the moving version: React does not repair a class that differs, so the pinned scenes stayed pinned, and a different
 * element raised the hydration error 418 (seen on 2026-12-25 in five cases). Here the first render is always the one
 * of the server, and the real answer comes right after. `useReducedMotion` is still fine inside a `transition`.
 */
export const useStill = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
