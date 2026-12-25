"use client";

import {
  type MotionValue,
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Sportt case: a racket that opens into the three products the shop sells. It enters assembled and,
 * as the page goes down, each rubber leaves to its side with the number of its shelf. Nothing is pinned.
 *
 * The three pictures share one canvas (717 × 1200), so they fit exactly when they are stacked.
 */

export type PartId = "smooth" | "blade" | "pips";

export type RacketBuildCopy = {
  title: string;
  body: string;
  parts: Record<
    PartId,
    { count: string; title: string; body: string; alt: string }
  >;
};

/** `side`: how many columns away from the blade. */
const PARTS: { id: PartId; side: number; layer: string }[] = [
  { id: "smooth", side: -1, layer: "z-30" },
  { id: "blade", side: 0, layer: "z-20" },
  { id: "pips", side: 1, layer: "z-10" },
];

function Part({
  side,
  open,
  src,
  alt,
}: {
  side: number;
  open: MotionValue<number>;
  src: string;
  alt: string;
}) {
  const x = useTransform(
    open,
    (v) => `calc(${-side * (1 - v)} * (100% + var(--gap)))`
  );
  const rotate = useTransform(open, (v) => side * v * 5);
  return (
    <motion.div style={{ x, rotate }} className="will-change-transform">
      <Image
        src={src}
        alt={alt}
        width={717}
        height={1200}
        quality={90}
        sizes="(min-width: 1024px) 320px, 32vw"
        className="h-auto w-full drop-shadow-xl"
      />
    </motion.div>
  );
}

export function RacketBuild({ c, img }: { c: RacketBuildCopy; img: string }) {
  const still = useStill();
  const stage = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start 0.66", "start 0.26"],
  });
  const opening = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opened = useMotionValue(1);
  const open = still ? opened : opening;
  const label = useTransform(open, [0.55, 1], [0, 1]);

  return (
    <Band tone="light" className="overflow-hidden bg-(--client-mist)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <ul
        ref={stage}
        className="mx-auto mt-14 grid max-w-5xl grid-cols-3 gap-(--gap) [--gap:0.5rem] md:mt-20 md:[--gap:2rem]"
      >
        {PARTS.map(({ id, side, layer }) => (
          <li key={id} className={`relative ${layer}`}>
            <Part
              side={side}
              open={open}
              src={`${img}/part-${id}.webp`}
              alt={c.parts[id].alt}
            />
            {/* A rubber has no handle: its label uses that empty space */}
            <motion.div
              style={{ opacity: label }}
              className={`relative mt-4 text-center md:mt-6 ${side === 0 ? "" : "md:-mt-24 lg:-mt-40"}`}
            >
              <p className="text-metric text-(--client-pink)">
                {c.parts[id].count}
              </p>
              <h3 className="mt-1 text-copy font-medium md:mt-2">
                {c.parts[id].title}
              </h3>
              <p className="mx-auto mt-1 max-w-56 text-copy-sm text-ink/70 max-md:hidden">
                {c.parts[id].body}
              </p>
            </motion.div>
          </li>
        ))}
      </ul>
    </Band>
  );
}
