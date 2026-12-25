import type { ReactNode } from "react";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/** Blocks shared by the case pages with their own script (Rematch, LumioLearn). See case-scene.tsx. */

/** A section with its own background. `tone` tells the top bar which version of itself to use. */
export function Band({
  tone = "dark",
  className = "",
  backdrop,
  children,
}: {
  tone?: "dark" | "light";
  className?: string;
  /** A picture that goes from edge to edge behind the content. */
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      data-nav-theme={tone}
      className={`relative py-20 md:py-28 ${tone === "light" ? "text-ink" : "text-white"} ${className}`}
    >
      {backdrop}
      <div className="container-section relative">
        <div className="content-section">{children}</div>
      </div>
    </section>
  );
}

export function Heading({
  title,
  body,
  tone = "dark",
  className = "",
}: {
  title: string;
  body: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={className}>
      <Aparece>
        <h2 className="titulo-seccion">{title}</h2>
      </Aparece>
      <Aparece retraso={0.08}>
        <p
          className={`mt-5 text-lead ${tone === "light" ? "text-ink/75" : "text-white/75"}`}
        >
          {body}
        </p>
      </Aparece>
    </div>
  );
}

/** What the client needed: the only text block of the page, right under the header. */
export function Challenge({ title, body }: { title: string; body: string }) {
  return (
    <Band className="md:pt-16">
      <div className="grid gap-6 lg:grid-cols-12">
        <Aparece className="lg:col-span-4">
          <h2 className="titulo-seccion">{title}</h2>
        </Aparece>
        <Aparece retraso={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="text-prose-lead text-white/85">{body}</p>
        </Aparece>
      </div>
    </Band>
  );
}

/** A card of the panel of a product: what it is, on top, and the capture under it. */
export function Tile({
  title,
  body,
  className,
  soft,
  children,
}: {
  title: string;
  body: string;
  className: string;
  /** Colour of the second line. */
  soft: string;
  children: ReactNode;
}) {
  return (
    <Aparece
      className={`flex h-full flex-col overflow-hidden rounded-card ${className}`}
    >
      {children}
      <div className="order-first p-6 md:p-10">
        <h3 className="text-step-title">{title}</h3>
        <p className={`mt-3 max-w-sm text-copy ${soft}`}>{body}</p>
      </div>
    </Aparece>
  );
}
