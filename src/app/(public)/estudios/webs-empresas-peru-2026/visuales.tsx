import type { CSSProperties } from "react";
import { type Cifra, LCP, segundos } from "./cifras";
import s from "./estudio.module.css";

/**
 * The charts of the study, one per headline figure. One unit per website in the denominator, and only
 * two units in the whole page so the eye learns them once: a phone for the speed figures (measured on
 * mobile) and a page for what was read on the home pages. The ones a figure counts are filled with
 * Axium's iridescent, first k in a row, so «68 of 74» reads without counting; every grid carries its
 * legend. Server components: the HTML already carries the finished chart; the filling is CSS
 * (estudio.module.css).
 */

type Tono = "claro" | "oscuro" | "azul";
type Forma = "celular" | "pagina";
type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** n units, the first k filled */
export function Unidades({
  cifra,
  forma,
  cols,
  colsMovil,
  tono,
  gap,
  className = "",
}: {
  cifra: Cifra;
  forma: Forma;
  cols: number;
  colsMovil: number;
  tono: Tono;
  gap?: number;
  className?: string;
}) {
  const vars: Vars = { "--cols": cols, "--cols-m": colsMovil };
  if (gap !== undefined) vars["--gap"] = `${gap}px`;
  return (
    <div
      className={`${s.grid} ${s[tono]} ${s.llena} aparecer ${className}`}
      style={vars}
      aria-hidden="true"
    >
      {Array.from({ length: cifra.n }, (_, i) => (
        <span
          // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length unit chart, units never reorder
          key={i}
          className={`${s.u} ${s[forma]} ${i < cifra.k ? s.on : ""}`}
          style={{ "--i": i } as Vars}
        />
      ))}
    </div>
  );
}

/** What a filled and an empty unit mean, under every grid */
export function Leyenda({
  forma,
  tono,
  lleno,
  fuerte,
  vacio,
  muestra: tonoMuestra = tono,
}: {
  forma: Forma;
  tono: Tono;
  lleno: string;
  /** a second, darker filled unit (the LCP «poor» band) */
  fuerte?: string;
  vacio: string;
  /** palette of the swatches when the chart differs from the text's tone (the iso drawing) */
  muestra?: Tono;
}) {
  const texto =
    tono === "claro"
      ? "text-[#060C20]/70"
      : tono === "azul"
        ? "text-white/90"
        : "text-white/70";
  const muestra = `${s.u} ${s[forma]} ${s.muestra} shrink-0`;
  return (
    <p
      className={`${s[tonoMuestra]} mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] ${texto}`}
    >
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className={`${muestra} ${s.on}`} />
        {lleno}
      </span>
      {fuerte && (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`${muestra} ${s.on} ${s.fuerte}`}
          />
          {fuerte}
        </span>
      )}
      <span className="inline-flex items-center gap-2">
        <span aria-hidden="true" className={muestra} />
        {vacio}
      </span>
    </p>
  );
}

// ── The hero drawing: the 74 phones lying on a table, in the isometric line-and-iridescent language
// of the home's service drawings (servicios-seis). Same projection and the same five gradient stops;
// copied here as a few pure functions because that module is a client component.
type V3 = [number, number, number];
const C30 = Math.cos(Math.PI / 6);
const iso = ([x, y, z]: V3): [number, number] => [
  (x - y) * C30,
  (x + y) * 0.5 - z,
];
const poli = (pts: V3[], cerrado = true) =>
  `M${pts
    .map((p) =>
      iso(p)
        .map((n) => n.toFixed(2))
        .join(" ")
    )
    .join(" L")}${cerrado ? " Z" : ""}`;
