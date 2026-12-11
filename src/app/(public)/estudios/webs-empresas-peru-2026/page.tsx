import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { JsonLd } from "~/components/StructuredData";
import { SITIO, metaPagina, resumen } from "~/lib/seo";
import { migas } from "~/lib/structured-data";
import {
  C,
  F,
  LCP,
  M,
  RUTA,
  SEIS,
  type Titular,
  fecha,
  medicion,
  pct,
  segundos,
  textoParaCompartir,
} from "./cifras";
import { Compartir } from "./compartir";
import s from "./estudio.module.css";
import {
  BloqueOrganizacion,
  CelularesIso,
  Leyenda,
  LineaLcp,
  Resultado,
  Unidades,
} from "./visuales";

/**
 * Study with Axium's own data (SEO-120, 2026-12-11): how the websites of the 100 companies of the
 * Merco Empresas Perú 2026 ranking are doing, measured with the Axium SEO engine. Every number comes
 * from src/data/estudio-webs-empresas-2026.json through ./cifras; nothing is typed by hand. No
 * company is named: only aggregated shares, each with its n.
 *
 * 2026-12-11, second version (Alexander on the first one: «que feo. sé más visual, creativo como las
 * demás secciones»): the figures lead and each one is drawn with its websites, one unit per site
 * (phones, dots on Google's LCP bands, ticks, pages, company cards), in the line-and-iridescent
 * language of the home's service drawings. Method, limits and the CSV move to the end, folded.
 */

const ANALIZADOR = "https://seo.axium.com.pe";
const DATOS_CSV = "/estudios/webs-empresas-peru-2026/datos.csv";
const OG = "/og/og-estudio-webs-2026.jpg";
const NOCHE = "#060C20";
const AZUL = "#0060BA";
// stays between #0068C2 and #004C9F so white text keeps 4.5:1 everywhere on it
const AZUL_FONDO =
  "linear-gradient(165deg, #0068C2 0%, #0058B4 60%, #004C9F 100%)";
const titular: CSSProperties = { fontFamily: "var(--font-family-heading)" };
type Tono = "claro" | "oscuro" | "azul";

const PERIODO =
  medicion.desde === medicion.hasta
    ? `el ${fecha(medicion.desde)}`
    : `entre el ${fecha(medicion.desde)} y el ${fecha(medicion.hasta)}`;

const TITULO =
  "Cómo están las webs de las empresas con mejor reputación del Perú";
const DESCRIPCION = `Webs del ranking Merco Empresas Perú 2026: de las ${C.cwvNoPasa.n} con datos de usuarios reales, el ${pct(C.cwvNoPasa)} no aprueba las Core Web Vitals en el celular.`;
const NOMBRE = "Webs de las empresas del Perú 2026";
const CITA = `Axium, estudio «${NOMBRE}» (${fecha(medicion.hasta)}), axium.com.pe${RUTA}`;

export const metadata = metaPagina({
  titulo: `Estudio: ${NOMBRE.charAt(0).toLowerCase()}${NOMBRE.slice(1)}`,
  descripcion: resumen(DESCRIPCION),
  ruta: RUTA,
  imagen: OG,
  tipo: "article",
  publicado: medicion.hasta,
});

const T = Object.fromEntries(SEIS.map((t) => [t.id, t])) as Record<
  string,
  Titular
>;
const get = (id: string) => T[id] as Titular;

/** What else the engine checked (share of sites where it was found) */
const OTRAS = [
  { etiqueta: "Sin RUC ni razón social en la portada", cifra: C.ruc },
  { etiqueta: "Sin sitemap", cifra: C.sitemapFalta },
  { etiqueta: "Títulos repetidos entre sus páginas", cifra: C.tituloDuplicado },
  { etiqueta: "La versión con o sin www da error", cifra: C.wwwRoto },
  {
    etiqueta: "El texto de la portada solo aparece con JavaScript",
    cifra: C.soloJs,
  },
  { etiqueta: "http:// no lleva a la web segura", cifra: C.httpNoRedirige },
].sort((a, b) => (b.cifra.pct ?? 0) - (a.cifra.pct ?? 0));

