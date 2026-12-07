/**
 * Los datos legales de la empresa, tal como figuran en SUNAT (Alexander, 2026-10-23). Un solo
 * lugar para el pie, las páginas legales y los datos estructurados. El domicilio fiscal se
 * publica solo hasta la provincia: el que hay («Int. 3 Lote 41») no tiene calle todavía.
 */
export const EMPRESA = {
  razonSocial: "AXIUM S.A.C.",
  ruc: "20615157539",
  domicilio: "Callao, Perú",
  /**
   * Año en que Axium empezó a trabajar: va como `foundingDate` del Organization. Alexander,
   * 2026-12-07 (SEO-135): «inició hace 5 años». La S.A.C. se inscribió después en SUNAT
   * (inicio de actividades 2025-12-01, lo que muestra la consulta RUC); no se publica como fundación.
   */
  inicio: "2021",
} as const;

/**
 * El buzón del Libro de Reclamaciones: el que publica la página y el que recibe cada hoja que se
 * envía desde ella (también es el responder-a de la copia que recibe el consumidor).
 */
export const CORREO_RECLAMOS = "reclamos@axium.com.pe";

/**
 * Los perfiles de Axium en redes: alimentan el pie y el `sameAs` del Organization (SEO-76). Solo
 * van los que Alexander confirma, con su URL exacta: el 2026-11-13 confirmó Instagram @axiumsac.
 */
export const REDES: readonly { red: string; url: string }[] = [
  { red: "Instagram", url: "https://www.instagram.com/axiumsac/" },
];
