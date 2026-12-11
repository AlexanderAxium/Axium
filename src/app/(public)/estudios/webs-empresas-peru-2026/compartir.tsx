"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Share one figure (or copy the citation). On phones it opens the system share sheet; elsewhere it
 * copies the text and the link to that figure, and says so for a couple of seconds.
 */
export function Compartir({
  texto,
  ancla,
  etiqueta = "Compartir esta cifra",
  hecho = "Copiado con su enlace",
  soloCopiar = false,
  tono = "claro",
}: {
  texto: string;
  /** the id of the figure on the page; the link points there */
  ancla?: string;
  etiqueta?: string;
  hecho?: string;
  /** never open the share sheet (the citation is meant to be pasted) */
  soloCopiar?: boolean;
  tono?: "claro" | "oscuro" | "azul";
}) {
  const [copiado, setCopiado] = useState(false);
  const reloj = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(reloj.current), []);

  async function alPulsar() {
    const url = `${window.location.origin}${window.location.pathname}${ancla ? `#${ancla}` : ""}`;
    if (!soloCopiar && typeof navigator.share === "function") {
      try {
        await navigator.share({ text: texto, url });
        return;
      } catch (e) {
        if ((e as DOMException)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(
        soloCopiar ? texto : `${texto} ${url}`
      );
      setCopiado(true);
      window.clearTimeout(reloj.current);
      reloj.current = window.setTimeout(() => setCopiado(false), 2400);
    } catch {
      // clipboard blocked: nothing to do, the text is on the page
    }
  }

  const estilo =
    tono === "claro"
      ? "border-[#060C20]/20 text-[#060C20] hover:bg-[#060C20]/[0.05]"
      : tono === "azul"
        ? "border-white/55 text-white hover:bg-white/10"
        : "border-white/30 text-white hover:bg-white/10";
  return (
    <button
      type="button"
      onClick={alPulsar}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] ${estilo}`}
    >
      <svg
        viewBox="0 0 16 16"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {copiado ? (
          <path d="M3 8.5l3 3 7-7" />
        ) : soloCopiar ? (
          <>
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 3.5v-.5A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" />
          </>
        ) : (
          <>
            <path d="M8 10V2.5M5 5.2L8 2.2l3 3" />
            <path d="M3.5 8.5v4.5h9V8.5" />
          </>
        )}
      </svg>
      <span aria-live="polite">{copiado ? hecho : etiqueta}</span>
    </button>
  );
}
