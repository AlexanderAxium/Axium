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
import { TwoDoors } from "./TwoDoors";
import { TwoLanguages } from "./TwoLanguages";
import { COPY, type Copy, type ImageId } from "./copy";

/**
 * To Live Again (toliveagain.org), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * A foundation against domestic abuse. The screens are captures of the live site taken on 2026-12-25 and the pictures
 * are the ones the site uses. No impact figures, no names and no portraits: nobody here is presented as a victim.
 */

const IMG = "/images/proyects/toliveagain";
const GROUND = "#12211B";

const CLIENT_COLORS = {
  "--client-rose": "rgb(250 226 222)",
  "--client-sage": "rgb(184 204 193)",
  "--client-cream": "rgb(253 248 243)",
} as CSSProperties;

const IMAGES: ImageId[] = ["wire", "armchair", "hands", "flowers", "workshop"];

/** The pictures of the site, in a row: what it shows instead of violence. */
function Images({ c }: { c: Copy["images"] }) {
  return (
    <Band tone="light" className="overflow-hidden bg-(--client-cream)">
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
          items={IMAGES.map((id) => ({
            src: `${IMG}/case/image-${id}.webp`,
            ...c.items[id],
          }))}
        />
      </div>
    </Band>
  );
}

export default function ToliveagainContent() {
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
          width: 609,
          height: 251,
          alt: "To Live Again",
        }}
        heroe={{
          src: `${IMG}/toliveagain-portada-vino-ancha.jpg`,
          srcMovil: `${IMG}/case/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <TwoDoors
            c={c.doors}
            img={`${IMG}/case`}
            screens={lang === "en" ? "en" : "es"}
          />
          <TwoLanguages c={c.languages} img={`${IMG}/case`} />
          <Images c={c.images} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#994556", dark: "#E98996", deep: GROUND }}
        next={{
          name: "Fintrace",
          tagline: c.nextTagline,
          href: "/casos-de-exito/fintrace",
          image: "/images/proyects/fintrace/fintrace-portada-hoja.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="toliveagain" />
        <CaseContactCTA />
      </div>
    </>
  );
}
