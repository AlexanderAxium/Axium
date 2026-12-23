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
import vendiq from "~/data/cases/vendiq.json";
import { CASE_ORDER } from "~/data/orden-casos";
import { titularDe } from "~/data/portafolio-titulares";

/**
 * Server-side data for PortafolioCarrusel. Import it only from server components: the full case content
 * (src/lib/case-translations.ts, a client module) is about 90 KB compressed in the browser, and the
 * carousel needs a name, a cover, a sector and a one-line headline for eight cases. The JSON is read here
 * on the server and only those fields reach the page.
 */

type Base = { title: string; industry: string; image: string };
type Traduccion = { title?: string; industry?: string };

// the first cases of the portfolio order (CASE_ORDER in src/lib/case-translations.ts)
const CASOS: [string, Base][] = [
  ["rematch", rematch],
  ["lumiolearn", lumiolearn],
  ["bookit", bookit],
  ["vendiq", vendiq],
  ["aurore", aurore],
  ["alyer", alyer],
  ["anjsports", anjsports],
  ["maintech", maintech],
];

/**
 * The covers are 3:2 and the carousel cards are square. Only the covers whose wording would be cut by the
 * centred crop are listed: `image` is a square version of the cover, `position` moves the crop sideways.
 */
const SQUARE_CROP: Record<string, { image?: string; position?: string }> = {
  lumiolearn: { image: "/images/proyects/lumiolearn/lumio-cover-square.jpg" },
  maintech: { position: "62% 50%" },
};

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
  /** CSS object-position of the square crop; centred when missing */
  position?: string;
  textos: Record<Idioma, { titular: string; sector: string }>;
};

export function casosCarrusel(): CasoCarrusel[] {
  return CASOS.map(([slug, base]) => {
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
    const nombre = TRADUCCIONES.es[slug]?.title ?? base.title;
    const square = SQUARE_CROP[slug];
    return {
      slug,
      nombre,
      imagen: square?.image ?? base.image,
      position: square?.position,
      textos,
    };
  });
}

/** how many projects the portfolio shows, for the closing card */
export const totalProyectos = () => CASE_ORDER.length;
