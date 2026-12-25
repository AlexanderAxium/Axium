"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import { type CSSProperties, type ReactNode, useRef, useState } from "react";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the page: one invoice drawn to scale as a strip of paper. Its width is its total, so every cut is
 * the real proportion of the money: 12 % is the withholding, and the rest is three equal instalments.
 *
 * While the section is pinned the strip goes through four states. Only `transform` and `opacity` change, and the four
 * pieces are always in the page: when they touch, small bridges of paper hide the perforation between them.
 */

type Step = { title: string; body: string; alt: string };

export type InvoiceStripCopy = {
  title: string;
  invoice: { number: string; client: string; concept: string; total: string };
  withholding: { rate: string; label: string; amount: string };
  toCollect: { label: string; amount: string };
  instalments: { name: string; date: string; amount: string }[];
  collected: string;
  steps: Step[];
  caption: string;
};

/** The perforation: half circles bitten out of both sides of every piece. */
const TEETH = ["0", "100%"]
  .map(
    (x) => `radial-gradient(circle at ${x} 7px, transparent 3px, black 3.6px)`
  )
  .join(",");
const PERFORATED: CSSProperties = {
  maskImage: TEETH,
  maskSize: "51% 14px",
  maskPosition: "left top, right top",
  maskRepeat: "repeat-y",
};

const LAST = 3;
const FADE = "transition-opacity duration-300";

/** One piece of the strip. `shift` closes the gaps while the paper is still whole. */
function Piece({
  className,
  style,
  bridges,
  children,
}: {
  className: string;
  style: CSSProperties;
  /** They go over the masked paper: inside it they would be bitten too. */
  bridges: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative h-full shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${className}`}
      style={style}
    >
      <div
        className="relative h-full bg-(--client-paper) text-(--client-navy)"
        style={PERFORATED}
      >
        {children}
      </div>
      {bridges}
    </div>
  );
}

/**
 * One text at two sizes. The role classes of the system have no responsive variants, so the text is in the page twice
 * and only one is shown (the whole strip is a single image for a screen reader).
 */
function Fit({
  phone,
  wide,
  children,
}: {
  phone: string;
  wide: string;
  children: ReactNode;
}) {
  return (
    <>
      <span className={`block md:hidden ${phone}`}>{children}</span>
      <span className={`block max-md:hidden ${wide}`}>{children}</span>
    </>
  );
}

/** Paper over the perforation between two pieces that still touch, with the fold line where the cut will be. */
function Bridge({ joined, side }: { joined: boolean; side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-y-0 w-2 bg-(--client-paper) transition-opacity ${side === "left" ? "-left-1" : "right-0 border-(--client-navy)/25 border-r border-dashed"} ${joined ? "opacity-100 duration-200" : "opacity-0 duration-100"}`}
    />
  );
}

