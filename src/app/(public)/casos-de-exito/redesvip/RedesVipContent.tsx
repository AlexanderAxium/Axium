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
import { PlanToMessage } from "./PlanToMessage";
import { COPY, type Copy, type PieceId } from "./copy";

/**
 * Redes VIP (redesvip.com), second version (2026-12-25). Compact case, GUIA-WORKS.md § 5 (skill portafolio-axium).
 *
 * The plan cards and the phone are captures of the live site taken in December 2026. The people of the cover and of the
 * Gamer plan come from stock photos: nobody here is presented as a client.
 */

const IMG = "/images/proyects/redesvip/case";
const GROUND = "rgb(28 10 66)";

const CLIENT_COLORS = {
  "--client-cyan": "rgb(0 254 250)",
  "--client-magenta": "rgb(222 70 223)",
  "--client-violet": "rgb(109 51 203)",
  "--client-chat": "rgb(217 253 211)",
} as CSSProperties;

const PIECES: { id: PieceId; src: string }[] = [
  { id: "phone", src: "first-screen.jpg" },
  { id: "gamer", src: "gamer-plan.jpg" },
];

/** The promise of the client, on the first screen and inside each plan. */
function Pledge({ c }: { c: Copy["pledge"] }) {
  return (
    <Band>
      <Heading title={c.title} body={c.body} className="max-w-2xl" />
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-6">
        {PIECES.map(({ id, src }, i) => (
          <Aparece key={id} retraso={i * 0.1}>
            <figure>
              <Image
                src={`${IMG}/${src}`}
                alt={c.items[id].alt}
                width={1600}
                height={1600}
                quality={90}
                sizes="(min-width: 768px) 48vw, 100vw"
                className="h-auto w-full rounded-card"
              />
              <figcaption className="mt-5">
                <h3 className="text-step-title">{c.items[id].title}</h3>
                <p className="mt-2 max-w-md text-copy text-white/75">
                  {c.items[id].body}
                </p>
              </figcaption>
            </figure>
          </Aparece>
        ))}
      </div>
    </Band>
  );
}

export default function RedesVipContent() {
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
          width: 720,
          height: 331,
          alt: "Redes VIP",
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
          <PlanToMessage c={c.plans} img={IMG} />
          <Pledge c={c.pledge} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{
          base: "rgb(109 51 203)",
          dark: "rgb(201 166 255)",
          deep: GROUND,
        }}
        next={{
          name: "Sportt",
          tagline: c.nextTagline,
          href: "/casos-de-exito/sportt",
          image: "/images/proyects/sportt/sportt-portada-celular.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="redesvip" />
        <CaseContactCTA />
      </div>
    </>
  );
}
