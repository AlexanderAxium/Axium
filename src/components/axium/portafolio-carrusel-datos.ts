import casesEn from "@/locales/en/cases.json";
import casesEs from "@/locales/es/cases.json";
import casesPt from "@/locales/pt/cases.json";
import alyer from "~/data/cases/alyer.json";
import anjsports from "~/data/cases/anjsports.json";
import aurore from "~/data/cases/aurore.json";
import bookit from "~/data/cases/bookit.json";
import lumiolearn from "~/data/cases/lumiolearn.json";
import maintech from "~/data/cases/maintech.json";
import rematch from "~/data/cases/rematch.json";
import universityBudget from "~/data/cases/sistema-de-presupuesto-universitario.json";
import vendiq from "~/data/cases/vendiq.json";
import cards from "~/data/home-carousel.json";
import { CASE_ORDER } from "~/data/orden-casos";
import { titularDe } from "~/data/portafolio-titulares";

/**
 * Server-side data for PortafolioCarrusel. Import it only from server components: the full case content
 * (src/lib/case-translations.ts, a client module) is about 90 KB compressed in the browser, and the
 * carousel needs a name, a cover, a sector and a one-line headline for each card. The JSON is read here
 * on the server and only those fields reach the page.
 */

type Base = { title: string; industry: string; image: string };
type Traduccion = { title?: string; industry?: string };

const BASES: Record<string, Base> = {
  rematch,
  lumiolearn,
  bookit,
  vendiq,
  aurore,
  alyer,
  "sistema-de-presupuesto-universitario": universityBudget,
  anjsports,
  maintech,
};

/**
 * Which cases the carousel shows, and in which order, lives in src/data/home-carousel.json, shared with
 * scripts/bake-carousel-glass.mjs. The covers are 3:2 and the cards are square: only the covers whose
 * wording would be cut by the centred crop say something else there. `image` is a square version of the
 * cover, `position` moves the crop sideways. After changing any of them, run that script again. `name` is a
 * shorter title for a card whose full one takes two lines and lands on the device of the cover.
 */
type Card = {
  slug: string;
  name?: string;
  image?: string;
  position?: string;
};
const GLASS = "/images/inicio/carrusel-vidrio";
const glassOf = (cover: string) =>
  `${GLASS}/${cover.replace(/^.*\//, "").replace(/\.\w+$/, "")}.webp`;

const TRADUCCIONES = {
  es: casesEs as Record<string, Traduccion>,
  en: casesEn as Record<string, Traduccion>,
  pt: casesPt as Record<string, Traduccion>,
};
type Idioma = keyof typeof TRADUCCIONES;

export type CasoCarrusel = {
  slug: string;
  nombre: string;
  imagen: string;
  /** the frosted strip of the cover, baked from it */
  vidrio: string;
  /** CSS object-position of the square crop; centred when missing */
  position?: string;
  textos: Record<Idioma, { titular: string; sector: string }>;
};

export function casosCarrusel(): CasoCarrusel[] {
  return (cards as Card[]).flatMap(({ slug, name, image, position }) => {
    const base = BASES[slug];
    if (!base) return [];
    const textos = Object.fromEntries(
      (Object.keys(TRADUCCIONES) as Idioma[]).map((l) => {
        const tr = TRADUCCIONES[l][slug] ?? {};
        return [
          l,
          {
            titular: titularDe(slug, l, tr.title ?? base.title),
            sector: tr.industry ?? base.industry,
          },
        ];
      })
    ) as CasoCarrusel["textos"];
    const nombre = name ?? TRADUCCIONES.es[slug]?.title ?? base.title;
    const imagen = image ?? base.image;
    return { slug, nombre, imagen, vidrio: glassOf(imagen), position, textos };
  });
}

/** how many projects the portfolio shows, for the closing card */
export const totalProyectos = () => CASE_ORDER.length;