/** The big number of a figure, read together with its sentence */
function Cifra({
  t,
  tono,
  como: Etiqueta = "h2",
  tam = "grande",
}: {
  t: Titular;
  tono: Tono;
  como?: "h2" | "h3";
  tam?: "enorme" | "grande";
}) {
  const color = tono === "claro" ? "text-[#060C20]" : "text-white";
  const numero =
    tam === "enorme"
      ? "text-[clamp(84px,11vw,168px)] leading-[0.86]"
      : "text-[clamp(68px,7.4vw,112px)] leading-[0.88]";
  return (
    <Etiqueta className={color}>
      <span
        className={`block tracking-[-0.045em] tabular-nums ${numero}`}
        style={titular}
      >
        {pct(t.cifra).replace(" %", "")}
        <span className="ml-[0.1em] text-[0.42em] tracking-[-0.02em]">%</span>
      </span>
      <span
        className={`mt-6 block max-w-[26ch] text-pretty text-[21px] leading-[1.22] tracking-[-0.015em] md:text-[25px] ${tono === "oscuro" ? "text-white/90" : ""}`}
        style={titular}
      >
        {t.frase}
        {t.matiz && (
          <span
            className={`mt-2 block text-[17px] leading-[1.35] tracking-[-0.005em] md:text-[19px] ${tono === "claro" ? "text-[#060C20]/70" : "text-white/80"}`}
          >
            Ojo: {t.matiz}.
          </span>
        )}
      </span>
    </Etiqueta>
  );
}

/** The denominator, always visible under the chart */
function Base({
  t,
  tono,
  sinBase = false,
  children,
}: {
  t: Titular;
  tono: Tono;
  /** the denominator is already shown above the chart */
  sinBase?: boolean;
  children?: ReactNode;
}) {
  const fuerte = tono === "claro" ? "text-[#060C20]" : "text-white";
  const suave =
    tono === "claro"
      ? "text-[#060C20]/70"
      : tono === "azul"
        ? "text-white/90"
        : "text-white/70";
  return (
    <div className="mt-5 space-y-2">
      {!sinBase && (
        <p className={`text-[15.5px] font-semibold tabular-nums ${fuerte}`}>
          {t.base}
        </p>
      )}
      {children && (
        <p
          className={`max-w-[58ch] text-pretty text-[15.5px] leading-[1.6] ${suave}`}
        >
          {children}
        </p>
      )}
      <Accion t={t} tono={tono} />
    </div>
  );
}

/** What a company does about the figure, in one line */
function Accion({ t, tono }: { t: Titular; tono: Tono }) {
  const fuerte = tono === "claro" ? "text-[#060C20]" : "text-white";
  const suave = tono === "claro" ? "text-[#060C20]/75" : "text-white/85";
  return (
    <p
      className={`max-w-[58ch] text-pretty text-[15.5px] leading-[1.6] ${suave}`}
    >
      <span className={`font-semibold ${fuerte}`}>Qué se hace: </span>
      {t.accion}
    </p>
  );
}

function Barra({
  etiqueta,
  valor,
  k,
  n,
}: {
  etiqueta: string;
  valor: number;
  k: number;
  n: number;
}) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
      <span className="text-[15.5px] text-[#060C20]/80">{etiqueta}</span>
      <span className="text-[15.5px] font-semibold tabular-nums text-[#060C20]">
        {k}
        <span className="ml-1 font-normal text-[13.5px] text-[#060C20]/60">
          de {n}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="col-span-2 h-2 w-full overflow-hidden rounded-full bg-[#060C20]/[0.07]"
      >
        <span
          className="block h-full rounded-full bg-[#0068C2]"
          style={{ width: `${valor}%` }}
        />
      </span>
    </li>
  );
}

