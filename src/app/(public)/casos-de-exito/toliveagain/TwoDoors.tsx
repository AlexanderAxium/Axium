"use client";

import Image from "next/image";
import { useState } from "react";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/**
 * The signature of the case: the first screen of the site asks one thing, and each answer has its own way out. The two
 * screens stand one behind the other; the chosen one comes forward and the whole section takes its colour.
 */

const DOORS = ["give", "listen"] as const;
type Door = (typeof DOORS)[number];

const LOOK: Record<Door, { ground: string; rest: string }> = {
  give: { ground: "bg-(--client-rose)", rest: "-translate-x-2/5" },
  listen: { ground: "bg-(--client-sage)", rest: "translate-x-2/5" },
};

const EASE =
  "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export type TwoDoorsCopy = {
  title: string;
  body: string;
  doors: Record<Door, { label: string; text: string; alt: string }>;
};

export function TwoDoors({
  c,
  img,
  screens,
}: {
  c: TwoDoorsCopy;
  img: string;
  /** Language of the captures. */
  screens: "es" | "en";
}) {
  const [door, setDoor] = useState<Door>("give");

  return (
    <section
      data-nav-theme="light"
      className={`relative overflow-hidden pt-20 text-ink transition-colors md:pt-28 ${EASE} ${LOOK[door].ground}`}
    >
      <div className="container-section relative">
        <div className="content-section grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 lg:pb-28">
            <Aparece>
              <h2 className="titulo-seccion">{c.title}</h2>
              <p className="mt-5 max-w-xl text-lead text-ink/75">{c.body}</p>
            </Aparece>
            <div className="mt-10 md:mt-14">
              {DOORS.map((id) => {
                const isOpen = id === door;
                return (
                  <div key={id} className="border-ink/20 border-t">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`door-${id}`}
                      onClick={() => setDoor(id)}
                      className={`w-full cursor-pointer py-5 text-left text-step-title transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-55 hover:opacity-80"}`}
                    >
                      {c.doors[id].label}
                    </button>
                    <div
                      id={`door-${id}`}
                      className={`grid transition-[grid-template-rows,opacity] ${EASE} ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <p className="max-w-md overflow-hidden text-copy text-ink/85">
                        <span className="block pb-6">{c.doors[id].text}</span>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative mx-auto aspect-5/7 w-full max-w-80 self-end lg:col-span-5 lg:col-start-8 lg:max-w-96">
            {DOORS.map((id) => {
              const isOpen = id === door;
              return (
                <button
                  key={id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setDoor(id)}
                  className={`absolute inset-x-4 bottom-0 aspect-5/8 origin-bottom cursor-pointer overflow-hidden rounded-t-4xl bg-white shadow-piece transition-[translate,scale,opacity] ${EASE} ${isOpen ? "z-10" : `scale-85 opacity-70 ${LOOK[id].rest}`}`}
                >
                  <Image
                    src={`${img}/${id}-${screens}.webp`}
                    alt={c.doors[id].alt}
                    fill
                    quality={90}
                    sizes="24rem"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
