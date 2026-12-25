"use client";

import { useInView } from "motion/react";
import Image from "next/image";
import { type CSSProperties, useRef } from "react";
import { Heading } from "~/components/axium/case-producto/case-band";

/**
 * The signature of the budgeting case: a line that crosses the window is what was planned for the month, and
 * each month hangs under it (spent less) or rises over it (spent more). The figures are the ones of the screen
 * «Mes a mes» of the demo database: what is left or missing against the same plan every month.
 */

export type YearCopy = {
  title: string;
  body: string;
  /** On the line: what it is, and its amount. */
  line: string;
  less: string;
  more: string;
  /** What happens in the month that crosses the line. */
  alert: { text: string; alt: string };
  months: string[];
  /** Read aloud instead of the drawing. */
  summary: string;
};

/** Thousands of soles against the plan of each month; the last three have not happened yet. */
const AGAINST_PLAN = [-64, -23, -32, -33, -20, 15, -61, -4, 136];
const FAR = Math.max(...AGAINST_PLAN.map(Math.abs));

export function YearLine({ c, alert }: { c: YearCopy; alert: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.45 });
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-(--client-deep) py-20 text-white md:py-28"
    >
      <div className="container-section relative">
        <div className="content-section">
          <Heading title={c.title} body={c.body} className="max-w-2xl" />
          <div
            ref={ref}
            data-seen={seen}
            className="group relative mt-14 md:mt-20"
          >
            <p className="sr-only">{c.summary}</p>
            <div aria-hidden="true">
              <div className="relative grid h-96 grid-cols-12 gap-x-1 md:h-120 md:gap-x-4">
                <div className="absolute top-3/5 left-1/2 h-px w-screen -translate-x-1/2 origin-left scale-x-0 bg-white/70 transition-transform duration-1000 ease-out group-data-[seen=true]:scale-x-100 motion-reduce:transition-none" />
                <p className="absolute bottom-2/5 left-0 mb-3 max-w-52 text-caption text-white/75 md:max-w-none md:text-copy-sm">
                  {c.line}
                </p>
                {c.months.map((month, i) => {
                  const value = AGAINST_PLAN[i];
                  const over = (value ?? 0) > 0;
                  return (
                    <div
                      key={month}
                      className="relative"
                      style={
                        {
                          "--size": `${(Math.abs(value ?? 0) / FAR) * 100}%`,
                          "--wait": `${300 + i * 110}ms`,
                        } as CSSProperties
                      }
                    >
                      {value === undefined ? (
                        <span className="absolute inset-x-0 top-3/5 mx-auto h-2 w-px bg-white/40" />
                      ) : (
                        <span
                          className={`absolute inset-x-0 ${over ? "bottom-2/5 h-[calc(var(--size)*0.52)] origin-bottom rounded-t-md bg-(--client-alert)" : "top-3/5 h-[calc(var(--size)*0.52)] origin-top rounded-b-md bg-(--client-sky)"} scale-y-0 transition-transform delay-(--wait) duration-700 ease-out group-data-[seen=true]:scale-y-100 motion-reduce:transition-none`}
                        />
                      )}
                      {value === undefined ? null : (
                        <span
                          className={`absolute inset-x-0 text-center text-caption whitespace-nowrap tabular-nums opacity-0 transition-opacity delay-[calc(var(--wait)+500ms)] duration-500 group-data-[seen=true]:opacity-100 motion-reduce:transition-none md:text-copy-sm ${over ? "bottom-[calc(40%+var(--size)*0.52+0.4rem)] font-medium" : "top-[calc(60%+var(--size)*0.52+0.4rem)] text-white/75"} ${Math.abs(value) === FAR ? "" : "max-md:hidden"}`}
                        >
                          {over ? "+" : "−"}
                          {Math.abs(value)}
                        </span>
                      )}
                      <span className="absolute inset-x-0 bottom-0 text-center text-caption text-white/70 md:text-copy-sm">
                        <span className="md:hidden">{month.slice(0, 1)}</span>
                        <span className="max-md:hidden">{month}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-copy-sm text-white/75">
                <li className="flex items-center gap-3">
                  <span className="size-3 rounded-sm bg-(--client-sky)" />
                  {c.less}
                </li>
                <li className="flex items-center gap-3">
                  <span className="size-3 rounded-sm bg-(--client-alert)" />
                  {c.more}
                </li>
              </ul>
            </div>
            {/* The free space of the months to come is where the system answers */}
            <figure className="mt-10 max-w-md translate-y-4 opacity-0 transition-[opacity,translate] delay-[1500ms] duration-700 ease-out group-data-[seen=true]:translate-y-0 group-data-[seen=true]:opacity-100 motion-reduce:transition-none xl:absolute xl:-top-12 xl:right-0 xl:mt-0 xl:w-[23.5%]">
              <Image
                src={alert}
                alt={c.alert.alt}
                width={1002}
                height={591}
                quality={90}
                sizes="(min-width: 1024px) 24rem, 92vw"
                className="h-auto w-full rounded-card shadow-piece"
              />
              <figcaption className="mt-4 text-copy text-white/85">
                {c.alert.text}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
