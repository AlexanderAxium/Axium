"use client";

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
import { CaseStrip } from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { AgeToWeek } from "./AgeToWeek";
import { COPY, type Copy, type PageId } from "./copy";

/**
 * Academia César Acosta (academiacesaracosta.com), second version (2026-12-25). Follows GUIA-WORKS.md (skill
 * portafolio-axium).
 *
 * The site is live since this month: every screen, price and hour was read there on 2026-12-25. The quote is the one
 * already published in the Rematch case. The brand of the club existed before us and is not presented as our work.
 */

const IMG = "/images/proyects/cesaracosta";
const NAVY = "rgb(1 32 69)";

const CLIENT_COLORS = {
  "--client-navy": NAVY,
  "--client-court": "rgb(10 52 102)",
  "--client-lime": "rgb(177 233 11)",
  "--client-mist": "rgb(237 242 247)",
} as CSSProperties;

const PAGES: PageId[] = ["week", "plans", "private", "shop"];

/** What a parent used to ask by message, on the phone. */
function Pages({ c }: { c: Copy["pages"] }) {
  return (
    <Band tone="light" className="overflow-hidden bg-(--client-mist)">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          label={c.title}
          tone="light"
          items={PAGES.map((id) => ({
            src: `${IMG}/case/page-${id}.webp`,
            ...c.items[id],
          }))}
        />
      </div>
    </Band>
  );
}

/** What changes in the panel and what the visitor sees, with the words of the director. */
function OnePlace({ c }: { c: Copy["onePlace"] }) {
  return (
    <Band tone="light" className="bg-(--client-lime)">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Heading tone="light" title={c.title} body={c.body} />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <dl className="border-ink/25 border-t">
            {c.items.map((item, i) => (
              <Aparece
                key={item.panel}
                retraso={i * 0.06}
                className="grid gap-1 border-ink/25 border-b py-5 sm:grid-cols-2 sm:gap-6"
              >
                <dt className="font-semibold text-copy">{item.panel}</dt>
                <dd className="text-copy">{item.site}</dd>
              </Aparece>
            ))}
          </dl>
        </div>
        <Aparece className="lg:col-span-9">
          <figure className="lg:mt-10">
            <blockquote className="text-step-title">{c.quote}</blockquote>
            <figcaption className="mt-6 text-copy">
              <span className="block font-semibold">César Acosta</span>
              {c.role}
            </figcaption>
          </figure>
        </Aparece>
      </div>
    </Band>
  );
}

export default function CesaracostaContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={NAVY}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/case/logo-white.png`,
          width: 1200,
          height: 468,
          alt: "Academia César Acosta",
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
          <AgeToWeek c={c.ages} />
          <Pages c={c.pages} />
          <OnePlace c={c.onePlace} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(85 115 5)",
          dark: "rgb(177 233 11)",
          deep: NAVY,
        }}
        next={{
          name: "Q-Control",
          tagline: c.nextTagline,
          href: "/casos-de-exito/qcontrol",
          image: "/images/proyects/qcontrol/qcontrol-portada.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="cesaracosta" />
        <CaseContactCTA />
      </div>
    </>
  );
}