export function InvoiceStrip({ c, img }: { c: InvoiceStripCopy; img: string }) {
  const section = useRef<HTMLElement>(null);
  const still = useStill();
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setReached(Math.min(LAST, Math.floor(v * (LAST + 1))))
  );
  const step = still ? LAST : reached;
  const torn = step >= 1;
  const split = step >= 2;
  const paid = step >= 3;

  return (
    <section
      ref={section}
      data-nav-theme="dark"
      className={`relative bg-(--client-blue) text-white ${still ? "" : "h-[430svh]"}`}
    >
      <div
        className={`overflow-clip ${still ? "py-24" : "sticky top-0 h-svh"}`}
      >
        <div className="container-section h-full">
          <div className="content-section flex h-full flex-col justify-center gap-6 pt-16 pb-6 max-md:[@media(max-height:700px)]:gap-4 max-md:[@media(max-height:700px)]:pt-14 max-md:[@media(max-height:700px)]:pb-3 md:gap-10 md:pt-20 lg:pb-10 landscape:max-lg:gap-5 landscape:max-lg:pt-14">
            <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
              <h2 className="titulo-seccion lg:col-span-6 landscape:max-lg:sr-only">
                {c.title}
              </h2>
              <Steps
                steps={c.steps}
                step={step}
                all={Boolean(still)}
                className="lg:col-span-5 lg:col-start-8"
              />
            </div>

            <div
              role="img"
              aria-label={`${c.invoice.number}, ${c.invoice.client}: ${c.invoice.total}. ${c.withholding.label} ${c.withholding.rate}: ${c.withholding.amount}. ${c.instalments.map((i) => `${i.name}, ${i.date}: ${i.amount}`).join(". ")}`}
              className="relative [container-type:inline-size]"
            >
              <Strip c={c} torn={torn} split={split} paid={paid} />
            </div>

            <Proof steps={c.steps} step={step} img={img} caption={c.caption} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Strip({
  c,
  torn,
  split,
  paid,
}: {
  c: InvoiceStripCopy;
  torn: boolean;
  split: boolean;
  paid: boolean;
}) {
  // Three gaps between four pieces. While they touch, each one moves towards the middle of the strip.
  const gap = "clamp(6px, 1.2cqw, 16px)";
  const together = (i: number) => `calc(${1.5 - i} * ${gap})`;
  const main = (i: number) =>
    split ? "0px" : torn ? `calc(${1 - i} * ${gap})` : together(i);

  return (
    <div
      className="relative flex h-32 md:h-[clamp(9rem,23svh,13rem)]"
      style={{ gap }}
    >
      {c.instalments.map((it, i) => (
        <Piece
          key={it.name}
          className="w-[calc((100%-3*var(--gap))*0.29333)]"
          style={
            {
              "--gap": gap,
              transform: `translate3d(${main(i)}, ${paid && i === 0 ? "-10%" : "0"}, 0)`,
            } as CSSProperties
          }
          bridges={
            <>
              {i > 0 && <Bridge joined={!split} side="left" />}
              <Bridge joined={i < 2 ? !split : !torn} side="right" />
            </>
          }
        >
          <div
            className={`flex h-full flex-col justify-between p-3 md:p-6 ${FADE} ${split ? "opacity-100 delay-300" : "opacity-0"}`}
          >
            <div>
              <Fit phone="text-caption" wide="text-copy">
                <span className="block font-medium">{it.name}</span>
                <span className="block text-(--client-navy)/70">{it.date}</span>
              </Fit>
            </div>
            <div className="font-medium tabular-nums">
              <Fit phone="text-caption" wide="text-step-title">
                {it.amount}
              </Fit>
            </div>
          </div>
          {i === 0 && (
            <div
              className={`absolute top-[58%] right-2 rounded-sm landscape:max-lg:top-[34%] md:top-1/2 border-2 border-(--client-blue) px-1.5 py-0.5 font-semibold text-(--client-blue) transition-[transform,opacity] duration-300 md:right-6 md:border-3 md:px-3 md:py-1 ${paid ? "-translate-y-1/2 -rotate-8 opacity-100 delay-500" : "-translate-y-1/2 scale-150 opacity-0"}`}
            >
              <Fit phone="text-caption" wide="text-lead">
                {c.collected}
              </Fit>
            </div>
          )}
        </Piece>
      ))}

      <Piece
        className="w-[calc((100%-3*var(--gap))*0.12)] origin-top-left"
        style={
          {
            "--gap": gap,
            transform: torn
              ? "translate3d(0, 6%, 0) rotate(4deg)"
              : `translate3d(${together(3)}, 0, 0)`,
          } as CSSProperties
        }
        bridges={<Bridge joined={!torn} side="left" />}
      >
        <div
          className={`flex h-full items-center justify-center md:flex-col md:items-start md:justify-between md:p-4 lg:p-6 ${FADE} ${torn ? "opacity-100 delay-200" : "opacity-0"}`}
        >
          <div className="whitespace-nowrap font-medium max-md:-rotate-90">
            <Fit phone="text-caption" wide="text-step-title">
              {c.withholding.rate}
            </Fit>
          </div>
          <p className="text-copy-sm tabular-nums max-lg:hidden">
            {c.withholding.label}
            <br />
            {c.withholding.amount}
          </p>
        </div>
      </Piece>

      {/* The invoice while it is still one sheet, and then what is left of it to collect */}
      <div
        className={`absolute inset-y-0 flex items-stretch justify-between gap-4 p-4 text-(--client-navy) md:p-8 ${FADE} ${torn ? "opacity-0" : "opacity-100 delay-200"}`}
        style={{ left: `calc(1.5 * ${gap})`, right: `calc(1.5 * ${gap})` }}
      >
        <div className="flex flex-col justify-between">
          <div className="font-medium">
            <Fit phone="text-copy-sm" wide="text-step-title">
              {c.invoice.number}
            </Fit>
          </div>
          <div className="text-(--client-navy)/70">
            <Fit phone="text-caption" wide="text-copy">
              {c.invoice.client}
              <br />
              {c.invoice.concept}
            </Fit>
          </div>
        </div>
        <div className="self-end whitespace-nowrap font-medium tabular-nums">
          <Fit phone="text-step-title" wide="text-metric">
            {c.invoice.total}
          </Fit>
        </div>
      </div>
      <div
        className={`absolute inset-y-0 flex flex-col justify-between p-4 text-(--client-navy) md:p-8 ${FADE} ${torn && !split ? "opacity-100 delay-200" : "opacity-0"}`}
        style={{ left: gap }}
      >
        <div className="font-medium">
          <Fit phone="text-copy-sm" wide="text-step-title">
            {c.toCollect.label}
          </Fit>
        </div>
        <div className="font-medium tabular-nums">
          <Fit phone="text-step-title" wide="text-metric">
            {c.toCollect.amount}
          </Fit>
        </div>
      </div>
    </div>
  );
}

function Steps({
  steps,
  step,
  all,
  className,
}: {
  steps: Step[];
  step: number;
  /** With reduced motion nothing is pinned: the four steps are read one after the other. */
  all: boolean;
  className: string;
}) {
  if (all) {
    return (
      <ol className={`space-y-6 ${className}`}>
        {steps.map((s) => (
          <li key={s.title}>
            <h3 className="text-step-title">{s.title}</h3>
            <p className="mt-2 text-copy text-white/85">{s.body}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className={`grid ${className}`}>
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`[grid-area:1/1] ${FADE} ${i === step ? "opacity-100 delay-150" : "opacity-0"}`}
        >
          <h3 className="text-step-title">{s.title}</h3>
          <p className="mt-2 max-w-md text-copy landscape:max-lg:max-w-none text-white/85">
            {s.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** The screen of the product that proves each step: a wide cut on a computer, the phone screen on a phone. */
function Proof({
  steps,
  step,
  img,
  caption,
}: {
  steps: Step[];
  step: number;
  img: string;
  caption: string;
}) {
  return (
    <figure className="landscape:max-lg:hidden">
      <div className="relative aspect-[328/170] overflow-hidden rounded-card bg-white md:aspect-auto md:h-[clamp(8rem,28svh,15.6rem)]">
        {steps.map((s, i) => (
          <picture key={s.title}>
            <source
              media="(min-width: 768px)"
              srcSet={`${img}/step-${i + 1}.webp`}
            />
            <Image
              src={`${img}/step-${i + 1}-phone.webp`}
              alt={s.alt}
              aria-hidden={i !== step}
              fill
              unoptimized
              className={`object-contain ${FADE} ${i === step ? "opacity-100" : "opacity-0"}`}
            />
          </picture>
        ))}
      </div>
      <figcaption className="mt-3 text-caption text-white/75">
        {caption}
      </figcaption>
    </figure>
  );
}
