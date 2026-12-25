"use client";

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
import { ContactSheet } from "./ContactSheet";
import { COPY, type Copy } from "./copy";

/**
 * Capptura (cappturafotografia.com), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * Every screen comes from the live site on 2026-12-25, and only from pages where all the people are adults. The booking
 * is a test of ours: nothing was typed in the form and nothing was sent.
 */

const IMG = "/images/proyects/capptura";
const GROUND = "rgb(54 36 29)";

const CLIENT_COLORS = {
  "--client-film": "rgb(10 6 5)",
  "--client-gold": "rgb(232 193 112)",
  "--client-rose": "rgb(253 236 231)",
} as CSSProperties;

/** What used to be asked by message, next to the page that now answers it. */
function Answers({ c }: { c: Copy["answers"] }) {
  return (
    <Band tone="light" className="bg-(--client-rose)">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-5">
          <Heading tone="light" title={c.title} body={c.body} />
          <dl className="mt-10 border-ink/15 border-t">
            {c.items.map((item, i) => (
              <Aparece
                key={item.question}
                retraso={i * 0.06}
                className="border-ink/15 border-b py-5"
              >
                <dt className="font-semibold text-copy">{item.question}</dt>
                <dd className="mt-1 text-copy text-ink/75">{item.answer}</dd>
              </Aparece>
            ))}
          </dl>
        </div>
        <Aparece
          desde={32}
          className="mx-auto w-full overflow-hidden rounded-card max-sm:max-w-80 lg:col-span-6 lg:col-start-7"
        >
          <Image
            src={`${IMG}/case/packages-phone.webp`}
            alt={c.altPhone}
            width={900}
            height={1477}
            quality={90}
            sizes="320px"
            className="h-auto w-full sm:hidden"
          />
          <Image
            src={`${IMG}/case/packages.webp`}
            alt={c.alt}
            width={1420}
            height={2100}
            quality={90}
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="h-auto w-full max-sm:hidden"
          />
        </Aparece>
      </div>
    </Band>
  );
}

/** The booking of the site, step by step, going down like a stair. */
function Booking({ c }: { c: Copy["booking"] }) {
  return (
    <Band className="overflow-hidden">
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <ol className="mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-5 lg:gap-6">
        {c.steps.map((step, i) => (
          <li key={step.title} className={["", "md:mt-14", "md:mt-28"][i]}>
            <Aparece retraso={i * 0.1} desde={32}>
              <Image
                src={`${IMG}/case/step-${i + 1}.webp`}
                alt={step.alt}
                width={960}
                height={1600}
                quality={90}
                sizes="(min-width: 768px) 30vw, 320px"
                className="h-auto w-full max-w-80 rounded-card md:max-w-none"
              />
              <h3 className="mt-6 text-step-title">
                <span className="text-(--client-gold)">{i + 1}.</span>{" "}
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-copy text-white/75">
                {step.body}
              </p>
            </Aparece>
          </li>
        ))}
      </ol>
    </Band>
  );
}

export default function CappturaContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={GROUND}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/case/logo-white.png`,
          width: 700,
          height: 525,
          alt: "Capptura, studio by Elena Gutiérrez",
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
          <ContactSheet c={c.sheet} img={`${IMG}/case`} />
          <Answers c={c.answers} />
          <Booking c={c.booking} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(146 98 34)",
          dark: "rgb(232 193 112)",
          deep: GROUND,
        }}
        next={{
          name: "Academia César Acosta",
          tagline: c.nextTagline,
          href: "/casos-de-exito/cesaracosta",
          image:
            "/images/proyects/cesaracosta/cesaracosta-portada-pantalla-navy.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="capptura" />
        <CaseContactCTA />
      </div>
    </>
  );
}
