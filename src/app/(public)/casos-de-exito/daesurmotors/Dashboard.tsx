"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Daesur case: the warning lamps of a car. As in a real one, they all light up when the ignition is
 * turned and then go out; after that they come on one by one, each with the page of the site that starts from that
 * symptom. It goes round once by itself and stops for good when touched. The dashboard is ours, not a feature of the
 * site; the phones are the real pages.
 */

export const LAMPS = [
  "brake",
  "engine",
  "battery",
  "gearbox",
  "heat",
  "oil",
] as const;
export type LampId = (typeof LAMPS)[number];

export type DashboardCopy = {
  title: string;
  body: string;
  /** Accessible name of the group of lamps. */
  panel: string;
  lamps: Record<
    LampId,
    { name: string; title: string; body: string; alt: string }
  >;
};

const CHECK_MS = 1300;
const TURN_MS = 2600;

/** Red is «stop», amber is «have it looked at», as on any dashboard. */
const TONE: Record<LampId, string> = {
  brake: "text-(--client-lamp-red)",
  engine: "text-(--client-lamp-amber)",
  battery: "text-(--client-lamp-red)",
  gearbox: "text-(--client-lamp-amber)",
  heat: "text-(--client-lamp-red)",
  oil: "text-(--client-lamp-red)",
};

const ALERT = (
  <>
    <path d="M32 16v10" />
    <path d="M32 32v.01" />
  </>
);

const ICON: Record<LampId, ReactNode> = {
  brake: (
    <>
      <circle cx="32" cy="24" r="14" />
      <path d="M13 9a22 22 0 0 0 0 30M51 9a22 22 0 0 1 0 30" />
      {ALERT}
    </>
  ),
  engine: (
    <path d="M22 15h6v-5m-6 0h18m-7 0v5h8l6 6h4v-4h5v17h-5v-5h-4v8H27l-6-6h-5v-7m0 0v-8h6zm0 0h-6m0-7v15" />
  ),
  battery: (
    <>
      <path d="M10 15h44v24H10zM16 15V9h9v6M39 15V9h9v6M17 26h8M39 26h8M43 22v8" />
    </>
  ),
  gearbox: (
    <>
      <circle cx="32" cy="24" r="14" />
      <circle cx="32" cy="24" r="18" strokeWidth="5" strokeDasharray="7.07" />
      {ALERT}
    </>
  ),
  heat: (
    <>
      <path d="M32 6v21M32 9h8M32 16h8M10 34c4-3 7-3 11 0M43 34c4-3 7-3 11 0M10 42c4-3 7-3 11 0s7 3 11 0 7-3 11 0 7 3 11 0" />
      <circle cx="32" cy="31" r="4" fill="currentColor" />
    </>
  ),
  oil: (
    <>
      <path d="M17 21h22l14-8 3 3-14 19H17zM28 21v-6m-6 0h12M17 24l-9-4v6l9 5" />
      <path d="M57 25c2 3 3 4.500 3 6a3 3 0 0 1-6 0c0-1.500 1-3 3-6z" />
    </>
  ),
};

export function Dashboard({ c, img }: { c: DashboardCopy; img: string }) {
  const still = useStill();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.35 });
  const [current, setCurrent] = useState(0);
  const [checking, setChecking] = useState(false);
  const [done, setDone] = useState(false);
  const ignited = useRef(false);
  const turns = useRef(0);

  useEffect(() => {
    if (!inView || done || still) {
      setChecking(false);
      return;
    }
    let turn: ReturnType<typeof setInterval> | undefined;
    const run = () => {
      turn = setInterval(() => {
        turns.current += 1;
        setCurrent(turns.current % LAMPS.length);
        if (turns.current >= LAMPS.length) setDone(true);
      }, TURN_MS);
    };
    if (ignited.current) {
      run();
      return () => clearInterval(turn);
    }
    ignited.current = true;
    setChecking(true);
    const check = setTimeout(() => {
      setChecking(false);
      run();
    }, CHECK_MS);
    return () => {
      clearTimeout(check);
      clearInterval(turn);
    };
  }, [inView, done, still]);

  const choose = (i: number) => {
    setDone(true);
    setCurrent(i);
  };
  const chosen = c.lamps[LAMPS[current] ?? "brake"];

  return (
    <Band className="overflow-hidden">
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div
        ref={stage}
        className="mt-12 grid items-center gap-10 md:mt-16 md:grid-cols-12 md:gap-8"
      >
        <div className="md:col-span-7">
          {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own borders and legend */}
          <div
            role="group"
            aria-label={c.panel}
            className="grid grid-cols-3 gap-y-6 rounded-card border border-white/10 bg-(--client-panel) px-2 py-8 md:gap-y-10 md:px-6 md:py-12"
          >
            {LAMPS.map((id, i) => {
              const on = checking || i === current;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={i === current}
                  onClick={() => choose(i)}
                  className={`group flex cursor-pointer flex-col items-center gap-2 rounded-card py-2 focus-visible:outline-2 focus-visible:outline-white ${on ? TONE[id] : "text-(--client-lamp-off) hover:text-(--client-lamp-hover)"}`}
                >
                  <span className="relative flex justify-center">
                    {/* The glow of a lit lamp on the plastic around it */}
                    <span
                      aria-hidden
                      className={`absolute -inset-6 bg-[radial-gradient(closest-side,currentColor,transparent)] transition-opacity duration-300 motion-reduce:transition-none ${on ? "opacity-25" : "opacity-0"}`}
                    />
                    <svg
                      aria-hidden
                      viewBox="0 0 64 48"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="relative h-14 w-auto transition-colors duration-200 motion-reduce:transition-none md:h-20"
                    >
                      <title>{c.lamps[id].name}</title>
                      {ICON[id]}
                    </svg>
                  </span>
                  <span
                    className={`relative text-caption md:text-small ${i === current ? "text-white" : "text-white/60"}`}
                  >
                    {c.lamps[id].name}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            aria-live={done ? "polite" : "off"}
            className="mt-6 min-h-24 max-md:text-center md:mt-8"
          >
            <h3 className="text-step-title">{chosen.title}</h3>
            <p className="mt-2 text-copy text-white/75">{chosen.body}</p>
          </div>
        </div>

        <div className="relative mx-auto aspect-[1170/1840] w-[82%] max-w-88 overflow-hidden rounded-card md:col-span-5 md:w-full">
          {LAMPS.map((id, i) => (
            <Image
              key={id}
              src={`${img}/page-${id}.webp`}
              alt={i === current ? c.lamps[id].alt : ""}
              aria-hidden={i !== current}
              fill
              quality={90}
              sizes="352px"
              className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </Band>
  );
}
