// Google Analytics configuration
export const GA_TRACKING_ID = process.env.GOOGLE_ANALYTICS_ID;

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag && GA_TRACKING_ID) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({
  action,
  category,
  label,
  value,
  params,
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
  /** parámetros propios del evento (p. ej. `boton` y `pagina` en generate_lead) */
  params?: Record<string, string | number | boolean>;
}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      ...(label && { event_label: label }),
      ...(value !== undefined && { value }),
      ...params,
    });
  }
};

/**
 * Un contacto (SEO-99, 2026-12-07): `generate_lead` al pulsar WhatsApp o al enviar con éxito el
 * formulario. Solo sale si Google ya cargó, y Google solo carga tras «Aceptar» en el aviso de
 * cookies: sin consentimiento `window.gtag` no existe y esto no hace nada.
 */
export const lead = (metodo: "whatsapp" | "formulario", boton: string) => {
  if (typeof window === "undefined") return;
  event({
    action: "generate_lead",
    category: metodo,
    label: boton,
    params: { metodo, boton, pagina: window.location.pathname },
  });
};

// Extend Window interface for gtag
declare global {
  interface Window {
    gtag: (
      command: "config" | "event",
      targetId: string,
      config?: Record<string, string | number | boolean>
    ) => void;
  }
}
