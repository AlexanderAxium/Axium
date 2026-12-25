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
import { Flavours } from "./Flavours";
import { COPY, type Copy } from "./copy";

/**
 * Dakota Fit (dakota.fit), second version (2026-12-25). Follows GUIA-WORKS.md (skill portafolio-axium).
 *
 * The cuts are the client's real photos and the layers are the ones the shop names on each page. The screens are
 * captures of the live shop taken on 2026-12-25; the buyer in the order step is invented and nothing was sent. The
 * cover is a mockup with the real home page on it. No sales figures: the shop is new.
 */

const IMG = "/images/proyects/dakotafit";
const GROUND = "#260A10";

const CLIENT_COLORS = {
  "--client-wine": "rgb(113 32 43)",
  "--client-cream": "rgb(250 247 242)",
  "--client-sage": "rgb(212 218 196)",
  "--client-cocoa": "rgb(104 38 12)",
} as CSSProperties;

function Phone({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-5/8 overflow-hidden bg-white shadow-piece ${className}`}
    >
      <Image
        src={`${IMG}/case/${src}.webp`}
        alt={alt}
        fill
        quality={90}
        sizes="20rem"
        className="object-cover object-top"
      />
    </div>
  );
}

/** One product scene from edge to edge, so that the page rests between the flavours and the screens. */
function Scene({ c }: { c: Copy["scene"] }) {
  return (
    <section
      data-nav-theme="dark"
      className="relative flex min-h-176 bg-(--client-cocoa) text-white lg:aspect-9/4 lg:min-h-0 lg:items-center"
    >
      <Image
        src={`${IMG}/case/scene-phone.webp`}
        alt={c.alt}
        fill
        quality={90}
        sizes="100vw"
        className="object-cover object-bottom lg:hidden"
      />
      <Image
        src={`${IMG}/case/scene.webp`}
        alt={c.alt}
        fill
        quality={90}
        sizes="100vw"
        className="object-cover max-lg:hidden"
      />
      <div className="container-section relative w-full py-16 lg:py-0">
        <div className="content-section">
          <Heading title={c.title} body={c.body} className="max-w-md" />
        </div>
      </div>
    </section>
  );
}

/** The page where the box is filled, and the cart with the pack price already on it. */
function Pack({ c }: { c: Copy["pack"] }) {
  return (
    <Band tone="light" className="bg-white">
      <Heading
        tone="light"
        title={c.title}
        body={c.body}
        className="max-w-2xl"
      />
      <Aparece className="mt-16 max-md:hidden">
        <div className="flex items-end justify-between overflow-hidden rounded-card bg-(--client-wine) px-10 pt-10 lg:px-16 lg:pt-16">
          <div className="relative aspect-9/8 w-2/3 overflow-hidden rounded-t-xl shadow-piece">
            <Image
              src={`${IMG}/case/pack.webp`}
              alt={c.boxAlt}
              fill
              quality={90}
              sizes="(min-width: 1280px) 50rem, 60vw"
              className="object-cover object-top"
            />
          </div>
          <Phone
            src="cart"
            alt={c.cartAlt}
            className="aspect-6/13! w-1/4 rounded-t-3xl"
          />
        </div>
      </Aparece>
      {/* On a phone the two screens go side by side and slide */}
      <div className="-mx-(--sangria) mt-12 flex snap-x scroll-px-(--sangria) gap-3 overflow-x-auto px-(--sangria) [scrollbar-width:none] md:hidden">
        {(
          [
            ["pack-phone", c.boxAlt],
            ["cart", c.cartAlt],
          ] as const
        ).map(([src, alt]) => (
          <div
            key={src}
            className="w-72 shrink-0 snap-start rounded-card bg-(--client-wine) px-6 pt-6"
          >
            <Phone src={src} alt={alt} className="rounded-t-3xl" />
          </div>
        ))}
      </div>
    </Band>
  );
}

/** What happens after the cart: three steps and the screen of the order. */
function Order({ c }: { c: Copy["order"] }) {
  return (
    <Band
      tone="light"
      className="overflow-hidden bg-(--client-sage) pb-0! md:pb-0!"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6 lg:pb-28">
          <Heading tone="light" title={c.title} body={c.body} />
          <ol className="mt-10 md:mt-12">
            {c.steps.map((step) => (
              <li
                key={step}
                className="border-ink/20 border-t py-5 text-card-copy"
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
        <Aparece className="lg:col-span-5 lg:col-start-8">
          <Phone
            src="order"
            alt={c.alt}
            className="mx-auto max-w-80 rounded-t-4xl lg:max-w-96"
          />
        </Aparece>
      </div>
    </Band>
  );
}

export default function DakotafitContent() {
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
          width: 630,
          height: 327,
          alt: "Dakota Fit",
        }}
        heroe={{
          src: `${IMG}/dakotafit-portada.jpg`,
          srcMovil: `${IMG}/case/cover-phone.jpg`,
          alt: c.heroeAlt,
        }}
        meta={c.meta}
        cta={c.cta}
        resultado={c.resultado}
      >
        <div style={CLIENT_COLORS}>
          <Challenge {...c.challenge} />
          <Flavours c={c.flavours} img={`${IMG}/case`} />
          <Scene c={c.scene} />
          <Pack c={c.pack} />
          <Order c={c.order} />
        </div>
      </CaseProducto>
      <CaseMasProyectos
        accent={{ base: "#702129", dark: "#E8C99F", deep: GROUND }}
        next={{
          name: "To Live Again",
          tagline: c.nextTagline,
          href: "/casos-de-exito/toliveagain",
          image:
            "/images/proyects/toliveagain/toliveagain-portada-vino-ancha.jpg",
        }}
        labels={STORY_LABELS[lang]}
      />
      {/* A light section, so that the top bar stays readable over the dark card of the form */}
      <div data-nav-theme="light" className="bg-white">
        <ServiciosDelCaso caso="dakotafit" />
        <CaseContactCTA />
      </div>
    </>
  );
}
