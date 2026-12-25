"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the page: a rubber has four versions (two colours by two thicknesses) and a table seen from
 * above has four courts. Each bounce of the ball asks the store for one version, and the panel next to the table
 * is the real one of anjsports.com for that version.
 *
 * The figures are the stock that the store showed on 2026-12-25 for the XIOM Omega VII Asia. The rally plays once
 * and stops; touching a court takes the ball there. With reduced motion there is no rally.
 */

type Court = { id: string; stock: number; x: number; y: number };

/** In the order of the grid: MAX on top, 2.0 below; black on the left, red on the right. Ball in % of the table. */
const COURTS: Court[] = [
  { id: "black-max", stock: 10, x: 38, y: 34 },
  { id: "red-max", stock: 7, x: 88, y: 34 },
  { id: "black-2-0", stock: 0, x: 38, y: 84 },
  { id: "red-2-0", stock: 0, x: 88, y: 84 },
];
/** Courts of the rally: always from one side of the net to the other. */
const RALLY = [0, 3, 2, 1, 0];
const FLIGHT = 0.85;
const REST = 1700;

export type RallyCopy = {
  title: string;
  body: string;
  /** Names of the four versions, in the order of COURTS. */
  versions: { color: string; thickness: string }[];
  units: string;
  soldOut: string;
  product: string;
  note: string;
  panelAlt: string;
};

export function TableRally({ c, img }: { c: RallyCopy; img: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.8 });
  const still = useStill();
  const [hit, setHit] = useState({ court: 0, from: 0, step: 0 });
  const [touched, setTouched] = useState(false);
  const { court, from, step } = hit;

  useEffect(() => {
    if (!seen || touched || still || step >= RALLY.length - 1) return;
    const id = setTimeout(
      () =>
        setHit((h) => ({
          court: RALLY[h.step + 1] ?? 0,
          from: h.court,
          step: h.step + 1,
        })),
      REST + (step ? FLIGHT * 1000 : 0)
    );
    return () => clearTimeout(id);
  }, [seen, touched, still, step]);

  const a = COURTS[from] ?? (COURTS[0] as Court);
  const b = COURTS[court] ?? (COURTS[0] as Court);
  // The ball leaves by the end of the court where it bounced, is returned, crosses the net and bounces again
  const end = a.x < 50 ? 4 : 101;
  const flies = !still && a !== b;
  const crosses = flies && a.x < 50 !== b.x < 50;
  const x = crosses ? [a.x, end, b.x] : [a.x, b.x];
  const y = crosses ? [a.y, a.y + (b.y - a.y) * 0.2, b.y] : [a.y, b.y];
  const at = (v: number[], unit: string) => v.map((n) => `${n}${unit}`);
  const move = {
    duration: flies ? FLIGHT : 0,
    ease: "linear" as const,
    ...(crosses && { times: [0, 0.32, 1] }),
  };
  const height = crosses ? [0, 0.5, 1, 0] : [0, 1, 0];
  const rise = {
    duration: flies ? FLIGHT : 0,
    ease: "easeInOut" as const,
    ...(crosses && { times: [0, 0.32, 0.62, 1] }),
  };

  return (
    <section
      data-nav-theme="light"
      className="relative overflow-clip bg-(--client-floor) py-20 text-ink md:py-28"
    >
      <div className="container-section relative">
        <div className="content-section">
          <Heading
            tone="light"
            title={c.title}
            body={c.body}
            className="max-w-2xl"
          />
          <div className="mt-14 grid items-center gap-8 md:mt-20 lg:grid-cols-12 lg:gap-12">
            <div ref={ref} className="relative lg:col-span-8">
              <div className="grid aspect-3/2 grid-cols-2 grid-rows-2 rounded-sm border-4 border-white bg-white shadow-piece sm:aspect-9/5">
                {COURTS.map((k, i) => {
                  const v = c.versions[i];
                  const on = court === i;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${v?.color}, ${v?.thickness}: ${k.stock || c.soldOut} ${k.stock ? c.units : ""}`}
                      onClick={() => {
                        setTouched(true);
                        setHit((h) => ({
                          court: i,
                          from: h.court,
                          step: h.step + 1,
                        }));
                      }}
                      className={`relative flex cursor-pointer flex-col items-start justify-between p-3 text-left text-white outline-none focus-visible:ring-3 focus-visible:ring-(--client-cyan) focus-visible:ring-inset sm:p-5 lg:p-6 ${i % 2 ? "bg-(--client-red)" : "bg-(--client-black)"} ${i < 2 ? "border-white/90 border-b" : "border-white/90 border-t"}`}
                    >
                      <span
                        className={`absolute inset-0 bg-white transition-opacity ease-out ${on ? "opacity-12 delay-[700ms] duration-300" : "opacity-0 duration-500"}`}
                      />
                      <span className="relative text-copy-sm font-medium">
                        {v?.color} {v?.thickness}
                      </span>
                      <span
                        className={`relative flex items-baseline gap-3 transition-opacity duration-300 ${on ? "opacity-100 delay-[700ms]" : "opacity-65"}`}
                      >
                        <span className="text-metric tabular-nums">
                          {k.stock}
                        </span>
                        <span className="text-copy-sm max-sm:sr-only">
                          {k.stock ? c.units : c.soldOut}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
              {/* The net, wider than the table, with its two posts */}
              <span
                aria-hidden="true"
                className="absolute -inset-y-3 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-piece before:absolute before:inset-x-0 before:-top-1 before:mx-auto before:h-3 before:w-3 before:-translate-x-[3px] before:rounded-sm before:bg-ink after:absolute after:-bottom-1 after:h-3 after:w-3 after:-translate-x-[3px] after:rounded-sm after:bg-ink md:-inset-y-5"
              />
              {/* The ball and its shadow: the higher it flies, the bigger it looks and the further the shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 [container-type:size]"
              >
                <motion.div
                  key={step}
                  className="absolute top-0 left-0"
                  initial={{ x: `${a.x}cqw`, y: `${a.y}cqh` }}
                  animate={{ x: at(x, "cqw"), y: at(y, "cqh") }}
                  transition={move}
                >
                  <motion.span
                    className="-ml-3 -mt-3 absolute size-6 rounded-full bg-black/45 blur-[3px] md:-mt-4 md:-ml-4 md:size-8"
                    initial={false}
                    animate={{
                      x: height.map((h) => 4 + h * 34),
                      y: height.map((h) => 5 + h * 44),
                      opacity: height.map((h) => 1 - h * 0.45),
                    }}
                    transition={rise}
                  />
                  <motion.span
                    className="-ml-3 -mt-3 absolute size-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,white_45%,rgb(214_218_224))] md:-mt-4 md:-ml-4 md:size-8"
                    initial={false}
                    animate={{ scale: height.map((h) => 1 + h * 0.7) }}
                    transition={rise}
                  />
                </motion.div>
              </div>
            </div>

            <figure className="mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-card bg-white shadow-piece">
                {COURTS.map((k, i) => (
                  <Image
                    key={k.id}
                    src={`${img}/panel-${k.id}.webp`}
                    alt={
                      court === i
                        ? `${c.panelAlt} ${c.versions[i]?.color}, ${c.versions[i]?.thickness}`
                        : ""
                    }
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 26rem, 92vw"
                    className={`object-cover object-top transition-opacity duration-300 ${flies ? "delay-[700ms]" : ""} ${court === i ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
              </div>
              <figcaption className="mt-4 text-copy-sm text-ink/75">
                <span className="font-medium text-ink">{c.product}</span>
                <br />
                {c.note}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