function Plegable({
  titulo,
  children,
  abierto = false,
}: {
  titulo: string;
  children: ReactNode;
  abierto?: boolean;
}) {
  return (
    <details
      className={`${s.plegable} group border-[#060C20]/12 border-t`}
      open={abierto}
    >
      <summary className="flex min-h-16 items-center justify-between gap-6 py-5 text-[#060C20]">
        <span
          className="text-[22px] leading-[1.2] tracking-[-0.015em] md:text-[26px]"
          style={titular}
        >
          {titulo}
        </span>
        <span className={s.signo} aria-hidden="true" />
      </summary>
      <div className="max-w-[68ch] space-y-4 pb-8 text-[16px] leading-[1.7] text-[#060C20]/75">
        {children}
      </div>
    </details>
  );
}

const enlace =
  "text-[#0068C2] underline decoration-[#0068C2]/30 underline-offset-4 hover:decoration-[#0068C2]";

export default function EstudioWebsEmpresasPage() {
  const pasos: [string, string][] = [
    ["Inicio", "/"],
    ["Estudios", "/estudios"],
    ["Webs de las empresas del Perú 2026", RUTA],
  ];
  const articulo = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITULO,
    description: DESCRIPCION,
    datePublished: medicion.hasta,
    inLanguage: "es-PE",
    mainEntityOfPage: `${SITIO}${RUTA}`,
    image: `${SITIO}${OG}`,
    author: { "@type": "Organization", name: "Axium", url: SITIO },
    publisher: {
      "@type": "Organization",
      name: "Axium",
      logo: { "@type": "ImageObject", url: `${SITIO}/icon-512.png` },
    },
  };
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Webs de las empresas del ranking Merco Empresas Perú 2026, medidas con Axium SEO",
    description: `Resultados por sitio, sin nombres, de ${M.conResultado} webs de empresas del ranking Merco Empresas Perú 2026 medidas ${PERIODO} con el analizador Axium SEO: velocidad en el celular (laboratorio y usuarios reales de Chrome), Libro de Reclamaciones, política de privacidad, RUC, datos estructurados, https, www, sitemap, títulos y descripciones.`,
    url: `${SITIO}${RUTA}`,
    creator: { "@type": "Organization", name: "Axium", url: SITIO },
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    temporalCoverage: `${medicion.desde}/${medicion.hasta}`,
    spatialCoverage: { "@type": "Place", name: "Perú" },
    variableMeasured: [
      "LCP en celular (laboratorio)",
      "LCP, INP y CLS de usuarios reales (p75)",
      "Libro de Reclamaciones en la portada",
      "Política de privacidad en la portada",
      "Datos estructurados Organization o LocalBusiness",
    ],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `${SITIO}${DATOS_CSV}`,
      },
    ],
  };

  const cwv = get("core-web-vitals");
  const lcp = get("velocidad");
  const libro = get("libro-de-reclamaciones");
  const priv = get("privacidad");
  const jsonld = get("datos-estructurados");
  const meta = get("meta-descripcion");

  const embudo: [number, string][] = [
    [M.ranking, "empresas en el ranking Merco Empresas Perú 2026"],
    [M.incluidas, "con una web propia para el Perú"],
    [M.conResultado, "con resultado del analizador"],
    [M.conUsuariosReales, "con datos de usuarios reales de Chrome (velocidad)"],
    [C.cwvNoPasa.n, "con datos reales en las tres métricas (Core Web Vitals)"],
    [M.cargaron, "dejaron leer su portada (lo que lee Google)"],
    [M.peru, "reconocidas como webs del Perú (Libro y privacidad)"],
  ];

  return (
    <div className="selection:bg-[#0092D1]/25 selection:text-[#060C20]">
      <JsonLd datos={[articulo, dataset, migas(pasos)]} />

      {/* 1 · Hero: the thesis and the first figure, drawn with its 74 phones */}
      <section
        id="page-hero"
        data-nav-theme="dark"
        className="relative overflow-hidden text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="container-section relative">
          <div className="content-section pt-28 pb-16 md:pt-36 md:pb-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap gap-2 text-[13px] text-white/60"
            >
              <Link href="/" className="-my-1.5 py-1.5 hover:text-white">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/estudios"
                className="-my-1.5 py-1.5 hover:text-white"
              >
                Estudios
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/80">{NOMBRE}</span>
            </nav>

            <div className="grid gap-x-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
              <div className="lg:col-span-6 lg:row-start-1">
                <p className="text-[14px] text-white/65">
                  Estudio «{NOMBRE}», publicado el {fecha(medicion.hasta)}
                </p>
                <h1
                  className="mt-3 max-w-[18ch] text-balance text-[clamp(34px,4.6vw,60px)] leading-[1.04] tracking-[-0.035em]"
                  style={titular}
                >
                  {TITULO}
                </h1>
              </div>

              <div
                id={cwv.id}
                className="mt-10 scroll-mt-28 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mt-2"
              >
                <Cifra t={cwv} tono="oscuro" tam="enorme" />
                <p className="mt-4 text-[15.5px] font-semibold tabular-nums text-white">
                  {cwv.base}
                </p>
                <CelularesIso
                  cifra={cwv.cifra}
                  className="mt-6 max-w-[560px]"
                />
                <Leyenda
                  forma="celular"
                  tono="oscuro"
                  lleno="no aprueba"
                  vacio="aprueba"
                />
                <Base t={cwv} tono="oscuro" sinBase>
                  Pasar exige tener en «bueno» las tres métricas de Google con
                  visitas reales de Chrome: carga, respuesta al toque y
                  estabilidad.
                </Base>
                <div className="mt-5">
                  <Compartir
                    texto={textoParaCompartir(cwv)}
                    ancla={cwv.id}
                    tono="oscuro"
                  />
                </div>
              </div>

              <div className="mt-12 lg:col-span-6 lg:row-start-2 lg:mt-8">
                <p className="max-w-[52ch] text-[17px] leading-[1.6] text-white/75 md:text-[18px]">
                  Pasamos por el analizador de Axium las webs de las 100
                  empresas con mejor reputación corporativa del país, según el
                  ranking Merco Empresas Perú 2026. Medimos lo que nota
                  cualquier visita y lo que lee Google.
                </p>
                <p className="mt-5 text-[14.5px] tabular-nums text-white/60">
                  {M.incluidas} webs en la muestra y {M.conResultado} medidas{" "}
                  {PERIODO}.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={ANALIZADOR}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-[#060C20] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/90 active:scale-[0.97]"
                  >
                    Medir mi web gratis
                  </a>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
                    {[
                      ["Cómo se hizo", "#metodo"],
                      ["Los datos (CSV)", "#datos"],
                      ["Cómo citarlo", "#cita"],
                    ].map(([texto, href]) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="inline-flex min-h-11 items-center text-white/85 underline decoration-white/35 underline-offset-4 transition-colors duration-200 hover:text-white hover:decoration-white"
                        >
                          {texto}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* the six figures, for whoever only has ten seconds */}
            <div className="mt-16 md:mt-20">
              <h2 className="text-[15px] font-medium text-white/80">
                Las seis cifras
              </h2>
              <ol className="mt-4 grid gap-x-16 md:grid-cols-2">
                {SEIS.map((t) => (
                  <li key={t.id} className="border-white/12 border-t">
                    <a
                      href={`#${t.id}`}
                      className="group grid min-h-14 grid-cols-[5.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-3.5 focus-visible:outline-2 focus-visible:outline-white/60"
                    >
                      <span
                        className="text-[22px] leading-none tracking-[-0.02em] tabular-nums"
                        style={titular}
                      >
                        {pct(t.cifra)}
                      </span>
                      <span className="text-[15px] leading-[1.4] text-white/75 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-white">
                        {t.corto}
                      </span>
                      <span className="text-[13px] tabular-nums text-white/60">
                        {t.cifra.k} de {t.cifra.n}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · Speed: the LCP of real users on Google's bands */}
      <section
        id={lcp.id}
        data-nav-theme="light"
        className="scroll-mt-16 bg-white text-[#060C20]"
      >
        <div className="container-section">
          <div className="content-section grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Cifra t={lcp} tono="claro" />
              <Base t={lcp} tono="claro">
                Es lo que espera la mayoría de las visitas reales (percentil 75)
                hasta ver la foto o el titular principal. Google considera bueno
                hasta 2,5 s; la mediana de estas webs es{" "}
                {LCP.mediana ? segundos(LCP.mediana) : "sin dato"}.
              </Base>
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <LineaLcp />
              <Leyenda
                forma="celular"
                tono="claro"
                lleno="de 2,5 a 4 s"
                fuerte="más de 4 s"
                vacio="hasta 2,5 s"
              />
              <p className="mt-3 max-w-[60ch] text-pretty text-[13.5px] leading-[1.5] text-[#060C20]/65">
                Un celular por web, apilado en el tramo de Google que le toca:
                las tres columnas tienen el mismo ancho y cuenta la altura de
                cada pila. La regla de abajo es la única escala de tiempo.
              </p>
              <div className="mt-6">
                <Compartir texto={textoParaCompartir(lcp)} ancla={lcp.id} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · What a visitor sees on the home page */}
      <section data-nav-theme="light" className="bg-[#F2F4F8] text-[#060C20]">
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <h2 className="titulo-seccion max-w-[20ch]">
              Lo que se ve en la portada
            </h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-[#060C20]/70">
              Cada web marcada se volvió a abrir con un navegador, bajando hasta
              el pie, y solo cuenta si tampoco aparece ahí. Se miden las{" "}
              {M.peru} webs que el analizador reconoce como del Perú.
            </p>
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <article
                id={libro.id}
                className="scroll-mt-24 bg-white p-6 sm:p-10 lg:col-span-7"
              >
                <Cifra t={libro} tono="claro" como="h3" />
                <Unidades
                  cifra={libro.cifra}
                  forma="pagina"
                  cols={13}
                  colsMovil={13}
                  tono="claro"
                  className="mt-10 max-w-[452px]"
                />
                <Leyenda
                  forma="pagina"
                  tono="claro"
                  lleno="no lo muestra en la portada"
                  vacio="lo muestra"
                />
                <Base t={libro} tono="claro">
                  Ni un enlace ni una mención en la página de inicio. El
                  analizador lo marcó en {C.libroSinVerificar.k}; al abrir cada
                  una con un navegador hasta el pie,{" "}
                  {C.libroSinVerificar.k - C.libro.k} sí lo tenían y no se
                  cuentan. La cifra mide lo que se ve en la portada, no si una
                  empresa cumple la ley.
                </Base>
                <div className="mt-6">
                  <Compartir
                    texto={textoParaCompartir(libro)}
                    ancla={libro.id}
                  />
                </div>
              </article>
              <article
                id={priv.id}
                className="flex scroll-mt-24 flex-col bg-white p-6 sm:p-10 lg:col-span-5"
              >
                <Cifra t={priv} tono="claro" como="h3" />
                <Unidades
                  cifra={priv.cifra}
                  forma="pagina"
                  cols={13}
                  colsMovil={13}
                  tono="claro"
                  className="mt-10 max-w-[452px]"
                />
                <Leyenda
                  forma="pagina"
                  tono="claro"
                  lleno="no la menciona"
                  vacio="la menciona"
                />
                <Base t={priv} tono="claro">
                  Ni «privacidad» ni «datos personales» en el texto o los
                  enlaces de la portada. La mayoría sí la menciona:{" "}
                  {priv.cifra.n - priv.cifra.k} de {priv.cifra.n}.
                </Base>
                <div className="mt-6 lg:mt-auto lg:pt-6">
                  <Compartir texto={textoParaCompartir(priv)} ancla={priv.id} />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · What Google reads: the colour chapter, in Axium blue */}
      <section
        data-nav-theme="dark"
        className="text-white"
        style={{ backgroundColor: AZUL, backgroundImage: AZUL_FONDO }}
      >
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <h2 className="titulo-seccion max-w-[20ch]">Lo que lee Google</h2>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-white/90">
              En las {M.cargaron} webs que dejaron entrar al analizador: la
              portada y hasta 10 páginas más de cada una.
            </p>
            <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-20">
              <article id={jsonld.id} className="scroll-mt-24">
                <Cifra t={jsonld} tono="azul" como="h3" />
                <div className="mt-10">
                  <BloqueOrganizacion />
                  <p className="mt-3 text-[13.5px] text-white/90">
                    El bloque que Google lee para saber qué empresa es. En{" "}
                    {jsonld.cifra.k} portadas no está.
                  </p>
                </div>
                <Unidades
                  cifra={jsonld.cifra}
                  forma="pagina"
                  cols={13}
                  colsMovil={13}
                  tono="azul"
                  className="mt-8 max-w-[452px]"
                />
                <Leyenda
                  forma="pagina"
                  tono="azul"
                  lleno="sin el bloque"
                  vacio="con el bloque"
                />
                <Base t={jsonld} tono="azul">
                  La portada no declara Organization ni un tipo de negocio local
                  de schema.org, que Google usa para entender el nombre, el logo
                  y los datos de la marca.
                </Base>
                <div className="mt-6">
                  <Compartir
                    texto={textoParaCompartir(jsonld)}
                    ancla={jsonld.id}
                    tono="azul"
                  />
                </div>
              </article>
              <article id={meta.id} className="scroll-mt-24">
                <Cifra t={meta} tono="azul" como="h3" />
                <div className="mt-10">
                  <Resultado />
                  <p className="mt-3 text-[13.5px] text-white/90">
                    Ejemplo: sin meta descripción, Google arma el resumen con un
                    trozo cualquiera del texto.
                  </p>
                </div>
                <Unidades
                  cifra={meta.cifra}
                  forma="pagina"
                  cols={13}
                  colsMovil={13}
                  tono="azul"
                  className="mt-8 max-w-[452px]"
                />
                <Leyenda
                  forma="pagina"
                  tono="azul"
                  lleno="con páginas sin descripción"
                  vacio="todas con descripción"
                />
                <Base t={meta} tono="azul">
                  Al menos una de las páginas revisadas no trae meta
                  descripción.
                </Base>
                <div className="mt-6">
                  <Compartir
                    texto={textoParaCompartir(meta)}
                    ancla={meta.id}
                    tono="azul"
                  />
                </div>
              </article>
            </div>
            <div className="mt-16 flex flex-col gap-5 border-white/25 border-t pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p
                className="max-w-[34ch] text-pretty text-[22px] leading-[1.25] tracking-[-0.015em] md:text-[26px]"
                style={titular}
              >
                Las seis cosas que mide este estudio, medidas en tu web.
              </p>
              <a
                href={ANALIZADOR}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center self-start rounded-full bg-white px-6 text-[15px] font-medium text-[#004C9F] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/90 active:scale-[0.97] sm:self-auto"
              >
                Analizar mi web gratis
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5 · The rest, and where each base comes from */}
      <section data-nav-theme="light" className="bg-white text-[#060C20]">
        <div className="container-section">
          <div className="content-section grid gap-16 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
            <figure>
              <figcaption>
                <h2
                  className="text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[30px]"
                  style={titular}
                >
                  Lo demás que revisó el analizador
                </h2>
                <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.6] text-[#060C20]/70">
                  En cuántas webs apareció cada problema, sobre las que dejaron
                  entrar al analizador (el RUC, sobre las del Perú). Todas usan
                  https. Son detecciones automáticas que no se revisaron a mano:
                  las dos que sí se revisaron, el Libro y la privacidad, bajaron
                  al abrir cada web con un navegador.
                </p>
              </figcaption>
              <ul className="mt-8 space-y-5">
                {OTRAS.map((o) => (
                  <Barra
                    key={o.etiqueta}
                    etiqueta={o.etiqueta}
                    valor={o.cifra.pct ?? 0}
                    k={o.cifra.k}
                    n={o.cifra.n}
                  />
                ))}
              </ul>
            </figure>
            <figure>
              <figcaption>
                <h2
                  className="text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[30px]"
                  style={titular}
                >
                  La base de cada cifra
                </h2>
                <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.6] text-[#060C20]/70">
                  De las {M.ranking} empresas del ranking a las webs que entran
                  en cada medición. Muchas empresas grandes filtran los robots
                  que no conocen: no las contamos como «malas».
                </p>
              </figcaption>
              <ol className="mt-8 space-y-4">
                {embudo.map(([n, t]) => (
                  <li
                    key={t}
                    className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-x-4"
                  >
                    <span
                      className="text-[26px] leading-none tracking-[-0.02em] tabular-nums"
                      style={titular}
                    >
                      {n}
                    </span>
                    <span>
                      <span className="block text-[15px] leading-[1.35] text-[#060C20]/80">
                        {t}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-2 block h-1.5 rounded-full bg-[#060C20]/[0.07]"
                      >
                        <span
                          className="block h-full rounded-full bg-[#060C20]"
                          style={{ width: `${(n / M.ranking) * 100}%` }}
                        />
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </div>
      </section>

      {/* 6 · Method, limits and data: folded, for whoever wants to check */}
      <section
        id="metodo"
        data-nav-theme="light"
        className="scroll-mt-16 bg-[#F2F4F8] text-[#060C20]"
      >
        <div className="container-section">
          <div className="content-section grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="titulo-seccion max-w-[20ch]">Cómo se hizo</h2>
              <div className="mt-10 border-[#060C20]/12 border-b">
                <Plegable titulo="La muestra">
                  <p>
                    Las {M.ranking} empresas del{" "}
                    <a
                      href={F.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={enlace}
                    >
                      {F.nombre}
                    </a>
                    , un ranking público de reputación corporativa con un
                    informe de verificación independiente, consultado el{" "}
                    {fecha(F.consultado)}. Lo elegimos porque cualquiera puede
                    rehacer la lista y porque son empresas con recursos: lo que
                    les pasa a ellas suele pasarle también al resto.
                  </p>
                  <p>
                    De cada empresa medimos la web que usa en el Perú: su
                    dominio peruano o, si no tiene, su web corporativa o la
                    sección Perú de su web global. {M.excluidas} quedaron fuera
                    porque no tienen una web propia para el Perú (solo una
                    global o regional, o varias marcas sin web de la empresa).
                    Quedaron {M.incluidas}.
                  </p>
                </Plegable>
                <Plegable titulo="Cómo se midió">
                  <p>
                    Con el motor de{" "}
                    <a
                      href={ANALIZADOR}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={enlace}
                    >
                      Axium SEO
                    </a>
                    , el mismo que usa la herramienta gratis, {PERIODO}. Una
                    sola pasada por web: la portada y hasta 10 páginas más, con
                    un robot que se identifica como AxiumSEO y respeta
                    robots.txt, y una web a la vez.
                  </p>
                  <p>
                    {M.noLeidas} de las {M.incluidas} webs no dejaron leer su
                    portada a nuestro robot: {M.bloqueo403} respondieron con un
                    bloqueo, {M.certificado} con un certificado que el
                    analizador no aceptó y{" "}
                    {M.noLeidas - M.bloqueo403 - M.certificado} con un error o
                    sin respuesta. Quedan fuera de las cifras que necesitan leer
                    la página ({M.cargaron} webs). Las de velocidad con usuarios
                    reales sí las incluyen, porque vienen de Google y no de
                    nuestro robot.
                  </p>
                  <ul className="list-disc space-y-3 pl-5">
                    <li>
                      <strong className="font-semibold text-[#060C20]">
                        Velocidad con usuarios reales:
                      </strong>{" "}
                      el informe de experiencia de usuarios de Chrome (CrUX) que
                      entrega PageSpeed Insights para la portada, en celular.
                      Pasa las Core Web Vitals si LCP ≤ 2,5 s, INP ≤ 200 ms y
                      CLS ≤ 0,1 en el percentil 75. Las webs sin tráfico
                      suficiente no tienen este dato y no cuentan.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#060C20]">
                        Libro de Reclamaciones y privacidad:
                      </strong>{" "}
                      la palabra «reclamaciones» o «privacidad» (o «datos
                      personales») en el texto o los enlaces de la portada,
                      incluido el texto alternativo de una imagen enlazada. Se
                      miden las webs que el analizador reconoce como del Perú,
                      por su dominio .pe o porque su portada nombra al Perú o a
                      una ciudad peruana ({M.peru}).
                    </li>
                    <li>
                      <strong className="font-semibold text-[#060C20]">
                        Datos estructurados:
                      </strong>{" "}
                      un bloque JSON-LD de schema.org con Organization o un tipo
                      de negocio local en la portada.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#060C20]">
                        El resto
                      </strong>{" "}
                      (descripciones, títulos, RUC, sitemap, www, https y el
                      texto que solo aparece con JavaScript) son las reglas del
                      analizador tal como las ve cualquiera en{" "}
                      <a
                        href={`${ANALIZADOR}/ayuda/problemas`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={enlace}
                      >
                        su lista de problemas
                      </a>
                      .
                    </li>
                  </ul>
                </Plegable>
                <Plegable titulo="Lo que este estudio no dice">
                  <p>
                    No nombra a ninguna empresa ni arma un ranking: publica
                    porcentajes. Tampoco mide si una empresa cumple la ley. El
                    Libro de Reclamaciones es obligatorio para quien atiende a
                    consumidores, y varias de estas empresas solo venden a otras
                    empresas; la cifra dice cuántas lo muestran en su portada,
                    nada más.
                  </p>
                  <p>
                    Las webs cambian: estas cifras se midieron {PERIODO}.
                    Tampoco medimos si aparecen en Google por su servicio,
                    porque eso exige consultar Google por cada búsqueda y no
                    queríamos estimarlo.
                  </p>
                </Plegable>
              </div>
            </div>

            <aside
              id="datos"
              className="scroll-mt-24 self-start bg-white p-6 sm:p-8 lg:col-span-5 lg:mt-[76px]"
            >
              <h2
                className="text-[24px] leading-[1.2] tracking-[-0.015em]"
                style={titular}
              >
                Los datos
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#060C20]/70">
                La tabla por web, sin nombres y en orden aleatorio. Con ella se
                rehacen las seis cifras principales. Puedes usarla y citarla
                mencionando la fuente, con licencia{" "}
                <a
                  href="https://creativecommons.org/licenses/by/4.0/deed.es"
                  target="_blank"
                  rel="noopener noreferrer license"
                  className={enlace}
                >
                  CC BY 4.0
                </a>
                .
              </p>
              <a
                href={DATOS_CSV}
                download
                className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#060C20] px-6 text-[15px] font-medium text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#0A2A6E] active:scale-[0.97]"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 2.5V10M5 7.2l3 3 3-3M3.5 13h9" />
                </svg>
                Descargar los datos (CSV)
              </a>
              <p
                id="cita"
                className="mt-8 scroll-mt-28 text-[14px] font-medium text-[#060C20]"
              >
                Cómo citarlo
              </p>
              <p className="mt-2 bg-[#F2F4F8] p-4 text-[14.5px] leading-[1.55] text-[#060C20]/80">
                {CITA}
              </p>
              <div className="mt-4">
                <Compartir
                  texto={CITA}
                  soloCopiar
                  etiqueta="Copiar la cita"
                  hecho="Cita copiada"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 7 · Close */}
      <section
        data-nav-theme="dark"
        className="text-white"
        style={{ backgroundColor: NOCHE }}
      >
        <div className="container-section">
          <div className="content-section py-20 md:py-24">
            <h2 className="titulo-seccion max-w-[18ch]">
              Mide tu web con el mismo analizador
            </h2>
            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-white/75">
              Es gratis, no pide cuenta y te dice qué arreglar primero.
            </p>
            <a
              href={ANALIZADOR}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-white px-6 py-3 text-[15px] font-medium text-[#060C20] transition-colors hover:bg-white/90"
            >
              Analizar mi web gratis
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
