"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { Heading } from "~/components/axium/case-producto/case-band";
import {
  States,
  useReached,
} from "~/components/axium/case-producto/case-follow";
import { Aparece } from "~/components/axium/case-producto/case-producto";

export type PairStep = {
  /** The same in every language: the list must survive a change of language. */
  id: string;
  title: string;
  body: string;
  /** What has just happened («Vendido en la web, 4:18 p. m.»). */
  state: string;
  /** The box of the picture. */
  frame: string;
  picture: ReactNode;
};

/** Pairs of the size before the first sale; each of the first two steps sells one. */
const PAIRS = 18;
const SALES = 2;

/** Where each pair is. The sold ones stay solid until they are under the picture of the side that bought them. */
function pose(pair: number, sold: number) {
  if (pair === sold) return "-translate-x-1/2 delay-200";
  if (pair > sold) return "-translate-x-1/2 translate-y-6 scale-90 opacity-0";
  const side = pair === 0 ? "-translate-x-[165%]" : "translate-x-[65%]";
  return `${side} opacity-0 [transition-delay:0ms,0ms,320ms] [transition-duration:700ms,700ms,280ms]`;
}

/**
 * One size of one shoe, sold twice. The number of pairs stays in the middle; what happens online comes in on its
 * left and what happens in the store on its right, and each sold pair leaves towards the side that bought it.
 * On a phone the number opens the section and a small copy of it stays at the bottom of the window.
 */
export function OnePair({
  title,
  body,
  start,
  shoe,
  steps,
  children,
}: {
  title: string;
  body: string;
  /** The line under the number before anything happens. */
  start: string;
  shoe: string;
  steps: PairStep[];
  /** What closes the section, once everything has happened. */
  children: ReactNode;
}) {
  const [list, reached] = useReached();
  const states = [start, ...steps.map((s) => s.state)];
  const sold = Math.min(reached, SALES);

  return (
    <section
      data-nav-theme="light"
      className="relative overflow-x-clip bg-(--client-paper) py-20 text-ink md:py-28"
    >
      <div className="container-section">
        <div className="content-section">
          <Heading
            tone="light"
            title={title}
            body={body}
            className="max-w-2xl"
          />
          <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-x-6">
            {/* The captions of the pictures say the same in words */}
            <div
              aria-hidden="true"
              className="flex flex-col items-center justify-center py-6 text-center lg:sticky lg:top-0 lg:col-span-4 lg:col-start-5 lg:row-start-1 lg:h-svh lg:self-start lg:py-0"
            >
              <div className="relative">
                <Pairs
                  sold={sold}
                  className="text-stock text-(--client-blue)"
                />
                {Array.from({ length: SALES + 1 }, (_, i) => (
                  <Image
                    // biome-ignore lint/suspicious/noArrayIndexKey: the pairs never change places
                    key={i}
                    src={shoe}
                    alt=""
                    width={1200}
                    height={746}
                    quality={90}
                    sizes="(min-width: 1024px) 32vw, 78vw"
                    className={`absolute -bottom-[34%] left-1/2 w-[92%] max-w-none transition-[translate,scale,opacity] duration-700 ease-out motion-reduce:transition-none ${pose(i, sold)}`}
                  />
                ))}
              </div>
              <States
                states={states}
                active={reached}
                className="mt-24 text-card-title lg:mt-36"
              />
            </div>
            <ol
              ref={list}
              className="relative z-10 mt-14 flex flex-col gap-16 lg:col-span-full lg:row-start-1 lg:mt-0 lg:gap-[12svh] lg:pt-[70svh] lg:pb-[22svh]"
            >
              {steps.map((step, i) => (
                <li
                  key={step.id}
                  className={`lg:w-[calc((100%-4.5rem)/3.2)] ${i % 2 ? "lg:self-end" : ""}`}
                >
                  <Aparece>
                    <figure>
                      <div
                        className={`relative overflow-hidden rounded-card ${step.frame}`}
                      >
                        {step.picture}
                      </div>
                      <figcaption className="mt-4 pr-4">
                        <span className="block text-copy font-medium">
                          {step.title}
                        </span>
                        <span className="block text-copy-sm text-ink/75">
                          {step.body}
                        </span>
                      </figcaption>
                    </figure>
                  </Aparece>
                </li>
              ))}
            </ol>
          </div>
          {/* Its right margin leaves room for the floating WhatsApp button */}
          <div
            aria-hidden="true"
            data-shown={reached > 0}
            className="sticky bottom-4 z-20 mt-10 mr-18 flex min-h-14 max-w-96 items-center gap-3 rounded-full bg-white px-5 opacity-0 shadow-piece ring-1 ring-ink/10 transition-opacity duration-300 data-[shown=true]:opacity-100 lg:hidden"
          >
            <Pairs
              sold={sold}
              className="text-card-title text-(--client-blue)"
            />
            <States
              states={states}
              active={reached}
              className="grow text-copy-sm"
            />
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

/** The number of pairs. Only its last figure changes: it rolls down, like the counter of a till. */
function Pairs({ sold, className }: { sold: number; className: string }) {
  return (
    <span className={`flex justify-center overflow-hidden ${className}`}>
      <span>{Math.floor(PAIRS / 10)}</span>
      <span className="grid">
        {Array.from({ length: SALES + 1 }, (_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: the figures never change places
            key={i}
            data-place={i === sold ? "here" : i > sold ? "next" : "past"}
            className="col-start-1 row-start-1 transition-[translate] duration-700 ease-out data-[place=next]:-translate-y-[120%] data-[place=past]:translate-y-[120%] motion-reduce:transition-none"
          >
            {(PAIRS - i) % 10}
          </span>
        ))}
      </span>
    </span>
  );
}
