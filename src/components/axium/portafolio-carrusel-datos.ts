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
    return { slug, nombre, imagen: base.image, textos };
  });
}

/** how many projects the portfolio shows, for the closing card */
export const totalProyectos = () => CASE_ORDER.length;
