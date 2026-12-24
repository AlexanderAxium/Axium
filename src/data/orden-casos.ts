/**
 * The order of the portfolio (Alexander's priority between his projects). A plain data module, so a server
 * component can read it without pulling the case content, which lives in a client module.
 *
 * Orden de casos en la lista (fintrace = 13º, justo delante de ambientalpe).
 */
export const CASE_ORDER: string[] = [
  // Productos propios (también son los highlights del home)
  "rematch",
  "lumiolearn",
  "bookit",
  "vendiq",
  // Clientes: Aurore primero, por pedido de Alexander; Alyer detrás, el único
  // caso de identidad pura (marca, manual, merch y brochure, sin pantallas).
  "aurore",
  "alyer",
  "anjsports",
  "maintech",
  // Dialo y Villacer intercambiados (Alexander, 2026-12-16)
  "dialo",
  "fenalsa",
  "3bprofactory",
  // Dakota Fit, nuevo (2026-12-16), junto a las tiendas
  "dakotafit",
  "toliveagain",
  "fintrace",
  "villacer",
  // Sportt y AmbientalPE intercambiados (Alexander, 2026-10-07: «sportt intercambia con
  // ambientalpe»)
  "sportt",
  "innersoulbright",
  "clefast",
  "happyart",
  "redesvip",
  "ambientalpe",
  // Daesur y Luján intercambiados (Alexander, 2026-10-21: «daesur sufrió un refactoring, ponlo
  // en la página principal, cámbialo por vitivinícola»): Daesur sube a la página 1
  "daesurmotors",
  // JCP y Huarmis suben a la página 1; Rumi, Decibeles y Ventanas Antiruido bajan a la 2 (Alexander, 2026-11-19)
  "jcpingenieros",
  "huarmis",
  "cesaracosta",
  // Q-Control al medio y Estrategia GS entre los últimos (Alexander, 2026-12-22)
  "qcontrol",
  // Capptura y Feniz intercambiados y VitalChain en el lugar de Villacer (Alexander, 2026-11-19)
  "capptura",
  "transportesrumi",
  "antiruidopvc",
  "ventanasantiruido",
  "vitalchain",
  "feniz",
  // University budgeting system, new (Alexander, 2026-12-22): no client name and no link to the system
  "sistema-de-presupuesto-universitario",
  "blendet",
  "firstautomation",
  "volveravivir",
  "podologiemtk",
  "enrafmedica",
  "moviflex",
  "jarumi",
  "favorygracia",
  "hotelesparaiso",
  "qintitec",
  "lifetoursfl",
  "comunicarte",
  "ghiperu",
  "estrategiags",
  "siclo",
  "web-scraping-ai",
  "feedback-management",
];
