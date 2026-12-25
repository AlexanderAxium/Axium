"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Band, Heading } from "~/components/axium/case-producto/case-band";
import { useStill } from "~/hooks/useStill";

/**
 * Signature of the Q-Control case: the whole month in one bar. Each fixed expense bites its share and what is left is
 * the number the app gives. Same arithmetic as the app (checked against its summary on 2026-12-25): the week is the
 * month divided by 4.33, and the months to the goal are rounded up.
 */

export const EXPENSES = [
  "rent",
  "internet",
  "power",
  "water",
  "streaming",
  "insurance",
  "phone",
  "gym",
] as const;
export type ExpenseId = (typeof EXPENSES)[number];

export type MonthBarCopy = {
  title: string;
  body: string;
  income: string;
  /** Accessible name of the list of expenses. */
  pick: string;
  left: string;
  week: string;
  goal: string;
  /** With `{n}` where the number goes. */
  months: string;
  note: string;
  names: Record<ExpenseId, string>;
};

const INCOME = 3200;
const GOAL = 7000;
const WEEKS = 4.33;
const AMOUNT: Record<ExpenseId, number> = {
  rent: 1100,
  internet: 89,
  power: 49,
  water: 42,
  streaming: 45,
  insurance: 120,
  phone: 60,
  gym: 130,
};
const START: ExpenseId[] = ["rent", "internet", "power"];
const ENTER_MS = 550;

/** "S/ 1,962", with a space that never breaks. */
const soles = (n: number) =>
  `S/\u00a0${Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, ",")}`;

export function MonthBar({ c }: { c: MonthBarCopy }) {
  const still = useStill();
  const bar = useRef<HTMLDivElement>(null);
  const inView = useInView(bar, { amount: 0.5, once: true });
  const [chosen, setChosen] = useState<ExpenseId[]>(START);
  const [touched, setTouched] = useState(false);
  const played = useRef(false);

  // The month arrives whole and the three expenses come out of it one by one, once.
  useEffect(() => {
    if (played.current || touched) return;
    if (still) {
      setChosen(START);
      return;
    }
    if (!inView) {
      setChosen([]);
      return;
    }
    const timers = START.map((id, i) =>
      setTimeout(
        () => {
          setChosen(START.slice(0, i + 1));
          if (id === START.at(-1)) played.current = true;
        },
        ENTER_MS * (i + 1)
      )
    );
    return () => timers.forEach(clearTimeout);
  }, [inView, still, touched]);

  const toggle = (id: ExpenseId) => {
    setTouched(true);
    setChosen((now) =>
      now.includes(id) ? now.filter((e) => e !== id) : [...now, id]
    );
  };

  const left = INCOME - chosen.reduce((total, id) => total + AMOUNT[id], 0);

  return (
    <Band tone="light" className="bg-(--client-mist)">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <Heading
          tone="light"
          title={c.title}
          body={c.body}
          className="max-w-2xl lg:col-span-8"
        />
        <p className="text-copy text-ink/75 lg:col-span-4 lg:text-right">
          {c.income}{" "}
          <span className="font-semibold text-ink">{soles(INCOME)}</span>
        </p>
      </div>

      {/* Upright on phones, where a short bar would not leave room for the number */}
      <div
        ref={bar}
        className="mt-10 flex h-112 flex-col overflow-hidden rounded-card md:h-72 md:flex-row"
      >
        {EXPENSES.map((id) => {
          const on = chosen.includes(id);
          return (
            <div
              key={id}
              aria-hidden
              style={{ flexGrow: on ? AMOUNT[id] : 0 }}
              className={`min-h-0 min-w-0 basis-0 overflow-hidden border-(--client-mist) bg-(--client-deep) transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none ${on ? "border-b md:border-r md:border-b-0" : ""}`}
            >
              {id === "rent" && (
                <span className="block whitespace-nowrap p-5 text-copy text-white md:p-6">
                  {c.names.rent}
                  <span className="block text-white/75">
                    {soles(AMOUNT.rent)}
                  </span>
                </span>
              )}
            </div>
          );
        })}
        <div
          style={{ flexGrow: left }}
          className="flex min-h-0 min-w-0 basis-0 flex-col justify-end bg-(--client-violet) p-5 text-white transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none md:p-8"
        >
          <div aria-live={touched ? "polite" : "off"}>
            <p className="text-copy">{c.left}</p>
            <p className="mt-2 whitespace-nowrap text-metric tabular-nums">
              {soles(left)}
            </p>
          </div>
        </div>
      </div>

      <ul aria-label={c.pick} className="mt-6 flex flex-wrap gap-2">
        {EXPENSES.map((id) => {
          const on = chosen.includes(id);
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(id)}
                className={`min-h-11 cursor-pointer rounded-full border px-4 text-copy-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-(--client-violet) focus-visible:outline-offset-2 ${on ? "border-(--client-deep) bg-(--client-deep) text-white" : "border-ink/25 text-ink hover:border-(--client-violet)"}`}
              >
                {c.names[id]}{" "}
                <span className={on ? "text-white/75" : "text-ink/70"}>
                  {soles(AMOUNT[id])}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dl className="mt-10 grid gap-6 border-ink/15 border-t pt-6 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <dt className="text-copy text-ink/75">{c.week}</dt>
          <dd className="mt-1 text-step-title tabular-nums">
            {soles(left / WEEKS)}
          </dd>
        </div>
        <div className="lg:col-span-4">
          <dt className="text-copy text-ink/75">{c.goal}</dt>
          <dd className="mt-1 text-step-title tabular-nums">
            {c.months.replace("{n}", String(Math.ceil(GOAL / left)))}
          </dd>
        </div>
        <p className="text-ink/70 text-small sm:col-span-2 lg:col-span-4">
          {c.note}
        </p>
      </dl>
    </Band>
  );
}
