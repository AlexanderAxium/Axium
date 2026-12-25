"use client";

import { motion } from "motion/react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
} from "~/components/axium/case-producto/case-band";
import {
  Aparece,
  CaseProducto,
} from "~/components/axium/case-producto/case-producto";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { MonthBar } from "./MonthBar";
import { COPY, type Copy, type StepId } from "./copy";

/**
 * Q-Control (qcontrol.qintitec.com.pe), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * The app is public and works without an account: its three steps were walked with sample figures on 2026-12-25, with
 * every write request blocked. All the figures of the page come from that single example: S/ 3,200 of income, S/ 1,238
 * of fixed expenses and S/ 88 spent today.
 */

const IMG = "/images/proyects/qcontrol";
const DEEP = "rgb(42 22 117)";

const CLIENT_COLORS = {
  "--client-deep": DEEP,
  "--client-violet": "rgb(109 69 249)",
  "--client-lilac": "rgb(167 150 255)",
  "--client-mist": "rgb(240 237 255)",
  "--client-paper": "rgb(250 250 250)",
  "--client-alert": "rgb(255 143 130)",
} as CSSProperties;

const STEPS: { id: StepId; drop: string }[] = [
  { id: "income", drop: "lg:mt-48" },
  { id: "fixed", drop: "lg:mt-24" },
  { id: "today", drop: "" },
];

/** The three real steps, climbing to the right like the line of its logo. */
function Steps({ c }: { c: Copy["steps"] }) {
  return (
    <Band className="overflow-hidden bg-(--client-violet)">
      <Heading title={c.title} body={c.body} className="max-w-xl" />
      <ol className="-mx-(--sangria) mt-12 flex snap-x gap-4 overflow-x-auto px-(--sangria) [scroll-padding-inline:var(--sangria)] [scrollbar-width:none] md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:-mt-10">
        {STEPS.map(({ id, drop }, i) => (
          <li
            key={id}
            className={`w-[82%] shrink-0 snap-start sm:w-[46%] md:w-auto ${drop}`}
          >
            <Aparece retraso={i * 0.08}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-white">
                <Image
                  src={`${IMG}/case/step-${id}.webp`}
                  alt={c.items[id].alt}
                  fill
                  quality={90}
                  sizes="(min-width: 1280px) 400px, (min-width: 768px) 30vw, 82vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-5 text-step-title">{c.items[id].title}</h3>
              <p className="mt-2 text-copy text-white/85">{c.items[id].body}</p>
            </Aparece>
          </li>
        ))}
      </ol>
    </Band>
  );
}

const TODAY = 88;
const DAYS = 7;
const LIMIT = 453;

/** One day of spending repeated seven times, against the limit of the week. */
function Week({ c }: { c: Copy["week"] }) {
  const limitAt = (LIMIT / (TODAY * DAYS)) * 100;
  return (
    <Band className="overflow-hidden bg-(--client-deep)">
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-24 md:mt-28">
        <div className="relative" role="img" aria-label={c.chart}>
          <div aria-hidden className="grid grid-cols-7 gap-1 md:gap-2">
            {Array.from({ length: DAYS }, (_, i) => {
              const over = TODAY * (i + 1) > LIMIT;
              return (
                <motion.div
                  // biome-ignore lint/suspicious/noArrayIndexKey: seven equal days in a fixed order
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`flex h-32 flex-col items-center justify-between rounded-xl py-3 text-ink md:h-56 md:rounded-card md:py-6 ${over ? "bg-(--client-alert)" : "bg-(--client-lilac)"}`}
                >
                  <span className="text-caption md:text-copy">{i + 1}</span>
                  <span className="font-semibold text-small md:hidden">
                    {TODAY}
                  </span>
                  <span className="text-step-title max-md:hidden">{TODAY}</span>
                </motion.div>
              );
            })}
          </div>
          <div
            aria-hidden
            style={{ left: `${limitAt}%` }}
            className="absolute -top-10 bottom-0 w-0.5 bg-white"
          >
            <span className="absolute top-0 right-3 whitespace-nowrap font-medium text-copy">
              {c.limit}
            </span>
          </div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-center">
          <Aparece className="rounded-card bg-(--client-paper) p-3 lg:col-span-5">
            <Image
              src={`${IMG}/case/warning.webp`}
              alt={c.alt}
              width={1102}
              height={332}
              quality={90}
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="h-auto w-full"
            />
          </Aparece>
          <p className="text-prose-lead text-white/85 lg:col-span-6 lg:col-start-7">
            {c.after}
          </p>
        </div>
      </div>
    </Band>
  );
}

/** The summary comes first; the account is the last button. */
function Summary({ c }: { c: Copy["summary"] }) {
  return (
    <Band tone="light" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
        <Aparece className="lg:col-span-6">
          <Image
            src={`${IMG}/qc-resumen.jpg`}
            alt={c.alt}
            width={1600}
            height={1600}
            quality={90}
            sizes="(min-width: 1024px) 48vw, 92vw"
            className="h-auto w-full rounded-card"
          />
        </Aparece>
        <div className="lg:col-span-5 lg:col-start-8">
          <Heading tone="light" title={c.title} body={c.body} />
          <Aparece retraso={0.1}>
            <Image
              src={`${IMG}/case/breakdown.webp`}
              alt={c.breakdown}
              width={1130}
              height={550}
              quality={90}
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="mt-8 h-auto w-full rounded-card border border-ink/10"
            />
            <Image
              src={`${IMG}/case/save.webp`}
              alt={c.save}
              width={1130}
              height={380}
              quality={90}
              sizes="(min-width: 1024px) 38vw, 92vw"
              className="mt-4 h-auto w-full rounded-card border border-ink/10"
            />
          </Aparece>
        </div>
      </div>
    </Band>
  );
}

export default function QcontrolContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={DEEP}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/case/logo-white.png`,
          width: 1047,
          height: 288,
          alt: "Q-Control",
        }}
        heroe={{
          src: `${IMG}/case/cover-wide.jpg`,
          srcMovil: `${IMG}/case/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <MonthBar c={c.month} />
          <Steps c={c.steps} />
          <Week c={c.week} />
          <Summary c={c.summary} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(109 69 249)",
          dark: "rgb(167 150 255)",
          deep: DEEP,
        }}
        next={{
          name: "Happy Art",
          tagline: c.nextTagline,
          href: "/casos-de-exito/happyart",
          image: "/images/proyects/happyart/happyart-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="qcontrol" />
        <CaseContactCTA />
      </div>
    </>
  );
}
