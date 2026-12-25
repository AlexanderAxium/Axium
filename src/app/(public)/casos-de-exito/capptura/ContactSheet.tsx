"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Capptura case: a photographer's contact sheet. Each 35 mm frame is the first screen of one page of
 * the real site; the chosen one is ringed with a grease pencil and seen large. It goes through the roll once by itself
 * and stops for good as soon as the visitor touches it.
 */

export const FRAMES = [
  "profile",
  "maternity",
  "corporate",
  "portrait",
  "birthday",
  "pets",
] as const;
export type FrameId = (typeof FRAMES)[number];

export type ContactSheetCopy = {
  title: string;
  body: string;
  /** Accessible name of the list of frames. */
  sheet: string;
  frames: Record<FrameId, { name: string; body: string; alt: string }>;
};

const TURN_MS = 2800;

/** A loop drawn by hand: it does not close where it began. */
const RING =
  "M18 22C52 6 150 4 182 20C200 32 198 98 178 114C142 130 48 130 18 114C2 98 4 38 34 14";

function Holes() {
  return (
    <span
      aria-hidden
      className="block h-2 bg-[linear-gradient(90deg,transparent_28%,var(--client-rose)_28%_72%,transparent_72%)] bg-size-[10%_100%] opacity-70"
    />
  );
}

export function ContactSheet({ c, img }: { c: ContactSheetCopy; img: string }) {
  const still = useStill();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.4 });
  const [current, setCurrent] = useState(0);
  const [touched, setTouched] = useState(false);
  const turns = useRef(0);

  useEffect(() => {
    if (!inView || touched || still) return;
    const timer = setInterval(() => {
      turns.current += 1;
      setCurrent(turns.current % FRAMES.length);
      if (turns.current >= FRAMES.length) setTouched(true);
    }, TURN_MS);
    return () => clearInterval(timer);
  }, [inView, touched, still]);

  const choose = (i: number) => {
    setTouched(true);
    setCurrent(i);
  };
  const chosen = c.frames[FRAMES[current] ?? "profile"];

  return (
    <Band className="overflow-hidden">
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div ref={stage} className="mt-12 grid gap-6 md:mt-16 xl:grid-cols-12">
        <ul
          aria-label={c.sheet}
          className="-mx-(--sangria) flex snap-x self-start overflow-x-auto px-(--sangria) [scroll-padding-inline:var(--sangria)] [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-6 md:overflow-visible md:px-0 xl:col-span-4 xl:grid-cols-2 xl:gap-y-3"
        >
          {FRAMES.map((id, i) => (
            <li key={id} className="w-36 shrink-0 snap-start md:w-auto">
              <button
                type="button"
                aria-pressed={i === current}
                onClick={() => choose(i)}
                className="block w-full cursor-pointer bg-(--client-film) py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--client-gold)"
              >
                <Holes />
                <span className="flex justify-between gap-2 px-2 py-1 text-caption text-(--client-gold)">
                  <span className="truncate">{c.frames[id].name}</span>
                  <span aria-hidden>{i + 1}</span>
                </span>
                <span className="relative mx-1 mb-1.5 block">
                  <Image
                    src={`${img}/frame-${id}.webp`}
                    alt=""
                    width={1800}
                    height={1200}
                    sizes="(min-width: 768px) 17vw, 144px"
                    className={`h-auto w-full transition-opacity duration-300 motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-60 hover:opacity-90"}`}
                  />
                  {i === current && (
                    <svg
                      aria-hidden
                      viewBox="0 0 200 134"
                      preserveAspectRatio="none"
                      className="absolute -inset-1.5 size-[calc(100%+0.75rem)] overflow-visible"
                    >
                      <title>{c.frames[id].name}</title>
                      <motion.path
                        d={RING}
                        fill="none"
                        stroke="var(--client-gold)"
                        strokeWidth={4}
                        strokeLinecap="round"
                        initial={still ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </svg>
                  )}
                </span>
                <Holes />
              </button>
            </li>
          ))}
        </ul>

        <div className="xl:col-span-8">
          {/* Upright on phones, where the site is seen that way; 3:2 from tablets up */}
          <div className="relative mx-auto aspect-[880/1904] w-[74%] max-w-72 overflow-hidden rounded-card md:aspect-[3/2] md:w-full md:max-w-none">
            {FRAMES.map((id, i) => (
              <div
                key={id}
                aria-hidden={i !== current}
                className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-0"}`}
              >
                <Image
                  src={`${img}/phone-${id}.webp`}
                  alt={c.frames[id].alt}
                  fill
                  quality={90}
                  sizes="290px"
                  className="object-cover md:hidden"
                />
                <Image
                  src={`${img}/frame-${id}.webp`}
                  alt={c.frames[id].alt}
                  fill
                  quality={90}
                  sizes="(min-width: 1280px) 60vw, 92vw"
                  className="object-cover max-md:hidden"
                />
              </div>
            ))}
          </div>
          <div
            aria-live={touched ? "polite" : "off"}
            className="mt-6 min-h-24 max-md:text-center md:flex md:items-baseline md:gap-8 xl:min-h-0"
          >
            <h3 className="shrink-0 text-step-title">{chosen.name}</h3>
            <p className="text-copy text-white/75 max-md:mt-2">{chosen.body}</p>
          </div>
        </div>
      </div>
    </Band>
  );
}
