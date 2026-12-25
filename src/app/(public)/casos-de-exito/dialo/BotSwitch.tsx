"use client";

import { Bot, Lock } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * The signature of the page: the switch «Bot en esta conversación» of Dialo, as wide as the screen. It is on at
 * night and the bot answers on its left; when the client asks for something a person has to decide, the ball rolls to
 * the other end, wipes what the bot wrote and uncovers the morning of Milagros.
 *
 * The scroll only picks one of the three moments; everything moves by CSS transitions with the same curve, so the
 * edge that wipes the texts travels exactly with the ball.
 */

type Moment = { title: string; body: string; state: string };

export type SwitchCopy = {
  label: string;
  moments: [Moment, Moment, Moment];
  ask: string;
  answer: string;
  askMore: string;
  handOff: string;
  noteTitle: string;
  note: string;
  person: string;
  reply: string;
};

/** Progress of the section at which the client asks for more and at which the bot switches itself off. */
const MORE = 0.26;
const OFF = 0.58;
const stepAt = (v: number) => (v >= OFF ? 2 : v >= MORE ? 1 : 0);

/** The ball and the two edges that follow it share time and curve. */
const ROLL =
  "duration-1100 ease-[cubic-bezier(0.62,0,0.2,1)] motion-reduce:transition-none";

