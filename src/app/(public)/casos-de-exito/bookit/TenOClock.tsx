"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Heading } from "~/components/axium/case-producto/case-band";
import { Aparece } from "~/components/axium/case-producto/case-producto";

/** How far down the window a picture must be for the clock to count it as reached. */
const REACHED_AT = 0.6;

export type HourStep = {
  /** The same in every language: the list must survive a change of language. */
  id: string;
  title: string;
  body: string;
  /** What the hour is once this step has happened («Reservado por Mariana»). */
  state: string;
  /** The box of the picture: its proportion on a phone and on a computer. */
  frame: string;
  picture: ReactNode;
};

/**
 * One hour of the calendar, followed from the phone of the client to the cash book. The clock stays while the
 * four pictures go by and its colon lights up when somebody books, like the dot of the «it» in the logo.
 * On a phone the clock opens the section and a small copy of it stays at the bottom of the window.
 */
export function TenOClock({
  title,
  body,
  date,
  free,
  steps,
}: {
  title: string;
  body: string;
  date: string;
  /** The state before anything happens («Libre»). */
  free: string;
  steps: HourStep[];
}) {
  const list = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const count = () =>
      setReached(
        items.filter(
          (el) =>
            el.getBoundingClientRect().top < window.innerHeight * REACHED_AT
        ).length
      );
    // It only fires when a picture crosses that line, in either direction
    const line = new IntersectionObserver(count, {
      rootMargin: `0px 0px -${Math.round((1 - REACHED_AT) * 100)}% 0px`,
    });
    for (const el of items) line.observe(el);
    return () => line.disconnect();
  }, []);

  const states = [free, ...steps.map((s) => s.state)];
  const booked = reached > 0;

  return (
    <section data-nav-theme="dark" className="relative pb-20 md:pb-28">
      <div className="container-section">
        <div className="content-section grid gap-x-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* On a short window the top of the column hides first: the clock is what must stay */}
            <div className="flex flex-col gap-14 lg:sticky lg:top-[min(0px,calc(100svh-43rem))] lg:min-h-svh lg:justify-between lg:pt-28 lg:pb-16">
              <Heading title={title} body={body} className="max-w-md" />
              {/* The captions of the pictures say the same in words */}
              <div aria-hidden="true">
                <Clock booked={booked} className="text-clock" />
                <p className="mt-8 text-copy text-white/70">{date}</p>
                <States
                  states={states}
                  active={reached}
                  className="mt-1 text-step-title"
                />
              </div>
            </div>
          </div>
          <div className="mt-14 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <ol
              ref={list}
              className="flex flex-col gap-16 lg:gap-[18svh] lg:pt-[22svh] lg:pb-[14svh]"
            >
              {steps.map((step, i) => (
                <li key={step.id}>
                  <Aparece>
                    <figure>
                      <div
                        className={`relative overflow-hidden rounded-card bg-white/5 ${step.frame}`}
                      >
                        {step.picture}
                      </div>
                      <figcaption className="mt-4 flex gap-3 pr-4">
                        <span className="text-copy tabular-nums text-white/60">
                          {i + 1}
                        </span>
                        <span className="block">
                          <span className="block text-copy font-medium">
                            {step.title}
                          </span>
                          <span className="block text-copy-sm text-white/70">
                            {step.body}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </Aparece>
                </li>
              ))}
            </ol>
            {/* Its right margin leaves room for the floating WhatsApp button */}
            <div
              aria-hidden="true"
              className="sticky bottom-4 z-10 mt-10 mr-18 flex min-h-14 max-w-96 items-center gap-4 rounded-full bg-(--client-deep) px-5 shadow-piece ring-1 ring-white/20 lg:hidden"
            >
              <Clock booked={booked} className="text-card-title" />
              <States
                states={states}
                active={reached}
                className="grow text-copy-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 10:00, with the colon drawn as two dots so that the top one can light up. */
function Clock({ booked, className }: { booked: boolean; className: string }) {
  const dot = "block size-[0.17em] rounded-full";
  return (
    <span
      data-booked={booked}
      className={`group/clock flex items-center ${className}`}
    >
      10
      <span className="flex h-[0.5em] w-[0.36em] flex-col items-center justify-between">
        <span
          className={`${dot} bg-white transition-[background-color,scale] duration-500 ease-out group-data-[booked=true]/clock:scale-130 group-data-[booked=true]/clock:bg-(--client-sprout) motion-reduce:transition-none`}
        />
        <span className={`${dot} bg-white`} />
      </span>
      00
    </span>
  );
}

/** All the states share one box: only the active one is seen. */
function States({
  states,
  active,
  className,
}: {
  states: string[];
  active: number;
  className: string;
}) {
  return (
    <span className={`grid items-center ${className}`}>
      {states.map((state, i) => (
        <span
          key={state}
          data-active={i === active}
          style={
            { "--shift": i < active ? "-0.4em" : "0.4em" } as CSSProperties
          }
          className="col-start-1 row-start-1 translate-y-(--shift) opacity-0 transition-[opacity,translate] duration-200 ease-out data-[active=true]:translate-y-0 data-[active=true]:opacity-100 data-[active=true]:delay-150 data-[active=true]:duration-400 motion-reduce:transition-none"
        >
          {state}
        </span>
      ))}
    </span>
  );
}
