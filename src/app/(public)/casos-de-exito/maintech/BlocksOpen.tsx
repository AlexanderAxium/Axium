"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the page: the symbol of MainTech is six blocks, and the blocks are windows. While the section
 * is pinned they let the plant show through, grow until they tile the screen and close their gaps, and the logo
 * lands on the whole picture.
 *
 * One single picture with one `clip-path`: the six rectangles go in the same polygon, joined by edges without
 * area, so the browser clips one layer per frame instead of six.
 */

type Rect = [left: number, top: number, right: number, bottom: number];

/** The blocks in the drawing of the logo (524 x 531), and the tile of the screen (0 to 1) that each one becomes. */
const SIDE = [524, 531] as const;
const BLOCKS: { id: string; from: Rect; to: Rect; color: string }[] = [
  {
    id: "pink",
    from: [0, 0, 283, 111],
    to: [0, 0, 0.62, 0.34],
    color: "bg-(--client-pink)",
  },
  {
    id: "cyan-top",
    from: [413, 0, 524, 208],
    to: [0.62, 0, 1, 0.34],
    color: "bg-(--client-cyan)",
  },
  {
    id: "square",
    from: [0, 210, 110, 319],
    to: [0, 0.34, 0.3, 0.68],
    color: "bg-(--client-indigo)",
  },
  {
    id: "wide",
    from: [196, 207, 524, 319],
    to: [0.3, 0.34, 1, 0.68],
    color: "bg-(--client-indigo)",
  },
  {
    id: "low",
    from: [0, 420, 197, 531],
    to: [0, 0.68, 0.44, 1],
    color: "bg-(--client-indigo)",
  },
  {
    id: "cyan-low",
    from: [196, 319, 308, 531],
    to: [0.44, 0.68, 1, 1],
    color: "bg-(--client-cyan)",
  },
];

/** Progress of the section at which the colour goes, the blocks start to grow and they cover the screen. */
const OPEN = 0.12;
const GROW = 0.24;
const FULL = 0.78;

const stepAt = (v: number) => (v >= FULL ? 2 : v >= OPEN ? 1 : 0);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Box = { x: number; y: number; w: number; h: number; W: number; H: number };

/** The polygon of the six blocks at a moment of their growth, in px of the pinned screen. */
function shape(box: Box, grown: number) {
  const points: string[] = ["0px 0px"];
  for (const { from, to } of BLOCKS) {
    const start = [
      box.x + (from[0] / SIDE[0]) * box.w,
      box.y + (from[1] / SIDE[1]) * box.h,
      box.x + (from[2] / SIDE[0]) * box.w,
      box.y + (from[3] / SIDE[1]) * box.h,
    ];
    // Half a pixel more on each side at the end, so that no line of the background shows between two tiles
    const end = [
      to[0] * box.W - 0.5,
      to[1] * box.H - 0.5,
      to[2] * box.W + 0.5,
      to[3] * box.H + 0.5,
    ];
    const [l, t, r, b] = start.map((v, i) =>
      mix(v, end[i] ?? v, grown).toFixed(1)
    );
    points.push(
      `${l}px ${t}px`,
      `${r}px ${t}px`,
      `${r}px ${b}px`,
      `${l}px ${b}px`,
      `${l}px ${t}px`,
      "0px 0px"
    );
  }
  return `polygon(${points.join(",")})`;
}

export type BlocksCopy = {
  title: string;
  body: string;
  photoAlt: string;
  logoAlt: string;
};

export function BlocksOpen({
  c,
  photo,
  logo,
}: {
  c: BlocksCopy;
  photo: string;
  logo: string;
}) {
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const symbol = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [step, setStep] = useState(0);
  const still = useStill();
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  const measure = useCallback(() => {
    const s = screen.current?.getBoundingClientRect();
    const b = symbol.current?.getBoundingClientRect();
    if (!s || !b) return;
    setBox({
      x: b.left - s.left,
      y: b.top - s.top,
      w: b.width,
      h: b.height,
      W: s.width,
      H: s.height,
    });
  }, []);
  useEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    if (screen.current) watch.observe(screen.current);
    return () => watch.disconnect();
  }, [measure]);

  // Two states run by time (the colour of the blocks and the logo); only the growth follows the scroll
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(stepAt(v)));
  useEffect(() => setStep(stepAt(scrollYProgress.get())), [scrollYProgress]);

  const clipPath = useTransform(scrollYProgress, (v) => {
    if (!box) return "inset(50%)";
    const t = Math.min(1, Math.max(0, (v - GROW) / (FULL - GROW)));
    // Slow at both ends
    return shape(box, t * t * (3 - 2 * t));
  });
  const textOpacity = useTransform(
    scrollYProgress,
    [GROW, GROW + 0.14],
    [1, 0]
  );

  const picture = (
    <Image
      src={photo}
      alt={c.photoAlt}
      fill
      quality={90}
      sizes="100vw"
      className="object-cover"
    />
  );
  const mark = (
    <Image
      src={logo}
      alt={c.logoAlt}
      width={3168}
      height={648}
      unoptimized
      className="relative h-auto w-[min(70vw,34rem)]"
    />
  );

  return (
    <section
      ref={section}
      data-nav-theme={step === 2 && !still ? "dark" : "light"}
      // Only the top bar sees the dark colour: the white of the inner layer covers the section
      className={`relative text-ink transition-colors duration-150 ${still ? "" : "h-[320svh]"} ${step === 2 && !still ? "bg-(--client-ink)" : "bg-white"}`}
    >
      <div
        ref={screen}
        className={`relative overflow-clip bg-white ${still ? "py-20" : "sticky top-0 h-svh"}`}
      >
        <div className="container-section h-full">
          <div className="content-section grid h-full content-center items-center gap-12 pt-16 sm:grid-cols-2">
            <motion.div style={still ? undefined : { opacity: textOpacity }}>
              <h2 className="titulo-seccion max-w-md">{c.title}</h2>
              <p className="mt-5 max-w-md text-lead text-ink/75">{c.body}</p>
            </motion.div>
            <div
              ref={symbol}
              aria-hidden="true"
              className="relative mx-auto aspect-[524/531] h-[min(44svh,74vw)] sm:h-[min(58svh,38vw)]"
            >
              {BLOCKS.map(({ id, from, color }) => (
                <span
                  key={id}
                  className={`absolute transition-opacity ${color} ${step && !still ? "opacity-0 delay-500 duration-200" : "opacity-100 duration-0"}`}
                  style={{
                    left: `${(from[0] / SIDE[0]) * 100}%`,
                    top: `${(from[1] / SIDE[1]) * 100}%`,
                    width: `${((from[2] - from[0]) / SIDE[0]) * 100}%`,
                    height: `${((from[3] - from[1]) / SIDE[1]) * 100}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
        {still ? null : (
          <motion.div
            style={{ clipPath }}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${step ? "opacity-100" : "opacity-0"}`}
          >
            {picture}
            <div
              className={`absolute inset-0 grid place-items-center bg-(--client-ink)/45 transition-opacity duration-700 ease-out ${step === 2 ? "opacity-100" : "opacity-0"}`}
            >
              {mark}
            </div>
          </motion.div>
        )}
      </div>
      {still ? (
        <div className="relative grid aspect-3/2 place-items-center overflow-clip">
          {picture}
          <span className="absolute inset-0 bg-(--client-ink)/45" />
          {mark}
        </div>
      ) : null}
    </section>
  );
}
