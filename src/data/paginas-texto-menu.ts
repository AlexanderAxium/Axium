/**
 * Las páginas de texto en el menú, el pie y el índice (2026-12-07): solo la ruta y el nombre, para no
 * cargar todos sus textos (src/data/paginas-texto.json) en el menú. El nombre es el H1 de cada página;
 * si cambia allá, se cambia aquí.
 */
export type EnlaceTexto = { clave: string; ruta: string; nombre: string };

export const SOLUCIONES_MENU: EnlaceTexto[] = [
  {
    clave: "sistema-de-ventas-e-inventario",
    ruta: "/soluciones/sistema-de-ventas-e-inventario",
    nombre: "Sistema de ventas e inventario",
  },
  {
    clave: "facturacion-electronica",
    ruta: "/soluciones/facturacion-electronica",
    nombre: "Facturación electrónica integrada a tu sistema",
  },
  {
    clave: "sistema-de-reservas",
    ruta: "/soluciones/sistema-de-reservas",
    nombre: "Sistema de reservas y citas en línea",
  },
  {
    clave: "plataforma-e-learning",
    ruta: "/soluciones/plataforma-e-learning",
    nombre: "Plataforma e-learning con tu marca",
  },
];

export const SERVICIOS_TEXTO_MENU: EnlaceTexto[] = [
  {
    clave: "automatizacion-de-procesos",
    ruta: "/servicios/automatizacion-de-procesos",
    nombre: "Automatización de procesos",
  },
  {
    clave: "chatbot-whatsapp",
    ruta: "/servicios/chatbot-whatsapp",
    nombre: "Chatbot de WhatsApp con IA",
  },
];

export const INDUSTRIAS_MENU: EnlaceTexto[] = [
  {
    clave: "industria-deporte",
    ruta: "/industrias/deporte",
    nombre: "Clubes y academias deportivas",
  },
  {
    clave: "industria-salud",
    ruta: "/industrias/salud",
    nombre: "Clínicas y consultorios",
  },
  {
    clave: "industria-industrial",
    ruta: "/industrias/industrial",
    nombre: "Empresas industriales",
  },
  {
    clave: "industria-transporte",
    ruta: "/industrias/transporte",
    nombre: "Transporte de carga",
  },
  {
    clave: "industria-educacion",
    ruta: "/industrias/educacion",
    nombre: "Academias e institutos",
  },
];
