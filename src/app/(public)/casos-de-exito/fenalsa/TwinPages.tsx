"use client";

import {
  type MotionValue,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Tile } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

export type TwinCopy = { title: string; body: string; alt: string };

/** Real captures of a page of the site on a phone: two stretches that slide in opposite directions. */
function Stretches({
  name,
  alt,
  img,
  up,
  down,
}: {
  name: "kitchen" | "cleaning";
  alt: string;
  img: string;
  up: MotionValue<string>;
  down: MotionValue<string>;
}) {
  const columns = [
    { key: "a", y: up, className: "" },
    { key: "b", y: down, className: "max-lg:hidden" },
  ];
  return (
    <div className="mt-auto flex h-112 justify-center gap-4 overflow-hidden px-6 md:h-136 md:px-10 lg:gap-6">
      {columns.map(({ key, y, className }, i) => (
        <motion.div
          key={key}
          style={{ y }}
          className={`relative aspect-[780/3400] h-max w-full max-w-72 overflow-hidden rounded-3xl shadow-piece ${className}`}
        >
          <Image
            src={`${img}/${name}-${key}.webp`}
            alt={i ? "" : alt}
            fill
            unoptimized
            sizes="18rem"
            className="object-cover"
          />
        </motion.div>
      ))}
    </div>
  );
}

export function TwinPages({
  kitchen,
  cleaning,
  img,
}: {
  kitchen: TwinCopy;
  cleaning: TwinCopy;
  img: string;
}) {
  const row = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({
    target: row,
    offset: ["start end", "end start"],
  });
  const up = useTransform(
    scrollYProgress,
    [0, 1],
    still ? ["0%", "0%"] : ["0%", "-42%"]
  );
  const down = useTransform(
    scrollYProgress,
    [0, 1],
    still ? ["-8%", "-8%"] : ["-46%", "-4%"]
  );
  return (
    <div
      ref={row}
      className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-6"
    >
      <Tile
        title={kitchen.title}
        body={kitchen.body}
        soft="text-ink/80"
        className="bg-(--client-green)"
      >
        <Stretches
          name="kitchen"
          alt={kitchen.alt}
          img={img}
          up={up}
          down={down}
        />
      </Tile>
      <Tile
        title={cleaning.title}
        body={cleaning.body}
        soft="text-white/80"
        className="bg-(--client-blue) text-white"
      >
        <Stretches
          name="cleaning"
          alt={cleaning.alt}
          img={img}
          up={up}
          down={down}
        />
      </Tile>
    </div>
  );
}
