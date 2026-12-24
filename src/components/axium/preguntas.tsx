"use client";

import Link from "next/link";
import { type CSSProperties, type ReactNode, useId, useState } from "react";

/**
 * Preguntas frecuentes: el acordeón de las páginas de servicio (2026-10-22), sacado a su archivo
 * el 2026-10-23 para usarlo también debajo del blog en el inicio (Alexander: «debajo de blog
 * agrégale un FAQ»).
 *
 * Lleva su FAQPage en JSON-LD: las respuestas están en el HTML aunque estén cerradas (Google lee
 * el contenido del acordeón) y el esquema le dice qué es pregunta y qué es respuesta.
 */

const SUAVE = "cubic-bezier(.22,1,.36,1)";

/** enlace: la guía que amplía la respuesta (SEO-115); no entra al FAQPage, que lleva solo el texto */
export type Pregunta = {
  q: string;
  a: string;
  enlace?: { href: string; texto: string };
};

export function Preguntas({
  titulo,
  intro,
  faqs,
  pie,
  id,
}: {
  titulo: string;
  /** una línea bajo el titular */
  intro?: string;
  faqs: Pregunta[];
  /** lo que va debajo del titular en escritorio (p. ej. un enlace a contacto) */
  pie?: ReactNode;
  id?: string;
}) {
  const [abierta, setAbierta] = useState<number | null>(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const esquema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id={id} data-nav-theme="light" className="bg-white">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: los datos estructurados van así
        dangerouslySetInnerHTML={{ __html: JSON.stringify(esquema) }}
      />
      <div className="container-section">
        <div className="content-section grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          {/* el título y el botón acompañan la lista al bajar (2026-10-23, Alexander: «la columna
              izquierda hazla sticky»); self-start para que no se estire al alto de la lista */}
          <div className="aparecer lg:sticky lg:top-28 lg:self-start">
            <h2 className="titulo-seccion text-ink">{titulo}</h2>
            {intro && (
              <p className="mt-5 max-w-[34ch] text-lead text-ink/65">{intro}</p>
            )}
            {pie && <div className="mt-7">{pie}</div>}
          </div>
          {/* 2026-12-23, Alexander: «mejora un poco el diseño a FAQ». Each question is a tile instead of a
              line between rules, and the open one turns ink, so the answer being read stands out. The
              colour transition lives on the inner div: `.aparecer` owns the transition of the <li> */}
          <ul className="flex flex-col gap-2.5">
            {faqs.map((f, i) => {
              const si = abierta === i;
              return (
                <li
                  key={f.q}
                  className="aparecer"
                  style={
                    { "--aparecer-retraso": `${i * 0.05}s` } as CSSProperties
                  }
                >
                  <div
                    className={`rounded-tile transition-colors duration-300 ${
                      si
                        ? "bg-ink text-white"
                        : "bg-canvas-soft text-ink hover:bg-ink/[0.08]"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={si}
                        aria-controls={`${uid}-${i}`}
                        onClick={() => setAbierta(si ? null : i)}
                        className="flex min-h-11 w-full items-center justify-between gap-5 rounded-tile px-5 py-4 text-left text-post-title outline-none ring-brand focus-visible:ring-2 md:px-7 md:py-5"
                      >
                        {f.q}
                        {/* a plus whose upright bar folds away when the question opens */}
                        <span
                          className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${si ? "bg-white/15" : "bg-white"}`}
                          aria-hidden="true"
                        >
                          <span className="absolute h-0.5 w-3.5 rounded-full bg-current" />
                          <span
                            className={`absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${si ? "scale-y-0" : ""}`}
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`${uid}-${i}`}
                      className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none ${
                        si ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                      style={{ transitionTimingFunction: SUAVE }}
                    >
                      <div className="overflow-hidden" inert={!si}>
                        <p
                          className={`max-w-[66ch] px-5 pr-8 pb-6 text-copy text-white/75 transition-opacity duration-500 md:px-7 md:pb-7 ${si ? "opacity-100" : "opacity-0"}`}
                        >
                          {f.a}
                          {f.enlace && (
                            <>
                              {" "}
                              <Link
                                href={f.enlace.href}
                                className="text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal"
                              >
                                {f.enlace.texto}
                              </Link>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
