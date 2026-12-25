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
import { CaseStrip } from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { RacketBuild } from "./RacketBuild";
import { COPY, type Copy, type PageId } from "./copy";

/**
 * Sportt (sporttperu.com), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * The screens, the product photos and the numbers come from the live shop on 2026-12-25. The cart is a test of ours in
 * the browser: nothing was ordered.
 */

const IMG = "/images/proyects/sportt";
const GROUND = "rgb(20 9 16)";

const CLIENT_COLORS = {
  "--client-pink": "rgb(190 24 93)",
  "--client-mist": "rgb(243 239 241)",
} as CSSProperties;

const PAGES: PageId[] = ["blade", "smooth", "pips", "cart"];

/** What the shop asks for each part, and the three of them in one order. */
function Pages({ c }: { c: Copy["pages"] }) {
  return (
    <Band className="overflow-hidden">
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 md:mt-16">
        <CaseStrip
          label={c.title}
          items={PAGES.map((id) => ({
            src: `${IMG}/case/page-${id}.webp`,
            ...c.items[id],
          }))}
        />
      </div>
    </Band>
  );
}

/** The pieces made for their networks, as they appear on the home page. */
function Campaign({ c }: { c: Copy["campaign"] }) {
  return (
    <Band className="bg-(--client-pink)">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
        <Heading title={c.title} body={c.body} className="lg:col-span-4" />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8 lg:gap-5">
          {c.alts.map((alt, i) => (
            <li key={alt} className={["max-sm:col-span-2", "sm:mt-10", ""][i]}>
              <Aparece retraso={i * 0.1} desde={32}>
                <Image
                  src={`${IMG}/case/campaign-${i + 1}.webp`}
                  alt={alt}
                  width={900}
                  height={900}
                  quality={90}
                  sizes="(min-width: 1024px) 21vw, (min-width: 640px) 31vw, 100vw"
                  className="h-auto w-full rounded-card"
                />
              </Aparece>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

export default function SporttContent() {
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
          width: 560,
          height: 124,
          alt: "Sportt",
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
          <RacketBuild c={c.racket} img={`${IMG}/case`} />
          <Pages c={c.pages} />
          <Campaign c={c.campaign} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(190 24 93)",
          dark: "rgb(255 120 180)",
          deep: GROUND,
        }}
        next={{
          name: "Capptura",
          tagline: c.nextTagline,
          href: "/casos-de-exito/capptura",
          image: "/images/proyects/capptura/capptura-portada-horizontal.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="sportt" />
        <CaseContactCTA />
      </div>
    </>
  );
}
