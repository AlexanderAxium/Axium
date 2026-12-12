"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

/**
 * Prefetch a route when the visitor shows intent (pointer over it, or keyboard focus), for links rendered
 * with `prefetch={false}`. By default Next prefetches every link that enters the viewport: on the
 * prototype home the hero, services and portfolio cards made a phone download the case and service
 * pages (~300 KB of JavaScript with the full text of every case) during load, before any click.
 */
export function usePrefetchOnIntent() {
  const router = useRouter();
  return useCallback(
    (href: string) => ({
      prefetch: false as const,
      onPointerEnter: () => router.prefetch(href),
      onFocus: () => router.prefetch(href),
    }),
    [router]
  );
}
