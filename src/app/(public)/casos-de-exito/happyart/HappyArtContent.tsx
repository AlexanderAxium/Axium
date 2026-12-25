"use client";

import type { CSSProperties } from "react";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import {
  Band,
  Challenge,
  Heading,
} from "~/components/axium/case-producto/case-band";
import { CaseProducto } from "~/components/axium/case-producto/case-producto";
import { CaseStrip } from "~/components/axium/case-producto/case-scene";
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { BrandRows } from "./BrandRows";
import { COPY, type DoorId } from "./copy";

/**
 * Happy Art (happyart.com.pe), second version (2026-12-25). Compact case, GUIA-WORKS.md § 5 (skill portafolio-axium).
 *
 * Brands, products and pages were read in the live store on 2026-12-25. Its home changes with the campaign of the
 * moment, so it is not shown. Saboreando has no cart: it takes requests by WhatsApp, and the page says so.
 */

const IMG = "/images/proyects/happyart/case";
const GROUND = "rgb(92 58 30)";

const CLIENT_COLORS = {
  "--client-wood": "rgb(150 92 44)",
  "--client-cream": "rgb(238 224 196)",
  "--client-print": "rgb(196 68 8)",
  "--client-leaf": "rgb(4 58 58)",
  "--client-paper": "rgb(251 246 238)",
} as CSSProperties;

const DOORS: DoorId[] = ["wood", "print", "marie", "floremi", "zona", "food"];

export default function HappyArtContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={GROUND}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/logo-white.png`,
          width: 1621,
          height: 336,
          alt: "Happy Art",
        }}
        heroe={{
          src: `${IMG}/cover-wide.jpg`,
          srcMovil: `${IMG}/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <BrandRows c={c.rows} img={IMG} />
          {/* The six pages keep the same structure: seen in a row, only the brand changes */}
          <Band tone="light" className="overflow-hidden bg-(--client-paper)">
            <Heading
              tone="light"
              title={c.doors.title}
              body={c.doors.body}
              className="max-w-2xl"
            />
            <div className="mt-12 md:mt-16">
              <CaseStrip
                label={c.doors.title}
                tone="light"
                items={DOORS.map((id) => ({
                  src: `${IMG}/door-${id}.webp`,
                  ...c.doors.items[id],
                }))}
              />
            </div>
          </Band>
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(150 92 44)",
          dark: "rgb(222 184 135)",
          deep: GROUND,
        }}
        next={{
          name: "Daesur Motors",
          tagline: c.nextTagline,
          href: "/casos-de-exito/daesurmotors",
          image: "/images/proyects/daesurmotors/daesur-portada-monitor.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="happyart" />
        <CaseContactCTA />
      </div>
    </>
  );
}
