"use client";

import {
  motion,
  transform,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState, useSyncExternalStore } from "react";
import { Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Academia César Acosta case: a ball bounces from age to age, and the week lights up with the hours
 * of the group that plays at that age. Groups and hours are the ones of the live site (Master Cup, 2026-12-25).
 * With a mouse and room the scene stays on screen; on touch it follows the scroll while it passes by.
 */

type GroupId = "baby" | "kids" | "adults";

export type AgeToWeekCopy = {
  title: string;
  body: string;
  years: string;
  adults: string;
  groups: Record<GroupId, { name: string; body: string }>;
  days: string[];
  week: string;
  note: string;
};

const AGES = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
const LAST = AGES.length;
/** From 3 p.m. to 9 p.m., as in the timetable of the site. */
const HOURS = [3, 4, 5, 6, 7, 8, 9];
const WEEK: Record<GroupId, { hours: number[]; days: number }> = {
  baby: { hours: [3], days: 6 },
  kids: { hours: [4, 5], days: 5 },
  adults: { hours: [7, 8, 9], days: 5 },
};

/** Where each stop stands along the line: the jump to the adults is the long one. */
const place = (stop: number) =>
  transform(stop, [0, LAST - 1, LAST], [0, 74, 100]);
const groupAt = (stop: number): GroupId =>
  stop < 2 ? "baby" : stop < LAST ? "kids" : "adults";

const PIN =
  "(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(PIN);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const usePinned = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PIN).matches,
    () => false
  );

export function AgeToWeek({ c }: { c: AgeToWeekCopy }) {
  const still = useStill();
  const pinned = usePinned();
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);

  const held = useScroll({
    target: section,
    offset: ["start start", "end end"],
  }).scrollYProgress;
  const passing = useScroll({
    target: board,
    offset: ["start 0.62", "end 0.72"],
  }).scrollYProgress;
  // It rests a little on each group before it goes on
  const at = useTransform(() =>
    transform(
      pinned ? held.get() : passing.get(),
      [0, 0.06, 0.2, 0.3, 0.74, 0.88, 1],
      [0, 0, 1.3, 2, LAST - 1, LAST, LAST]
    )
  );
  const x = useTransform(() => `${place(at.get())}%`);
  const y = useTransform(() => {
    if (still) return 0;
    const height = at.get() > LAST - 1 ? 46 : 18;
    return -Math.abs(Math.sin(at.get() * Math.PI)) * height;
  });
  const roll = useTransform(() => (still ? 0 : at.get() * 140));
  useMotionValueEvent(at, "change", (v) => setStop(Math.round(v)));

  const group = groupAt(stop);
  const lit = WEEK[group];

  return (
    <section
      ref={section}
      data-nav-theme="dark"
      className="bg-(--client-navy) pin:h-[280svh]"
    >
      <div className="py-20 md:py-28 pin:sticky pin:top-0 pin:flex pin:h-svh pin:items-center pin:overflow-hidden pin:pt-24 pin:pb-10">
        <div className="container-section w-full">
          <div className="content-section">
            <Heading
              title={c.title}
              body={c.body}
              className="max-w-xl lg:hidden"
            />
            <div
              ref={board}
              className="grid gap-8 max-lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-6"
            >
              <div className="flex flex-col justify-between lg:col-span-5">
                <Heading
                  title={c.title}
                  body={c.body}
                  className="max-w-md max-lg:hidden"
                />
                <div className="lg:pt-6 lg:pb-1">
                  <p className="text-metric tabular-nums text-(--client-lime)">
                    {stop < LAST ? (
                      <>
                        {AGES[stop]}{" "}
                        <span className="text-step-title">{c.years}</span>
                      </>
                    ) : (
                      c.adults
                    )}
                  </p>
                  <h3 className="mt-5 text-step-title">
                    {c.groups[group].name}
                  </h3>
                  <p className="mt-2 max-w-sm text-copy text-white/75 max-sm:min-h-13">
                    {c.groups[group].body}
                  </p>
                </div>
              </div>

              {/* The week, drawn like a court seen from above */}
              <div className="lg:col-span-7">
                <div
                  role="img"
                  aria-label={c.week}
                  className="grid grid-cols-[2.75rem_repeat(6,1fr)] gap-y-px"
                >
                  <span />
                  {c.days.map((day) => (
                    <span
                      key={day}
                      className="pb-2 text-center text-caption text-white/75"
                    >
                      {day}
                    </span>
                  ))}
                  {HOURS.map((hour) => (
                    <Hour
                      key={hour}
                      hour={hour}
                      days={lit.hours.includes(hour) ? lit.days : 0}
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-12">
                <div aria-hidden className="relative mr-2 ml-3 pt-14">
                  <motion.div
                    style={{ x }}
                    className="pointer-events-none absolute inset-x-0 top-6"
                  >
                    <motion.svg
                      viewBox="0 0 32 32"
                      style={{ y, rotate: roll }}
                      className="-ml-4 size-8"
                    >
                      <title>{c.week}</title>
                      <circle
                        cx="16"
                        cy="16"
                        r="16"
                        fill="var(--client-lime)"
                      />
                      <path
                        d="M4 5.5C10 11 10 21 4 26.5M28 5.5C22 11 22 21 28 26.5"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                      />
                    </motion.svg>
                  </motion.div>
                  <div className="h-1 bg-white" />
                  <div className="relative h-9">
                    {[...AGES, c.adults].map((age, i) => (
                      <span
                        key={age}
                        style={{ left: `${place(i)}%` }}
                        className={`absolute top-3 text-caption tabular-nums transition-colors motion-reduce:transition-none ${i === LAST ? "-translate-x-full" : "-translate-x-1/2"} ${i === stop ? "font-semibold text-white" : "text-white/65"}`}
                      >
                        {age}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-caption text-white/65">{c.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hour({ hour, days }: { hour: number; days: number }) {
  return (
    <>
      <span className="self-center text-caption tabular-nums text-white/75">
        {hour} p.m.
      </span>
      {Array.from({ length: 6 }, (_, day) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: the six days never change place
          key={day}
          className="h-9 border border-white/25 bg-(--client-court) p-1 md:h-12 pin:h-[clamp(2.25rem,6svh,3.5rem)]"
        >
          <span
            style={{ transitionDelay: `${day * 35}ms` }}
            className={`block size-full bg-(--client-lime) transition duration-300 motion-reduce:transition-none ${day < days ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
          />
        </span>
      ))}
    </>
  );
}
