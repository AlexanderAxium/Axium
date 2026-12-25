"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the page: one plate, two businesses. While the section is pinned an edge crosses the plate from
 * right to left: on the left it has just been served, on the right it has just been washed. The edge stops in the
 * middle, where both names can be read, and then goes on.
 *
 * Two layers with the same layout, one over the other; only the `clip-path` of the upper one follows the scroll.
 */

export type PlateCopy = {
  title: string;
  kitchen: { title: string; body: string; alt: string };
  cleaning: { title: string; body: string; alt: string };
};

/** Progress of the section, and how far from the left the edge is (%) at each point. */
const PROGRESS = [0.06, 0.38, 0.6, 0.94];
const EDGE = [100, 50, 50, 0];

function Side({
  c,
  side,
  src,
  className,
}: {
  c: PlateCopy;
  side: "kitchen" | "cleaning";
  src: string;
  className: string;
}) {
  const right = side === "cleaning";
  return (
    <div className={`absolute inset-0 ${className}`}>
      <div className="container-section h-full">
        <div className="content-section relative h-full">
          <p
            aria-hidden="true"
            className="absolute inset-x-0 top-24 text-center titulo-seccion md:top-28 landscape:max-lg:top-18"
          >
            {c.title}
          </p>
          <div
            className={`absolute bottom-24 w-1/2 md:bottom-28 landscape:max-lg:w-1/4 lg:top-1/2 lg:bottom-auto lg:w-1/4 lg:-translate-y-6 ${right ? "right-0 pl-4 text-right lg:pl-0" : "left-0 pr-4 lg:pr-0"}`}
          >
            <h3 className="text-step-title">{c[side].title}</h3>
            <p className="mt-2 text-copy">{c[side].body}</p>
          </div>
        </div>
      </div>
      <div className="absolute top-[47%] left-1/2 aspect-square w-[min(80vw,42svh)] -translate-1/2 md:top-1/2 md:w-[min(56vw,66svh)] md:-translate-y-[44%] lg:w-[min(46vw,70svh)] landscape:max-lg:top-[64%] landscape:max-lg:w-[58svh] landscape:max-lg:-translate-y-1/2">
        <Image
          src={src}
          alt={c[side].alt}
          fill
          quality={90}
          sizes="(min-width: 1024px) 46vw, 84vw"
          className="object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
}

export function PlateSplit({ c, img }: { c: PlateCopy; img: string }) {
  const section = useRef<HTMLElement>(null);
  const still = useStill();
  const [washed, setWashed] = useState(false);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    PROGRESS,
    EDGE.map((v) => `inset(0 0 0 ${v}%)`)
  );
  useMotionValueEvent(scrollYProgress, "change", (v) => setWashed(v > 0.75));

  return (
    <section
      ref={section}
      // The top bar takes the background of the section, so it changes with the side that fills the screen
      data-nav-theme={washed && !still ? "dark" : "light"}
      className={`relative ${still ? "" : "h-[300svh]"} ${washed && !still ? "bg-(--client-blue)" : "bg-(--client-green)"}`}
    >
      <h2 className="sr-only">{c.title}</h2>
      <div className="sticky top-0 h-svh overflow-clip">
        <Side
          c={c}
          side="kitchen"
          src={`${img}/plate-served.webp`}
          className="bg-(--client-green) text-ink"
        />
        <motion.div
          style={{ clipPath: still ? "inset(0 0 0 50%)" : clipPath }}
          className="absolute inset-0"
        >
          <Side
            c={c}
            side="cleaning"
            src={`${img}/plate-empty.webp`}
            className="bg-(--client-blue) text-white"
          />
        </motion.div>
      </div>
    </section>
  );
}
