"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * The same page in both languages, one over the other. Nothing moves but the words: the second capture is uncovered by
 * a line that crosses the picture. It alternates while it is on screen, until somebody chooses a language.
 */

const EVERY = 3800;
const SWEEP =
  "duration-1200 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";
const LANGUAGES = [
  { id: "es", name: "Español" },
  { id: "en", name: "English" },
] as const;

export type TwoLanguagesCopy = { title: string; body: string; alt: string };

export function TwoLanguages({
  c,
  img,
}: {
  c: TwoLanguagesCopy;
  img: string;
}) {
  const picture = useRef<HTMLDivElement>(null);
  const visible = useInView(picture, { amount: 0.5 });
  const still = useStill();
  const [active, setActive] = useState<"es" | "en">("es");
  const [chosen, setChosen] = useState(false);
  const isEnglish = active === "en";

  useEffect(() => {
    if (!visible || chosen || still) return;
    const turn = setInterval(
      () => setActive((l) => (l === "es" ? "en" : "es")),
      EVERY
    );
    return () => clearInterval(turn);
  }, [visible, chosen, still]);

  return (
    <Band>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Heading title={c.title} body={c.body} className="max-w-2xl" />
        <div className="flex shrink-0 gap-1 self-start rounded-full bg-white/10 p-1 md:self-auto">
          {LANGUAGES.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              lang={id}
              aria-pressed={id === active}
              onClick={() => {
                setChosen(true);
                setActive(id);
              }}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-copy-sm transition-colors duration-500 ${id === active ? "bg-white text-ink" : "text-white hover:bg-white/10"}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={picture}
        className="relative mt-12 aspect-5/8 overflow-hidden rounded-card bg-(--client-rose) sm:aspect-8/5 md:mt-16"
      >
        {LANGUAGES.map(({ id }) => (
          <div
            key={id}
            style={
              id === "en"
                ? { clipPath: `inset(0 ${isEnglish ? 0 : 100}% 0 0)` }
                : undefined
            }
            className={`absolute inset-0 transition-[clip-path] ${SWEEP}`}
          >
            <Image
              src={`${img}/home-phone-${id}.webp`}
              alt={id === "es" ? c.alt : ""}
              fill
              quality={90}
              sizes="92vw"
              className="object-cover object-top sm:hidden"
            />
            <Image
              src={`${img}/home-${id}.webp`}
              alt={id === "es" ? c.alt : ""}
              fill
              quality={90}
              sizes="(min-width: 1280px) 80rem, 92vw"
              className="object-cover max-sm:hidden"
            />
          </div>
        ))}
        <div
          aria-hidden
          className={`absolute inset-y-0 -right-0.5 left-0 transition-transform ${SWEEP} ${isEnglish ? "translate-x-full" : "translate-x-0"}`}
        >
          <span className="absolute inset-y-0 right-full w-0.5 bg-white" />
        </div>
      </div>
    </Band>
  );
}
