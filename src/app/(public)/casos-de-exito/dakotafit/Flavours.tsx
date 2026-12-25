"use client";

import Image from "next/image";
import { type CSSProperties, useState } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/**
 * The signature of the case: six flavours side by side, each one in the colour of its card in the shop. The open one
 * shows the real cut of the bar and what every layer is made of; the others wait as a slice of colour.
 *
 * Only `flex-grow` changes, so the pictures inside never scale while a panel opens: each one keeps the size of the open
 * panel and the panel uncovers it.
 */

const IDS = [
  "frutos-rojos",
  "lucuma",
  "cafe",
  "nutella",
  "mani",
  "almendra",
] as const;
type Id = (typeof IDS)[number];

/** Field and glow of each flavour, read from its card in the shop, and the text that is legible on them. */
const LOOK: Record<Id, { field: string; glow: string; text: string }> = {
  "frutos-rojos": {
    field: "rgb(103 17 48)",
    glow: "rgb(166 44 88)",
    text: "text-white",
  },
  lucuma: {
    field: "rgb(234 159 34)",
    glow: "rgb(249 201 72)",
    text: "text-ink",
  },
  cafe: {
    field: "rgb(214 112 44)",
    glow: "rgb(240 165 97)",
    text: "text-ink",
  },
  nutella: {
    field: "rgb(104 52 176)",
    glow: "rgb(140 86 210)",
    text: "text-white",
  },
  mani: {
    field: "rgb(70 161 230)",
    glow: "rgb(141 208 249)",
    text: "text-ink",
  },
  almendra: {
    field: "rgb(72 175 127)",
    glow: "rgb(145 221 178)",
    text: "text-ink",
  },
};

/** Share of the free space: the open panel takes six parts and each closed one takes one. */
const OPEN = 6;
/** Width of an open panel inside the row, with its five gaps of 0.5rem. */
const OPEN_WIDTH = {
  "--open": `calc((100cqw - 2.5rem) * ${OPEN / (OPEN + IDS.length - 1)})`,
} as CSSProperties;

const EASE =
  "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export type FlavoursCopy = {
  title: string;
  body: string;
  cutAlt: string;
  items: Record<Id, { name: string; layers: [string, string, string] }>;
};

export function Flavours({ c, img }: { c: FlavoursCopy; img: string }) {
  const [open, setOpen] = useState<Id>("frutos-rojos");

  return (
    <Band tone="light" className="bg-(--client-cream)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <Aparece className="mt-12 [container-type:inline-size] md:mt-16">
        <ul
          style={OPEN_WIDTH}
          className="flex h-222 flex-col gap-2 lg:h-160 lg:flex-row"
        >
          {IDS.map((id) => {
            const isOpen = id === open;
            const { name, layers } = c.items[id];
            const look = LOOK[id];
            return (
              <li
                key={id}
                style={
                  {
                    "--field": look.field,
                    flexGrow: isOpen ? OPEN : 1,
                    backgroundColor: look.field,
                    backgroundImage: `radial-gradient(circle at 50% 42%, ${look.glow}, ${look.field} 68%)`,
                  } as CSSProperties
                }
                className={`relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-card transition-[flex-grow] ${EASE} ${look.text}`}
              >
                {/* Closed: a slice of the card of the shop */}
                <div
                  className={`absolute top-1/2 left-1/2 aspect-32/45 w-full -translate-1/2 transition-opacity lg:h-full lg:w-auto ${EASE} ${isOpen ? "opacity-0" : "opacity-100"}`}
                >
                  <Image
                    src={`${img}/bar-${id}.webp`}
                    alt=""
                    fill
                    quality={90}
                    sizes="30rem"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden
                  className={`absolute top-0 left-0 h-full w-1/2 bg-linear-to-r from-(--field) to-transparent transition-opacity lg:h-1/4 lg:w-full lg:bg-linear-to-b ${EASE} ${isOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  aria-hidden
                  className={`absolute top-0 left-0 p-5 text-copy-sm font-medium transition-opacity lg:w-full lg:px-1 lg:text-center ${EASE} ${isOpen ? "opacity-0" : "opacity-100"}`}
                >
                  {name}
                </span>

                {/* Open: the cut and its layers, from top to bottom */}
                <div
                  id={`flavour-${id}`}
                  aria-hidden={!isOpen}
                  className={`absolute top-0 left-0 flex h-116 w-full flex-col p-5 transition-opacity md:p-8 lg:h-full lg:w-(--open) ${EASE} ${isOpen ? "opacity-100 delay-150" : "opacity-0"}`}
                >
                  <h3 className="text-step-title">{name}</h3>
                  <div className="relative my-4 min-h-0 flex-1 lg:my-6">
                    <Image
                      src={`${img}/cut-${id}.webp`}
                      alt={`${c.cutAlt} ${name}`}
                      fill
                      quality={90}
                      sizes="(min-width: 1024px) 42rem, 86vw"
                      className={`object-contain transition-transform ${EASE} ${isOpen ? "scale-100" : "scale-90"}`}
                    />
                  </div>
                  <ol className="grid lg:grid-cols-3 lg:gap-x-6">
                    {layers.map((layer) => (
                      <li
                        key={layer}
                        className="border-current/35 border-t py-2 text-copy-sm lg:pt-4"
                      >
                        {layer}
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`flavour-${id}`}
                  onClick={() => setOpen(id)}
                  onFocus={() => setOpen(id)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setOpen(id);
                  }}
                  className="absolute inset-0 cursor-pointer rounded-card focus-visible:outline-2 focus-visible:outline-current focus-visible:-outline-offset-4"
                >
                  <span className="sr-only">{name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Aparece>
    </Band>
  );
}
