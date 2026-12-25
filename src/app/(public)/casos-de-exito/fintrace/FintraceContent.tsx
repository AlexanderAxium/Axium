"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
  Tile,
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
import { InvoiceStrip } from "./InvoiceStrip";
import { COPY, type Copy, type NoticeId } from "./copy";

/**
 * Fintrace, second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * The page follows ONE invoice, F001-0241, the same one the public site of the product follows. Every screen comes
 * from the current code opened locally on a throwaway base with an invented company (seed and scripts archived in
 * capturas-clientes/fintrace/caso-2026-12). `fintrace.app-siclo.online` is the deployment of real companies: nothing
 * of its panel can be captured. The emails are the real templates, filled with the invoice of the story.
 *
 * Accounting entries are not mentioned: the product has the screens, but nothing in the code creates them by itself.
 */

const IMG = "/images/proyects/fintrace";
const GROUND = "#0E1442";

const CLIENT_COLORS = {
  "--client-blue": "rgb(48 64 245)",
  "--client-navy": "rgb(14 20 66)",
  "--client-paper": "rgb(250 250 255)",
  "--client-mist": "rgb(236 238 251)",
} as CSSProperties;

const NOTICES: NoticeId[] = ["before", "due", "after", "late"];

function Notices({ c }: { c: Copy["notices"] }) {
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
          tone="light"
          label={c.title}
          items={NOTICES.map((id) => ({
            src: `${IMG}/case/notice-${id}.webp`,
            ...c.items[id],
          }))}
        />
      </div>
    </Band>
  );
}

/** The panel as it opens every morning: whole on a computer, the phone version on a phone. */
function Board({ c }: { c: Copy["board"] }) {
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <Aparece className="mt-12 md:mt-16">
        <div className="overflow-hidden rounded-card">
          <Image
            src={`${IMG}/case/board.webp`}
            alt={c.alt}
            width={2560}
            height={1360}
            quality={90}
            sizes="(min-width: 1440px) 1312px, 92vw"
            className="h-auto w-full max-md:hidden"
          />
          <Image
            src={`${IMG}/case/board-phone.webp`}
            alt={c.alt}
            width={1170}
            height={1950}
            quality={90}
            sizes="92vw"
            className="h-auto w-full md:hidden"
          />
        </div>
      </Aparece>
    </Band>
  );
}

function Bank({ c }: { c: Copy["bank"] }) {
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <div className="mt-12 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12">
        <Tile
          title={c.formats.title}
          body={c.formats.body}
          soft="text-ink/75"
          className="bg-(--client-mist) lg:col-span-7"
        >
          <Image
            src={`${IMG}/case/match.webp`}
            alt={c.alt}
            width={2044}
            height={1072}
            quality={90}
            sizes="(min-width: 1024px) 56vw, 92vw"
            className="mt-auto mx-auto h-auto w-[88%] rounded-t-card max-md:hidden"
          />
          <Image
            src={`${IMG}/case/match-phone.webp`}
            alt={c.alt}
            width={1218}
            height={1422}
            quality={90}
            sizes="92vw"
            className="mt-auto mx-auto h-auto w-[88%] rounded-t-card md:hidden"
          />
        </Tile>
        <Tile
          title={c.centers.title}
          body={c.centers.body}
          soft="text-white/85"
          className="bg-(--client-blue) text-white lg:col-span-5"
        >
          <Image
            src={`${IMG}/case/centers.webp`}
            alt={c.centers.alt}
            width={1002}
            height={675}
            quality={90}
            sizes="(min-width: 1024px) 38vw, 92vw"
            className="mt-auto mx-auto h-auto w-[88%] rounded-t-card"
          />
        </Tile>
      </div>
    </Band>
  );
}

export default function FintraceContent() {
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
          width: 1026,
          height: 230,
          alt: "Fintrace",
        }}
        heroe={{
          src: `${IMG}/fintrace-portada-hoja.jpg`,
          srcMovil: `${IMG}/case/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <InvoiceStrip c={c.strip} img={`${IMG}/case`} />
          <Notices c={c.notices} />
          <Board c={c.board} />
          <Bank c={c.bank} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#3040F5", dark: "#97A0FF", deep: GROUND }}
        next={{
          name: "Redes VIP",
          tagline: c.nextTagline,
          href: "/casos-de-exito/redesvip",
          image: "/images/proyects/redesvip/redesvip-portada-plan.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="fintrace" />
        <CaseContactCTA />
      </div>
    </>
  );
}
