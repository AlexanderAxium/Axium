import type { IdServicio } from "~/data/servicios-paginas";
import type { TextoPorIdioma } from "~/lib/alt";

/**
 * Qué servicios de Axium hizo cada caso de éxito, para el bloque «Servicios de este proyecto» de su
 * ficha (SEO-78, 2026-11-13): cada caso enlaza a la página del servicio, y el servicio recibe el
 * enlace desde el trabajo que lo demuestra. El primero es el principal. Sale de lo que dice la
 * ficha de cada caso (src/data/cases/<slug>.json: `services`, `platform`), no de lo que convendría
 * posicionar: un caso de marca sin web no enlaza a desarrollo web. Las tiendas enlazan a Tiendas virtuales
 * (SEO-87, 2026-11-30) y las webs informativas a Diseño de páginas web.
 *
 * Un caso nuevo se agrega aquí; `<ServiciosDelCaso caso="…" />` no compila con un slug que falte.
 */
export const SERVICIOS_DEL_CASO = {
  alyer: ["marca"],
  ambientalpe: ["web", "software", "empresariales"],
  anjsports: ["tiendas"],
  antiruidopvc: ["web"],
  aurore: ["marca", "tiendas"],
  blendet: ["web"],
  bookit: ["software", "web", "apps"],
  capptura: ["web"],
  cesaracosta: ["web"],
  clefast: ["tiendas"],
  comunicarte: ["web"],
  "sistema-de-presupuesto-universitario": ["empresariales", "sistemasWeb"],
  daesurmotors: ["web", "tiendas"],
  dakotafit: ["tiendas", "web"],
  dialo: ["software", "ia"],
  "3bprofactory": ["tiendas"],
  enrafmedica: ["web"],
  favorygracia: ["web"],
  estrategiags: ["web"],
  "feedback-management": ["software", "sistemasWeb"],
  fenalsa: ["web"],
  feniz: ["software", "sistemasWeb", "ia"],
  fintrace: ["software", "empresariales"],
  firstautomation: ["web"],
  ghiperu: ["web"],
  happyart: ["tiendas", "marca"],
  hotelesparaiso: ["web"],
  huarmis: ["web"],
  innersoulbright: ["web"],
  jarumi: ["web"],
  jcpingenieros: ["web"],
  lifetoursfl: ["web"],
  lumiolearn: ["software", "ia", "apps"],
  maintech: ["marca", "web"],
  moviflex: ["web"],
  podologiemtk: ["web"],
  qcontrol: ["software", "web"],
  qintitec: ["web"],
  redesvip: ["web"],
  rematch: ["software", "web", "apps"],
  siclo: ["software", "empresariales"],
  sportt: ["tiendas"],
  toliveagain: ["web"],
  transportesrumi: ["web", "marca"],
  vendiq: ["software", "tiendas"],
  ventanasantiruido: ["web"],
  villacer: ["web", "marca"],
  vitalchain: ["web"],
  volveravivir: ["web"],
  "web-scraping-ai": ["ia", "software"],
} as const satisfies Record<string, readonly IdServicio[]>;

export type SlugCaso = keyof typeof SERVICIOS_DEL_CASO;

/** El texto del enlace: dice qué hay en la página del servicio, no «ver más». */
export const ANCLA_SERVICIO: Record<IdServicio, TextoPorIdioma> = {
  web: {
    es: "Diseño de páginas web",
    en: "Website design",
    pt: "Criação de sites",
  },
  tiendas: {
    es: "Tiendas virtuales",
    en: "Online stores",
    pt: "Lojas virtuais",
  },
  apps: {
    es: "Desarrollo de aplicaciones móviles",
    en: "App development and UX/UI design",
    pt: "Desenvolvimento de apps e design UX/UI",
  },
  software: {
    es: "Desarrollo de software a medida",
    en: "Custom software development",
    pt: "Desenvolvimento de software sob medida",
  },
  ia: {
    es: "Inteligencia artificial para empresas",
    en: "Artificial intelligence for businesses",
    pt: "Inteligência artificial para empresas",
  },
  iot: {
    es: "Soluciones IoT para empresas",
    en: "IoT solutions for businesses",
    pt: "Soluções IoT para empresas",
  },
  cloud: {
    es: "Cloud, seguridad y soporte técnico",
    en: "Cloud, security and technical support",
    pt: "Cloud, segurança e suporte técnico",
  },
  sistemasWeb: {
    es: "Desarrollo de sistemas web",
    en: "Web systems development",
    pt: "Desenvolvimento de sistemas web",
  },
  empresariales: {
    es: "Sistemas empresariales a medida",
    en: "Custom business systems",
    pt: "Sistemas empresariais sob medida",
  },
  marca: {
    es: "Branding y marketing digital",
    en: "Branding and digital marketing",
    pt: "Branding e marketing digital",
  },
};