function Line({
  who,
  show,
  delay = "",
  className = "",
  children,
}: {
  who: "client" | "client-day" | "bot" | "person" | "note";
  show: boolean;
  /** Only when it comes in: going back everything leaves at once. */
  delay?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const look = {
    client: "self-start rounded-bl-sm bg-white/15 text-white",
    "client-day": "self-start rounded-bl-sm bg-white/60 text-ink",
    bot: "self-end rounded-br-sm bg-(--client-cream) text-ink",
    person: "self-end rounded-br-sm bg-(--client-petrol) text-white",
    note: "self-center border border-ink/15 bg-(--client-note) text-ink",
  }[who];
  return (
    <p
      className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-card-copy transition duration-500 ease-out motion-reduce:transition-none lg:max-w-[72%] lg:px-5 lg:py-3 ${look} ${show ? `opacity-100 ${delay}` : "translate-y-3 opacity-0"} ${className}`}
    >
      {children}
    </p>
  );
}

export function BotSwitch({ c }: { c: SwitchCopy }) {
  const section = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(stepAt(v)));
  useEffect(() => setStep(stepAt(scrollYProgress.get())), [scrollYProgress]);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -45% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const off = step === 2;
  const day = `transition-[clip-path] ${ROLL} ${off ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_0_100%)]"}`;
  const flip = () => {
    const el = section.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const run = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + run * (off ? MORE + 0.08 : OFF + 0.12),
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={section}
      data-nav-theme={off ? "light" : "dark"}
      // Only the top bar sees this colour: the two layers inside cover the section
      className={`relative h-[340svh] transition-colors duration-150 ${off ? "bg-(--client-cream)" : "bg-(--client-night)"}`}
    >
      <div className="sticky top-0 h-svh overflow-clip bg-(--client-night)">
        {/* The day comes in from the right with the ball: mixing the two colours would go through grey */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 bg-(--client-cream) ${day}`}
        />
        <div className="container-section relative h-full">
          <div className="content-section flex h-full flex-col justify-center pt-16 max-lg:landscape:grid max-lg:landscape:grid-cols-2 max-lg:landscape:content-center max-lg:landscape:gap-x-8">
            <div className="grid">
              {c.moments.map(({ title, body }, i) => {
                const Title = i === 0 ? "h2" : "p";
                return (
                  <div
                    key={title}
                    className={`[grid-area:1/1] transition duration-500 motion-reduce:transition-none ${i === 2 ? "text-ink" : "text-white"} ${step === i ? `opacity-100 ${i === 2 ? "delay-700" : "delay-300"}` : "opacity-0"}`}
                  >
                    <Title className="titulo-seccion">{title}</Title>
                    <p className="mt-3 max-w-xl text-copy opacity-80 max-lg:portrait:[@media(max-height:700px)]:hidden">
                      {body}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="relative mt-6 max-lg:landscape:col-start-2 max-lg:landscape:row-span-2 max-lg:landscape:row-start-1 max-lg:landscape:mt-0 lg:mt-10 lg:aspect-13/5 lg:max-w-[calc((100svh-18rem)*2.6)] xl:aspect-3/1 xl:max-w-[calc((100svh-18rem)*3)]">
              <button
                type="button"
                role="switch"
                aria-checked={!off}
                aria-label={c.label}
                onClick={flip}
                className="relative block aspect-5/2 w-full max-lg:landscape:max-w-48 cursor-pointer rounded-full bg-(--client-petrol) lg:absolute lg:inset-0 lg:aspect-auto [--travel:163.04%] lg:[--travel:173.91%] xl:[--travel:217.39%]"
              >
                <span
                  className={`absolute inset-0 rounded-full bg-(--client-peach) ${day}`}
                />
                <span className="absolute inset-0 rounded-full shadow-(--client-track-shadow)" />
                <span
                  className={`absolute top-[4%] left-[1.6%] block aspect-square h-[92%] transition-transform lg:left-[1.54%] xl:left-[1.333%] ${ROLL} ${off ? "translate-x-0" : "translate-x-(--travel)"}`}
                >
                  {/* The light does not turn with the ball: only its face does */}
                  <span className="absolute inset-0 rounded-full bg-(image:--client-ball) shadow-(--client-ball-shadow)" />
                  <span
                    className={`absolute inset-0 grid place-items-center text-(--client-petrol) transition-transform ${ROLL} ${off ? "rotate-0" : "rotate-360"}`}
                  >
                    <Bot
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className={`size-[46%] transition-opacity duration-300 [grid-area:1/1] ${off ? "opacity-0 delay-200" : "opacity-100 delay-500"}`}
                    />
                    {/* Drawn, so that the initials grow with the ball */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 100"
                      className={`size-full fill-current transition-opacity duration-300 [grid-area:1/1] ${off ? "opacity-100 delay-500" : "opacity-0 delay-200"}`}
                    >
                      <text x="50" y="60" textAnchor="middle" fontSize="28">
                        MT
                      </text>
                    </svg>
                  </span>
                </span>
              </button>

              <div className="pointer-events-none mt-6 grid max-lg:landscape:mt-3 lg:absolute lg:inset-0 lg:mt-0">
                <div
                  className={`[grid-area:1/1] grid content-start transition-[clip-path] lg:w-[61.5%] lg:content-center lg:pr-5 xl:flex xl:flex-col xl:justify-center xl:gap-3 lg:pl-[9%] xl:w-2/3 ${ROLL} ${off ? "[clip-path:inset(0_100%_0_0)]" : "[clip-path:inset(0_0_0_0)]"}`}
                >
                  <div
                    className={`flex flex-col gap-3 transition-opacity duration-300 [grid-area:1/1] xl:contents ${step ? "max-xl:opacity-0" : ""}`}
                  >
                    <Line who="client" show={seen}>
                      {c.ask}
                    </Line>
                    <Line who="bot" show={seen} delay="delay-700">
                      {c.answer}
                    </Line>
                  </div>
                  <div className="flex flex-col gap-3 [grid-area:1/1] xl:contents">
                    <Line who="client" show={step > 0} delay="delay-200">
                      {c.askMore}
                    </Line>
                    <Line who="bot" show={step > 0} delay="delay-900">
                      {c.handOff}
                    </Line>
                  </div>
                </div>
                <div
                  className={`flex flex-col gap-3 [grid-area:1/1] transition-[clip-path] lg:ml-auto lg:w-[61.5%] lg:justify-center lg:pr-[9%] lg:pl-5 xl:w-2/3 ${ROLL} ${off ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_0_100%)]"}`}
                >
                  <Line who="note" show={off} delay="delay-500">
                    <span className="flex items-center gap-1.5 text-caption font-medium">
                      <Lock aria-hidden="true" className="size-3.5" />
                      {c.noteTitle}
                    </span>
                    {c.note}
                  </Line>
                  <Line who="person" show={off} delay="delay-1000">
                    {c.person}
                  </Line>
                  <Line
                    who="client-day"
                    show={off}
                    delay="delay-[1500ms]"
                    className="max-lg:[@media(max-height:700px)]:hidden"
                  >
                    {c.reply}
                  </Line>
                </div>
              </div>
            </div>

            <div className="mt-6 grid text-copy-sm max-lg:order-first max-lg:mt-0 max-lg:mb-4">
              {c.moments.map(({ state }, i) => (
                <p
                  key={state}
                  className={`flex items-center gap-2 transition-opacity duration-300 [grid-area:1/1] ${i === 2 ? "text-ink" : "text-white"} ${step === i ? `opacity-100 ${i === 2 ? "delay-700" : ""}` : "opacity-0"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-2 rounded-full ${i === 2 ? "bg-ink/35" : "bg-(--client-peach)"}`}
                  />
                  {state}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
