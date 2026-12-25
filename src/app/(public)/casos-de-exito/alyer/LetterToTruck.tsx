"use client";

import {
  type MotionValue,
  animate,
  motion,
  transform,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { States } from "~/components/axium/case-producto/case-follow";
import { useStill } from "~/hooks/useStill";

/**
 * The signature of the Alyer case: the letter A leans, is mirrored and becomes the two blocks of the symbol, and
 * those same blocks, corner by corner, stretch until they fit the stripes of the trailer.
 *
 * Every shape has the same nine corners, in the coordinates of the photo of the truck (1800 × 1272, of which the
 * picture shows from y = 160). The letters are the ones of the «justificación gráfica» of the manual and the
 * blocks were measured on the logo of the client.
 */

type Point = readonly [number, number];
type Shape = { corners: Point[]; radii: number[]; hole: Point[] };

const CENTER: Point = [825, 690];
/** The corner that is rounded takes three of the nine points: before, on and after the curve. */
const NO_CURVE = [0, 0, 0, 0, 0, 0, 0, 0, 0];

const place = (points: Point[], from: Point, scale: number): Point[] =>
  points.map(([x, y]) => [
    CENTER[0] + (x - from[0]) * scale,
    CENTER[1] + (y - from[1]) * scale,
  ]);
const mirror = (points: Point[]): Point[] =>
  points.map(([x, y]) => [CENTER[0] * 2 - x, y]);
/** The second block of the symbol is the first one turned half a circle. */
const turn = (points: Point[]): Point[] =>
  points.map(([x, y]) => [CENTER[0] * 2 - x, CENTER[1] * 2 - y]);
/** The points at a given distance of a corner, towards its neighbours. */
const curve = (corner: Point, before: Point, after: Point, size: number) => {
  const towards = (to: Point): Point => {
    const far = Math.hypot(to[0] - corner[0], to[1] - corner[1]);
    return [
      corner[0] + ((to[0] - corner[0]) * size) / far,
      corner[1] + ((to[1] - corner[1]) * size) / far,
    ];
  };
  return [towards(before), corner, towards(after)];
};

const letter: Shape = {
  corners: place(
    [
      [47, 13],
      [88, 13],
      [135, 142],
      [101, 142],
      [92, 121],
      [43, 121],
      [35, 142],
      [0, 142],
      [0, 142],
    ],
    [67.5, 77.5],
    4
  ),
  radii: NO_CURVE,
  hole: place(
    [
      [67, 53],
      [81, 94],
      [54, 94],
    ],
    [67.5, 77.5],
    4
  ),
};

const leaning: Shape = {
  corners: place(
    [
      [303, 14],
      [347, 14],
      [347, 135],
      [321, 135],
      [321, 107],
      [276, 107],
      [248, 135],
      [229, 135],
      [229, 126],
    ],
    [354.5, 74.5],
    2.75
  ),
  radii: NO_CURVE,
  hole: place(
    [
      [321, 61],
      [321, 80],
      [302, 80],
    ],
    [354.5, 74.5],
    2.75
  ),
};

const block: Shape = {
  corners: place(
    [
      [262, 0],
      [880, 0],
      ...curve([302, 572], [880, 0], [-8, 572], 75),
      ...curve([-8, 572], [302, 572], [402, 154], 16),
      [402, 154],
    ],
    [545.5, 394.5],
    0.64
  ),
  radii: [10, 12, 0, 55, 0, 0, 12, 0, 12],
  hole: place(
    [
      [430, 290],
      [430, 290],
      [430, 290],
    ],
    [545.5, 394.5],
    0.64
  ),
};

const flat = (at: Point): Point[] => [at, at, at];

const FIRST: Shape[] = [
  letter,
  leaning,
  block,
  {
    corners: [
      [586, 487],
      [829, 406],
      ...curve([546, 804], [829, 406], [414, 813], 42),
      ...curve([414, 813], [546, 804], [598, 510], 12),
      [598, 510],
    ],
    radii: [0, 0, 0, 34, 0, 0, 10, 0, 16],
    hole: flat([600, 640]),
  },
];

const SECOND: Shape[] = [
  // The letter is the same seen in a mirror: from here it only has to flip upside down
  { ...letter, corners: mirror(letter.corners), hole: mirror(letter.hole) },
  { ...leaning, corners: turn(leaning.corners), hole: turn(leaning.hole) },
  { ...block, corners: turn(block.corners), hole: turn(block.hole) },
  {
    corners: [
      [781, 864],
      [547, 871],
      ...curve([836, 478], [547, 871], [1020, 430], 58),
      [1020, 430],
      [1020, 430],
      [1020, 520],
      [759, 835],
    ],
    radii: [0, 0, 0, 48, 0, 0, 0, 0, 16],
    hole: flat([780, 650]),
  },
];

const LAST = FIRST.length - 1;
/** From which part of the scroll each state is the active one. */
const ACTIVE_FROM = [0, 0.2, 0.42, 0.66];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const at = (n: number) => n.toFixed(1);

/** The outline between two states, as a path: `t` is 0 for the letter and 3 for the truck. */
function outline(shapes: Shape[], t: number) {
  const from = shapes[Math.min(LAST, Math.floor(t))];
  const to = shapes[Math.min(LAST, Math.floor(t) + 1)];
  if (!from || !to) return "";
  const part = t - Math.floor(t);
  const between = (a: Point[], b: Point[]): Point[] =>
    a.map(([x, y], i) => [
      mix(x, b[i]?.[0] ?? x, part),
      mix(y, b[i]?.[1] ?? y, part),
    ]);
  const corners = between(from.corners, to.corners);
  const radii = from.radii.map((r, i) => mix(r, to.radii[i] ?? r, part));
  const count = corners.length;

  const steps = corners.map((corner, i) => {
    const r = radii[i] ?? 0;
    const cut = (j: number): Point => {
      const next = corners[j] ?? corner;
      const far = Math.hypot(next[0] - corner[0], next[1] - corner[1]);
      if (r === 0 || far === 0) return corner;
      const size = Math.min(r, (far * r) / (r + (radii[j] ?? 0))) / far;
      return [
        mix(corner[0], next[0], size),
        mix(corner[1], next[1], size),
      ] as const;
    };
    const [x1, y1] = cut((i + count - 1) % count);
    const [x2, y2] = cut((i + 1) % count);
    return `${i ? "L" : "M"}${at(x1)} ${at(y1)}Q${at(corner[0])} ${at(corner[1])} ${at(x2)} ${at(y2)}`;
  });
  const hole = between(from.hole, to.hole).map(
    ([x, y], i) => `${i ? "L" : "M"}${at(x)} ${at(y)}`
  );
  return `${steps.join("")}Z${hole.join("")}Z`;
}

function Block({
  t,
  shapes,
  colors,
}: {
  t: MotionValue<number>;
  shapes: Shape[];
  /** One per state. */
  colors: string[];
}) {
  const d = useTransform(t, (v) => outline(shapes, v));
  // The colour of the trailer arrives with the photo, not before: black would not be seen on black
  const fill = useTransform(t, [0, 1, 2, 2.55, 2.9], [
    colors[0],
    colors[0],
    colors[1],
    colors[1],
    colors[2],
  ] as string[]);
  return <motion.path d={d} fill={fill} fillRule="evenodd" />;
}

export function LetterToTruck({
  title,
  body,
  steps,
  photo,
  colors,
}: {
  title: string;
  body: string;
  /** What each of the four states is, in one sentence. */
  steps: [string, string, string, string];
  photo: { src: string; alt: string; note: string };
  /** Of each block: as a letter, as a symbol and on the trailer. */
  colors: { first: string[]; second: string[] };
}) {
  const ref = useRef<HTMLElement>(null);
  const still = useStill();
  const [active, setActive] = useState(0);
  const t = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.max(0, ACTIVE_FROM.filter((from) => p >= from).length - 1));
  });

  // The scroll chooses the state and the shape gets there by itself, so it never rests half made
  useEffect(() => {
    if (still) {
      t.set(active);
      return;
    }
    const far = Math.abs(active - t.get());
    const run = animate(t, active, {
      duration: active === LAST ? 1.3 : 0.5 + far * 0.4,
      ease: [0.65, 0, 0.2, 1],
    });
    return () => run.stop();
  }, [active, still, t]);

  const truck = useTransform(t, (v) => transform(v, [2.55, 2.9], [0, 1]));
  const blocks = useTransform(t, (v) => transform(v, [2.94, 3], [1, 0]));

  return (
    <section
      ref={ref}
      data-nav-theme="dark"
      className="relative h-[360svh] text-white"
    >
      <ol className="sr-only">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="sticky top-0 flex h-svh flex-col pt-20 pb-6 md:pt-24 md:pb-10">
        <div className="container-section flex min-h-0 grow flex-col">
          <div className="content-section flex min-h-0 grow flex-col gap-6 sm:max-lg:landscape:flex-row lg:gap-10">
            <div className="grid shrink-0 gap-5 sm:max-lg:landscape:w-64 sm:max-lg:landscape:content-center lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-6">
                <h2 className="titulo-seccion">{title}</h2>
                <p className="mt-3 max-w-lg text-copy text-white/75 md:mt-4">
                  {body}
                </p>
              </div>
              <div aria-hidden="true" className="lg:col-span-5 lg:col-start-8">
                <States
                  active={active}
                  states={steps}
                  className="items-end text-card-title"
                />
              </div>
            </div>
            <div className="relative [container-type:size] min-h-0 grow overflow-hidden rounded-card bg-(--client-coal)">
              {/* Covers the box like a photo would; the drawing shares its coordinates */}
              <div className="absolute top-2/5 left-2/5 aspect-[1800/1112] w-[max(100cqw,161.9cqh)] -translate-x-2/5 -translate-y-2/5">
                <motion.div
                  style={{ opacity: truck }}
                  className="absolute inset-0"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={90}
                    sizes="(min-width: 1024px) 92vw, 210vw"
                    className="object-cover"
                  />
                </motion.div>
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 160 1800 1112"
                  style={{ opacity: blocks }}
                  className="absolute inset-0 size-full"
                >
                  <title>{title}</title>
                  <Block t={t} shapes={FIRST} colors={colors.first} />
                  <Block t={t} shapes={SECOND} colors={colors.second} />
                </motion.svg>
              </div>
            </div>
            <motion.p
              style={{ opacity: truck }}
              className="shrink-0 pr-16 text-caption text-white/60 sm:max-lg:landscape:hidden"
            >
              {photo.note}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