function aristas([x, y, z]: V3, [w, d, h]: V3) {
  const b: V3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  const t = b.map(([a, c]) => [a, c, z + h] as V3);
  return [
    poli(b),
    poli(t),
    ...b.map((p, i) => poli([p, t[i] as V3], false)),
  ].join(" ");
}
/** The three visible faces of a solid box: front (y+d), side (x+w), top */
function caras([x, y, z]: V3, [w, d, h]: V3) {
  return [
    poli([
      [x, y + d, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ]),
    poli([
      [x + w, y, z],
      [x + w, y + d, z],
      [x + w, y + d, z + h],
      [x + w, y, z + h],
    ]),
    poli([
      [x, y, z + h],
      [x + w, y, z + h],
      [x + w, y + d, z + h],
      [x, y + d, z + h],
    ]),
  ];
}

export function CelularesIso({
  cifra,
  cols = 10,
  className = "",
}: {
  cifra: Cifra;
  cols?: number;
  className?: string;
}) {
  const [W, D, H, PX, PY] = [7, 12.4, 1.3, 10, 15.6];
  const filas = Math.ceil(cifra.n / cols);
  const resto = cifra.n % cols;
  const piezas = Array.from({ length: cifra.n }, (_, i) => {
    const ultima = resto > 0 && i >= cifra.n - resto;
    const x = ((i % cols) + (ultima ? cols - resto : 0)) * PX;
    const y = Math.floor(i / cols) * PY;
    return { i, x, y, on: i < cifra.k };
  }).sort((a, b) => a.x + a.y - (b.x + b.y)); // back to front
  const mesa = poli([
    [-5, -5, 0],
    [cols * PX + 2, -5, 0],
    [cols * PX + 2, filas * PY + 1, 0],
    [-5, filas * PY + 1, 0],
  ]);
  // frame from the table's corners
  const esquinas = [
    iso([-5, -5, 0]),
    iso([cols * PX + 2, -5, 0]),
    iso([cols * PX + 2, filas * PY + 1, 0]),
    iso([-5, filas * PY + 1, 0]),
  ];
  const xs = esquinas.map((p) => p[0]);
  const ys = esquinas.map((p) => p[1]);
  const vb = [
    Math.min(...xs) - 2,
    Math.min(...ys) - 4,
    Math.max(...xs) - Math.min(...xs) + 4,
    Math.max(...ys) - Math.min(...ys) + 8,
  ]
    .map((n) => n.toFixed(1))
    .join(" ");
  const DIRS = [
    { x1: 0, y1: 0, x2: 1, y2: 1 },
    { x1: 0, y1: 1, x2: 1, y2: 0 },
    { x1: 0.2, y1: 0, x2: 0.8, y2: 1 },
  ];
  return (
    <svg
      viewBox={vb}
      className={`${s.iso} block h-auto w-full ${className}`}
      aria-hidden="true"
    >
      <defs>
        {DIRS.map((d, i) => (
          <linearGradient
            key={`${d.x1}${d.y1}${d.x2}${d.y2}`}
            id={`iso-ir${i}`}
            {...d}
          >
            <stop offset="0.02" stopColor="#060C20" />
            <stop offset="0.3" stopColor="#005BEA" />
            <stop offset="0.52" stopColor="#7ECFC3" />
            <stop offset="0.74" stopColor="#CDD6F4" />
            <stop offset="0.94" stopColor="#EEF1F7" />
          </linearGradient>
        ))}
      </defs>
      <path
        d={mesa}
        fill="none"
        stroke="rgba(255,255,255,.5)"
        strokeWidth={0.45}
        strokeDasharray="0.1 1.6"
        strokeLinecap="round"
      />
      {piezas.map((p) => {
        const notch = poli(
          [
            [p.x + W * 0.32, p.y + 1.4, H],
            [p.x + W * 0.68, p.y + 1.4, H],
          ],
          false
        );
        return p.on ? (
          <g key={p.i} className={s.solido} style={{ "--i": p.i } as Vars}>
            {caras([p.x, p.y, 0], [W, D, H]).map((d, j) => (
              <path
                key={d}
                d={d}
                fill={`url(#iso-ir${j === 2 ? 0 : j === 0 ? 1 : 2})`}
                stroke="rgba(255,255,255,.55)"
                strokeWidth={0.18}
                strokeLinejoin="round"
              />
            ))}
            <path
              d={notch}
              stroke="rgba(255,255,255,.85)"
              strokeWidth={0.35}
              strokeLinecap="round"
            />
          </g>
        ) : (
          <path
            key={p.i}
            d={`${aristas([p.x, p.y, 0], [W, D, H])} ${notch}`}
            fill="none"
            stroke="rgba(255,255,255,.82)"
            strokeWidth={0.32}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

/**
 * LCP of real users in Google's three bands: three columns of equal width, one phone per website, so
 * the height of each pile is its count. Below, the seconds ruler with Google's thresholds and the
 * median, which is the only thing placed on a time scale.
 */
export function LineaLcp() {
  const total = LCP.bueno + LCP.mejorable + LCP.malo;
  const FIN = 6; // seconds on the ruler; the last band is open-ended («más de 4 s»)
  const tramos = [
    {
      nombre: "Bueno",
      rango: "hasta 2,5 s",
      k: LCP.bueno,
      lleno: false,
      fuerte: false,
    },
    {
      nombre: "Mejorable",
      rango: "de 2,5 a 4 s",
      k: LCP.mejorable,
      lleno: true,
      fuerte: false,
    },
    {
      nombre: "Malo",
      rango: "más de 4 s",
      k: LCP.malo,
      lleno: true,
      fuerte: true,
    },
  ];
  const mediana = LCP.mediana ? (LCP.mediana / 1000 / FIN) * 100 : null;
  let i = 0;
  return (
    <figure
      className={`${s.claro} ${s.llena} aparecer`}
      aria-label={`${tramos.map((t) => `${t.nombre} (${t.rango}): ${t.k} de ${total} webs`).join("; ")}. Mediana: ${LCP.mediana ? segundos(LCP.mediana) : "sin dato"}.`}
    >
      <div className="grid grid-cols-3 gap-3 sm:gap-6" aria-hidden="true">
        {tramos.map((t, j) => (
          <div
            key={t.nombre}
            className={`${s.tramo} ${s[`banda${j}` as "banda0"]}`}
          >
            {Array.from({ length: t.k }, () => {
              const n = i++;
              return (
                <span
                  key={n}
                  className={`${s.u} ${s.celular} ${t.lleno ? s.on : ""} ${t.fuerte ? s.fuerte : ""}`}
                  style={{ "--i": n } as Vars}
                />
              );
            })}
          </div>
        ))}
      </div>
      <figcaption className="mt-4 grid grid-cols-3 gap-3 sm:gap-6">
        {tramos.map((t) => (
          <div key={t.nombre} className="text-[14px] leading-[1.4]">
            <span className="block font-semibold text-[#060C20]">
              {t.nombre}
            </span>
            <span className="block text-[#060C20]/70">{t.rango}</span>
            <span
              className="mt-1 block text-[22px] leading-none tabular-nums text-[#060C20]"
              style={{ fontFamily: "var(--font-family-heading)" }}
            >
              {t.k}
              <span className="text-[14px] text-[#060C20]/65"> de {total}</span>
            </span>
          </div>
        ))}
      </figcaption>

      {/* the seconds ruler: Google's thresholds and the median */}
      <div className="mt-10" aria-hidden="true">
        <div className="relative h-9">
          {mediana !== null && (
            <span
              className="absolute bottom-0 flex flex-col items-center"
              style={{ left: `${mediana}%`, transform: "translateX(-50%)" }}
            >
              <span className="whitespace-nowrap rounded-full bg-[#060C20] px-2.5 py-1 text-[12.5px] font-medium leading-none text-white">
                mediana {segundos(LCP.mediana)}
              </span>
              <span className="h-2 w-px bg-[#060C20]" />
            </span>
          )}
        </div>
        <div className="flex h-2 overflow-hidden rounded-full">
          <span
            className="h-full bg-[#060C20]/12"
            style={{ width: "41.67%" }}
          />
          <span className="h-full bg-[#005BEA]" style={{ width: "25%" }} />
          <span className="h-full bg-[#0A2A6E]" style={{ width: "33.33%" }} />
        </div>
        <div className="relative mt-2 h-5 text-[13px] tabular-nums text-[#060C20]/70">
          {[
            [0, "0 s"],
            [2.5, "2,5 s"],
            [4, "4 s"],
          ].map(([v, t]) => (
            <span
              key={String(v)}
              className="absolute top-0"
              style={{
                left: `${(Number(v) / FIN) * 100}%`,
                transform: v === 0 ? undefined : "translateX(-50%)",
              }}
            >
              {t}
            </span>
          ))}
          <span className="absolute top-0 right-0">6 s o más</span>
        </div>
      </div>
    </figure>
  );
}

/** A search result as Google draws it, with the description it makes up when the page has none */
export function Resultado() {
  return (
    <div
      className="rounded-2xl bg-white p-5 text-left shadow-[0_18px_50px_-24px_rgba(0,8,40,0.6)] sm:p-6"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3">
        <span className="size-7 shrink-0 rounded-full border border-[#060C20]/15 bg-[#F2F4F8]" />
        <span className="min-w-0">
          <span className="block h-2 w-24 rounded-full bg-[#060C20]/25" />
          <span className="mt-1.5 block h-1.5 w-40 max-w-full rounded-full bg-[#060C20]/12" />
        </span>
      </div>
      <span className="mt-4 block h-3 w-[78%] rounded-full bg-[#0068C2]/70" />
      <p className="mt-3 text-[13.5px] leading-[1.5] text-[#4D5156]">
        Inicio · Nosotros · Servicios · Contáctanos · © 2026 Todos los derechos
        reservados · Política de cookies · Trabaja con nosotros…
      </p>
    </div>
  );
}

/** The JSON-LD block Google reads to know which company a site belongs to, with its fields empty */
export function BloqueOrganizacion() {
  const linea = "block h-2 rounded-full bg-[#060C20]/12";
  return (
    <div
      className="rounded-2xl bg-white p-5 text-left text-[13.5px] leading-[1.9] text-[#4D5156] shadow-[0_18px_50px_-24px_rgba(0,8,40,0.6)] sm:p-6"
      aria-hidden="true"
    >
      <span className="block text-[#0068C2]">
        {'<script type="application/ld+json">'}
      </span>
      <span className="block pl-4">
        {'"@type": '}
        <span className="text-[#060C20]">{'"Organization",'}</span>
      </span>
      {['"name"', '"logo"', '"url"'].map((k) => (
        <span key={k} className="flex items-center gap-3 pl-4">
          {k}:
          <span className={`${linea} w-28`} />
        </span>
      ))}
      <span className="block text-[#0068C2]">{"</script>"}</span>
    </div>
  );
}
