"use client";

import {
  type MotionStyle,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { States } from "~/components/axium/case-producto/case-follow";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the Aurore case: the screen is the bottle, at its real scale. The perfume rises from the 2 ml
 * of a sample to the 100 ml of the bottle, so 2 ml are 2 % of the height of the window and the last step fills it.
 * The section that follows starts on the same colour.
 */

export type ScentSize = {
  ml: number;
  price: string;
  /** What that size is for, in one sentence. */
  use: string;
  /** The page of the store with that size chosen: the picture of the perfume and the size selector. */
  bottle: string;
  selector: string;
};

/** Where the scroll holds on each size and where the perfume rises to the next one. */
const PROGRESS = [0, 0.16, 0.24, 0.4, 0.48, 0.64, 0.86, 1];
/** From which progress each size is the active one. */
const ACTIVE_FROM = [0, 0.2, 0.44, 0.72];
const TICKS = Array.from({ length: 51 }, (_, i) => i * 2);

export function SameScent({
  title,
  body,
  sizes,
  alt,
}: {
  title: string;
  body: string;
  /** Four sizes, from the smallest to the whole bottle. */
  sizes: [ScentSize, ScentSize, ScentSize, ScentSize];
  /** Of the captures. */
  alt: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const seen = useInView(ref);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // With reduced motion the perfume does not rise: it is at one level or at another
  const stepped = useMotionValue(sizes[0].ml);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.max(
      0,
      ACTIVE_FROM.filter((from) => p >= from).length - 1
    );
    setActive(next);
    stepped.set(sizes[next]?.ml ?? sizes[0].ml);
  });

  const rising = useTransform(
    scrollYProgress,
    PROGRESS,
    sizes.flatMap(({ ml }) => [ml, ml])
  );
  const level = still ? stepped : rising;

  const liquid = useTransform(level, (ml) => `${100 - ml}%`);

  return (
    <section
      ref={ref}
      data-nav-theme="light"
      className="relative h-[440svh] overflow-clip bg-(--client-bone) text-ink"
    >
      {/* What the scene shows, in words */}
      <ol className="sr-only">
        {sizes.map((size) => (
          <li key={size.ml}>
            {size.ml} ml, {size.price}. {size.use}
          </li>
        ))}
      </ol>
      <div className="sticky top-0 h-svh">
        <motion.div
          aria-hidden="true"
          data-playing={seen}
          style={{ y: liquid }}
          className="scent-liquid absolute inset-x-0 top-0 h-svh bg-(--client-sand) will-change-transform"
        >
          <Wave className="text-(--client-sand)" />
          <Wave className="opacity-45 text-(--client-sand)" />
          {/* On a phone the window grows when the browser hides its bar */}
          <div className="absolute inset-x-0 top-full h-40 bg-(--client-sand)" />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-10 lg:right-auto lg:left-0 lg:w-24"
        >
          {TICKS.map((ml) => (
            <span
              key={ml}
              style={{ bottom: `${ml}%` }}
              className={`absolute right-0 h-px bg-ink/35 lg:right-auto lg:left-0 ${ml % 10 ? "w-2 lg:w-3" : "w-4 lg:w-7"}`}
            >
              {ml % 10 === 0 && ml > 10 && ml < 100 ? (
                <span className="absolute left-9 -translate-y-1/2 text-caption text-ink/75 max-lg:hidden">
                  {ml}
                </span>
              ) : null}
            </span>
          ))}
        </div>

        <motion.p
          aria-hidden="true"
          style={{ "--ml": level } as MotionStyle}
          className="scent-tag absolute bottom-0 left-16 z-10 rounded-full bg-(--client-ink) px-5 py-2.5 text-copy font-medium whitespace-nowrap text-white max-lg:hidden"
        >
          <States
            active={active}
            states={sizes.map(({ ml, price }) => `${ml} ml · ${price}`)}
          />
        </motion.p>

        <div className="container-section relative h-full">
          <div className="content-section grid h-full content-start gap-8 pt-24 pb-24 sm:pt-32 sm:max-lg:landscape:grid-cols-2 sm:max-lg:landscape:pt-20 lg:grid-cols-12 lg:content-center lg:gap-6 lg:py-20 lg:pl-48 xl:pl-40 2xl:pl-24">
            <div className="lg:col-span-5 lg:self-center">
              <h2 className="titulo-seccion">{title}</h2>
              <p className="mt-4 max-w-md text-lead text-ink/75 md:mt-5">
                {body}
              </p>
              <div aria-hidden="true">
                <States
                  active={active}
                  states={sizes.map(({ use }) => use)}
                  className="mt-5 max-w-md text-card-title lg:mt-14"
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6 lg:self-center">
              <div className="relative mx-auto flex max-w-sm items-end gap-5 sm:max-lg:landscape:max-w-72 md:max-lg:portrait:max-w-none lg:mr-0 xl:max-w-none">
                <Swap
                  srcs={sizes.map(({ bottle }) => bottle)}
                  alt={alt}
                  height={1540}
                  active={active}
                  className="hidden w-[44%] shrink-0 md:max-lg:portrait:block xl:block"
                />
                <Swap
                  srcs={sizes.map(({ selector }) => selector)}
                  alt=""
                  height={852}
                  active={active}
                  className="min-w-0 flex-1 xl:mb-16"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The same capture with each size chosen: only the active one is seen. */
function Swap({
  srcs,
  alt,
  height,
  active,
  className,
}: {
  srcs: string[];
  alt: string;
  height: number;
  active: number;
  className: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-card bg-(--client-bone) shadow-piece ${className}`}
    >
      {srcs.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={i ? "" : alt}
          width={1098}
          height={height}
          quality={90}
          sizes="(min-width: 1024px) 26rem, 92vw"
          data-active={i <= active}
          className="h-auto w-full opacity-0 transition-opacity duration-300 not-first:absolute not-first:inset-0 data-[active=true]:opacity-100 motion-reduce:transition-none"
        />
      ))}
    </div>
  );
}

/** The surface: a wave twice as wide as the window that slides half its width and starts over. */
function Wave({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 2400 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`absolute bottom-[calc(100%-1px)] left-0 h-3 w-[200%] fill-current lg:h-4 ${className}`}
    >
      <path d="M0 12 C100 0 200 0 300 12 S500 24 600 12 S800 0 900 12 S1100 24 1200 12 S1400 0 1500 12 S1700 24 1800 12 S2000 0 2100 12 S2300 24 2400 12 V24 H0 Z" />
    </svg>
  );
}
