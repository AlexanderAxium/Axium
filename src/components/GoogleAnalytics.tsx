"use client";

import Script from "next/script";
import { useEffect } from "react";
import { lead } from "~/lib/analytics";

interface GoogleAnalyticsProps {
  gaTrackingId: string;
}

// Con next/script (afterInteractive) en vez de <script> en el <head>: el análisis no compite con
// la primera pintura ni con la hidratación (2026-10-23)
//
// Solo se monta DESPUÉS de que la persona acepta en el aviso de cookies
// (`components/axium/consentimiento-cookies.tsx`, 2026-11-04). Aun así, todo lo de publicidad queda
// negado: Axium no hace anuncios con estos datos, así que no hay motivo para habilitarlo.
export function GoogleAnalytics({ gaTrackingId }: GoogleAnalyticsProps) {
  useContactosWhatsapp();
  if (!gaTrackingId) return null;

  return (
    <>
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          });
          gtag('js', new Date());
          gtag('config', '${gaTrackingId}', {
            page_path: window.location.pathname,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaTrackingId}`}
        strategy="afterInteractive"
      />
    </>
  );
}

/**
 * SEO-99 (2026-12-07): cada clic en un enlace de WhatsApp (el flotante, el del cierre o uno dentro
 * de un texto) cuenta como contacto. Un solo escucha en el documento en vez de tocar cada enlace, y
 * vive aquí: este componente solo se monta con las cookies aceptadas. `data-lead` nombra el botón;
 * sin él, su etiqueta o su texto.
 */
function useContactosWhatsapp() {
  useEffect(() => {
    const alPulsar = (e: MouseEvent) => {
      if (e.type === "auxclick" && e.button !== 1) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      let host = "";
      try {
        host = new URL(a.href).hostname;
      } catch {
        return;
      }
      if (host !== "wa.me" && !host.endsWith("whatsapp.com")) return;
      const boton =
        a.dataset.lead ??
        a.getAttribute("aria-label") ??
        a.textContent?.trim().slice(0, 60) ??
        "whatsapp";
      lead("whatsapp", boton);
    };
    document.addEventListener("click", alPulsar, true);
    document.addEventListener("auxclick", alPulsar, true);
    return () => {
      document.removeEventListener("click", alPulsar, true);
      document.removeEventListener("auxclick", alPulsar, true);
    };
  }, []);
}
