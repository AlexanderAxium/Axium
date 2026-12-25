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
import {
  CaseMasProyectos,
  STORY_LABELS,
  type StoryLang,
} from "~/components/axium/case-story/case-story";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { Dashboard } from "./Dashboard";
import { OilShelf } from "./OilShelf";
import { COPY } from "./copy";

/**
 * Daesur Motors (daesurmotors.com), second version (2026-12-25). Compact case, GUIA-WORKS.md § 5 (skill
 * portafolio-axium).
 *
 * Services, times, oils and addresses were read in the live site on 2026-12-25. Its photos of the workshops show
 * licence plates of customers, so they are not used here.
 */

const IMG = "/images/proyects/daesurmotors/case";
const GROUND = "rgb(12 12 14)";

const CLIENT_COLORS = {
  "--client-red": "rgb(208 10 18)",
  "--client-lamp-red": "rgb(255 59 48)",
  "--client-lamp-amber": "rgb(255 176 32)",
  "--client-lamp-off": "rgb(78 78 84)",
  "--client-lamp-hover": "rgb(130 130 138)",
  "--client-panel": "rgb(22 22 26)",
  "--client-paper": "rgb(243 244 246)",
} as CSSProperties;

const SHOPS = [
  { name: "Ate", address: "Av. Santa Rosa 570" },
  { name: "Villa María Central", address: "Av. 27 de Diciembre 553" },
  { name: "Villa María Sucursal", address: "Av. 27 de Diciembre 557" },
  { name: "Boulevard de Asia", address: "Av. Óscar Benavides Mz. S Lt. 11" },
];

export default function DaesurmotorsContent() {
  const { locale } = useTranslation("landing");
  const lang: StoryLang = locale === "en" || locale === "pt" ? locale : "es";
  const c = COPY[lang];

  return (
    <>
      <CaseProducto
        fondo={GROUND}
        titulo={c.titulo}
        logo={{
          src: `${IMG}/logo.webp`,
          width: 837,
          height: 233,
          alt: "Daesur Motors",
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
          <Dashboard c={c.dashboard} img={IMG} />
          <OilShelf c={c.oils} img={IMG} />
          <Band className="bg-(--client-red)">
            <div className="grid gap-12 lg:grid-cols-12">
              <Heading
                title={c.shops.title}
                body={c.shops.body}
                className="lg:col-span-5"
              />
              <ul className="lg:col-span-6 lg:col-start-7">
                {SHOPS.map(({ name, address }, i) => (
                  <li key={name}>
                    <Aparece
                      retraso={i * 0.05}
                      className="border-white/35 border-t py-5 md:flex md:items-baseline md:justify-between md:gap-6"
                    >
                      <h3 className="text-step-title">{name}</h3>
                      <p className="text-copy text-white/90 max-md:mt-1 md:text-right">
                        {address}
                      </p>
                    </Aparece>
                  </li>
                ))}
              </ul>
            </div>
          </Band>
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(208 10 18)",
          dark: "rgb(255 110 100)",
          deep: GROUND,
        }}
        next={{
          name: "Inner Soul Bright",
          tagline: c.nextTagline,
          href: "/casos-de-exito/innersoulbright",
          image:
            "/images/proyects/innersoulbright/innersoulbright-portada-laptop.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="daesurmotors" />
        <CaseContactCTA />
      </div>
    </>
  );
}
