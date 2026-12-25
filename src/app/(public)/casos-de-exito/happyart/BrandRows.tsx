"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Happy Art case: each brand is a shelf in its own colour, and its real products slide along it with
 * the scroll, one shelf to each side. Photos of the store, December 2026.
 */

export const SHELVES = ["wood", "marie", "print", "floremi"] as const;
export type ShelfId = (typeof SHELVES)[number];

export type BrandRowsCopy = {
  title: string;
  body: string;
  shelves: Record<ShelfId, { name: string; body: string; alt: string }>;
};

const LOOK: Record<ShelfId, string> = {
  wood: "bg-(--client-wood) text-white",
  marie: "bg-(--client-cream) text-ink",
  print: "bg-(--client-print) text-white",
  floremi: "bg-(--client-leaf) text-white",
};
const PHOTOS = [1, 2, 3, 4, 5, 6, 7];

function Shelf({
  id,
  back,
  c,
  img,
}: {
  id: ShelfId;
  /** Slides to the right instead of to the left. */
  back: boolean;
  c: BrandRowsCopy["shelves"][ShelfId];
  img: string;
}) {
  const still = useStill();
  const row = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: row,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    back ? ["-34%", "0%"] : ["0%", "-34%"]
  );

  return (
    <li ref={row} className={`overflow-hidden ${LOOK[id]}`}>
      <div className="container-section">
        <div className="content-section grid gap-6 py-8 md:grid-cols-12 md:items-center md:py-6">
          <div className="md:col-span-3">
            <h3 className="titulo-seccion">{c.name}</h3>
            <p className="mt-2 text-copy">{c.body}</p>
          </div>
          <div
            role="img"
            aria-label={c.alt}
            className="-mx-(--sangria) overflow-hidden md:col-span-9 md:ml-0 md:rounded-l-card"
          >
            <motion.div
              style={{ x: still ? 0 : x }}
              className="flex w-max gap-3 max-md:px-(--sangria) md:gap-4"
            >
              {PHOTOS.map((n) => (
                <Image
                  key={n}
                  src={`${img}/${id}-${n}.webp`}
                  alt=""
                  width={560}
                  height={560}
                  sizes="(min-width: 768px) 256px, 176px"
                  className="size-44 rounded-card object-cover md:size-64"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function BrandRows({ c, img }: { c: BrandRowsCopy; img: string }) {
  return (
    <section
      data-nav-theme="light"
      className="bg-(--client-paper) pt-20 text-ink md:pt-28"
    >
      <div className="container-section">
        <div className="content-section">
          <Heading
            tone="light"
            title={c.title}
            body={c.body}
            className="max-w-2xl"
          />
        </div>
      </div>
      <ul className="mt-12 md:mt-16">
        {SHELVES.map((id, i) => (
          <Shelf
            key={id}
            id={id}
            back={i % 2 === 1}
            c={c.shelves[id]}
            img={img}
          />
        ))}
      </ul>
    </section>
  );
}
