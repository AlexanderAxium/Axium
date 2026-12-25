"use client";

import {
  easeInOut,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the page: a worker made only of what the shop sells. The camera goes down from the helmet to the
 * boots, one category at a time, and then steps back until the whole figure can be seen.
 *
 * The pieces are the product photographs of the shop, already cut out. They are placed in % of one tall sheet, and the
 * scroll moves and scales the sheet, never the pieces. The sheet has its largest size in the layout and is only scaled
 * down, so the photographs stay sharp.
 */

type Part = "head" | "eyes" | "breath" | "body" | "hands" | "feet";

export type HeadToToeCopy = {
  title: string;
  body: string;
  figure: string;
  parts: Record<Part, { name: string; product: string }>;
};

/** The pieces on the sheet (1200 x 2050): left, top and width in %, and the proportions of each picture. */
const PIECES = [
  { src: "helmet", left: 32.1, top: 2, width: 35.8, w: 860, h: 614 },
  { src: "glasses", left: 35, top: 17.6, width: 30, w: 860, h: 378 },
  { src: "mask", left: 36.2, top: 27.3, width: 27.5, w: 860, h: 857 },
  { src: "vest", left: 28.3, top: 43.9, width: 43.4, w: 518, h: 860 },
  { src: "glove-left", left: 8.5, top: 64.5, width: 18.5, w: 456, h: 835 },
  { src: "glove-right", left: 73, top: 64.5, width: 18.5, w: 456, h: 835 },
  { src: "boot", left: 20.4, top: 86.6, width: 27.5, w: 860, h: 555 },
  {
    src: "boot",
    left: 52.1,
    top: 86.6,
    width: 27.5,
    w: 860,
    h: 555,
    flip: true,
  },
];

/** Where the camera stops: the height of the sheet it looks at, and how close it is. */
const STOPS: { part: Part | null; at: number; zoom: number }[] = [
  { part: "head", at: 0.1, zoom: 1 },
  { part: "eyes", at: 0.215, zoom: 1 },
  { part: "breath", at: 0.355, zoom: 1 },
  { part: "body", at: 0.64, zoom: 0.68 },
  { part: "hands", at: 0.76, zoom: 0.62 },
  { part: "feet", at: 0.92, zoom: 0.8 },
  { part: null, at: 0.5, zoom: 0.4 },
];
const LAST = STOPS.length - 1;
/** Half of the stretch of scroll in which the camera rests at each stop. */
const REST = 0.035;

const progress = STOPS.flatMap((_, i) => [
  Math.max(0, i / LAST - REST),
  Math.min(1, i / LAST + REST),
]);
const twice = <T,>(of: (stop: (typeof STOPS)[number]) => T) =>
  STOPS.flatMap((s) => [of(s), of(s)]);

export function HeadToToe({ c, img }: { c: HeadToToeCopy; img: string }) {
  const section = useRef<HTMLElement>(null);
  const still = useStill();
  const [stop, setStop] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const y = useTransform(
    scrollYProgress,
    progress,
    twice((s) => `${(s.zoom * (0.5 - s.at) * 100).toFixed(2)}%`),
    { ease: easeInOut }
  );
  const scale = useTransform(
    scrollYProgress,
    progress,
    twice((s) => s.zoom),
    { ease: easeInOut }
  );
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setStop(Math.round(v * LAST))
  );

  const parts = STOPS.flatMap(({ part }) => (part ? [part] : []));
  const now = still ? null : (STOPS[stop]?.part ?? null);
  const whole = now === null;

  return (
    <section
      ref={section}
      data-nav-theme="light"
      className={`relative bg-(--client-grey) text-ink ${still ? "" : "h-[460svh]"}`}
    >
      <div className="sticky top-0 h-svh overflow-clip">
        <div className="absolute top-1/2 left-1/2 lg:left-[64%] landscape:max-lg:left-[68%]">
          <motion.div
            role="img"
            aria-label={c.figure}
            style={still ? { scale: 0.4 } : { y, scale }}
            className="absolute aspect-[1200/2050] h-[150svh] -translate-1/2 lg:h-[205svh]"
          >
            {PIECES.map((p) => (
              <Image
                key={`${p.src}-${p.left}`}
                src={`${img}/${p.src}.webp`}
                alt=""
                width={p.w}
                height={p.h}
                quality={90}
                sizes="(min-width: 1024px) 34vw, 70vw"
                className={`absolute h-auto ${p.flip ? "-scale-x-100" : ""}`}
                style={{
                  left: `${p.left}%`,
                  top: `${p.top}%`,
                  width: `${p.width}%`,
                }}
              />
            ))}
          </motion.div>
        </div>

        <div className="container-section relative h-full">
          <div className="content-section flex h-full flex-col pt-20 pb-8 lg:justify-center lg:py-20">
            <div
              className={`max-w-md transition-opacity duration-300 lg:max-w-sm lg:opacity-100 ${stop === 0 || whole ? "" : "max-lg:opacity-0"}`}
            >
              <h2 className="titulo-seccion">{c.title}</h2>
              <p className="mt-4 text-lead text-ink/75 max-lg:hidden">
                {c.body}
              </p>
            </div>

            {/* On a wide screen, the list of the body; on a phone, only the part the camera looks at */}
            <ul className="mt-12 max-w-sm max-lg:hidden">
              {parts.map((part) => {
                const on = whole || part === now;
                return (
                  <li
                    key={part}
                    className={`flex items-baseline justify-between gap-6 border-ink/15 border-t py-3 transition-colors duration-300 ${on ? "text-ink" : "text-ink/45"}`}
                  >
                    <span className="text-lead">{c.parts[part].name}</span>
                    <span
                      className={`text-right text-copy-sm transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
                    >
                      {c.parts[part].product}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="relative mt-auto h-20 lg:hidden" aria-hidden="true">
              {parts.map((part) => (
                <div
                  key={part}
                  className={`absolute bottom-0 left-0 max-w-[75%] rounded-xl bg-white px-4 py-3 transition-opacity duration-300 ${part === now ? "opacity-100" : "opacity-0"}`}
                >
                  <p className="font-medium text-copy">{c.parts[part].name}</p>
                  <p className="text-copy-sm text-ink/75">
                    {c.parts[part].product}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
