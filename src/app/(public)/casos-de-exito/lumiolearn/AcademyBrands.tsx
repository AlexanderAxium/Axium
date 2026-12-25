"use client";

import { motion, useInView } from "motion/react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useStill } from "~/hooks/useStill";

const IMG = "/images/proyects/lumiolearn";

/** The three invented academies of the demo and the colour each one chose in its panel. */
const ACADEMIES = [
  { key: "norte", name: "Norte", color: "#C4532D" },
  { key: "compas", name: "Compás", color: "#2447C8" },
  { key: "raiz", name: "Raíz", color: "#2F6B3C" },
] as const;

export type AcademyKey = (typeof ACADEMIES)[number]["key"];

const EASE = [0.22, 1, 0.36, 1] as const;
/** How long each academy stays during the only automatic round. */
const TURN_MS = 2600;

/**
 * The same website with the brand of three academies. It goes round once by itself when it comes into view and
 * stays on the first one; any touch, focus or pointer stops it, and with reduced motion it never starts.
 */
export function AcademyBrands({
  label,
  alts,
}: {
  label: string;
  alts: Record<AcademyKey, string>;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const seen = useInView(stage, { amount: 0.5 });
  const reduce = useStill();
  const [active, setActive] = useState(0);
  const [turns, setTurns] = useState(0);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    if (!seen || stopped || reduce || turns >= ACADEMIES.length) return;
    const timer = setTimeout(() => {
      setActive((turns + 1) % ACADEMIES.length);
      setTurns(turns + 1);
    }, TURN_MS);
    return () => clearTimeout(timer);
  }, [seen, stopped, reduce, turns]);

  const stop = () => setStopped(true);
  const fade = { duration: reduce ? 0 : 0.6, ease: EASE };

  return (
    <div onPointerEnter={stop} onFocus={stop}>
      <fieldset className="flex flex-wrap gap-2 sm:gap-3">
        <legend className="sr-only">{label}</legend>
        {ACADEMIES.map((a, i) => (
          <button
            key={a.key}
            type="button"
            aria-pressed={active === i}
            onClick={() => {
              stop();
              setActive(i);
            }}
            className="flex min-h-12 items-center gap-2.5 rounded-full border border-ink/15 py-1.5 pr-4 pl-2 text-button sm:pr-5 transition-colors duration-300 hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className="grid size-8 place-items-center rounded-full bg-white">
              <Image
                src={`${IMG}/mark-${a.key}.png`}
                alt=""
                width={24}
                height={24}
                className="size-6 object-contain"
              />
            </span>
            {a.name}
          </button>
        ))}
      </fieldset>

      <div
        ref={stage}
        className="relative mt-6 h-136 overflow-hidden rounded-card sm:h-160 md:mt-8 lg:h-[min(46vw,42rem)]"
      >
        {ACADEMIES.map((a, i) => {
          const on = active === i;
          return (
            <motion.div
              key={a.key}
              aria-hidden={!on}
              initial={false}
              animate={{ opacity: on ? 1 : 0 }}
              // The one that leaves stays solid under the new one until it is covered
              transition={on ? fade : { duration: 0, delay: fade.duration }}
              style={{ "--academy": a.color } as CSSProperties}
              className={`absolute inset-0 bg-(--academy) ${on ? "z-10" : ""}`}
            >
              <motion.div
                initial={false}
                animate={{ y: on ? 0 : 32 }}
                transition={fade}
                className="absolute inset-0"
              >
                <Image
                  src={`${IMG}/web-${a.key}.webp`}
                  alt={alts[a.key]}
                  width={2000}
                  height={1250}
                  quality={90}
                  sizes="70vw"
                  className="absolute top-[11%] left-[6%] h-auto w-[74%] rounded-xl shadow-piece max-lg:hidden"
                />
                <Image
                  src={`${IMG}/phone-${a.key}.webp`}
                  alt={alts[a.key]}
                  width={1170}
                  height={2532}
                  quality={90}
                  sizes="(min-width: 1024px) 24vw, 20rem"
                  className="absolute top-10 left-1/2 h-auto w-72 -translate-x-1/2 rounded-4xl shadow-piece sm:w-80 lg:top-[22%] lg:right-[6%] lg:left-auto lg:w-[22%] lg:translate-x-0"
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
