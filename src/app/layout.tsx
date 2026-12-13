import type { Metadata } from "next";

import "./globals.css";
import { AuthProvider } from "@/AuthContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StructuredData } from "@/components/StructuredData";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ConsentimientoCookies } from "@/components/axium/consentimiento-cookies";
import { Toaster } from "@/components/ui/toaster";
import { TRPCProvider } from "@/hooks/useTRPC";
import { GA_TRACKING_ID } from "@/lib/analytics";
import { defaultMetadata } from "@/lib/seo";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* las dos letras que se ven al entrar (el texto y el titular), antes de que el CSS las
            pida: sin esto la portada se pintaba con la de reserva y saltaba al cargar */}
        <link
          rel="preload"
          href="/gilroy/Gilroy-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/gilroy/GuarujaTitle.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <StructuredData />
        {/* LOADER (2026-12-12, ported from the 3B storefront). The markup comes from the server
            (first child of <body>, so it covers from the first paint) and this script runs while
            the HTML is parsed, without waiting for React. It lasts as long as the real load,
            between 0.7 and 2.4 s from navigation start; only on the first page of the session and
            never on the private screens; if JavaScript fails it still goes away (the cap and the
            <noscript>). Exit: the curtain slides up (`carga-abre`) and 900 ms later stops existing
            (`carga-vista`, so no animation keeps running behind it). */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: constant literal, no user data
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;try{if(/^\\/(dashboard|signin|signup|confirm-email|forgot-password|reset-password|laboratorio)/.test(location.pathname)||sessionStorage.getItem('axium:carga')){d.classList.add('carga-vista');return}}catch(e){}
var MIN=700,CAP=2400,done=false;
function close(){if(done)return;done=true;d.classList.add('carga-abre');try{sessionStorage.setItem('axium:carga','1')}catch(e){}setTimeout(function(){d.classList.add('carga-vista')},900)}
function withMin(){setTimeout(close,Math.max(0,MIN-performance.now()))}
if(document.readyState==='complete')withMin();else addEventListener('load',withMin,{once:true});
setTimeout(close,Math.max(0,CAP-performance.now()))})();`,
          }}
        />
        <noscript>
          <style>{"#axium-carga{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {/* The loader (see the script in <head>). Decorative: outside the accessibility tree. */}
        <div id="axium-carga" aria-hidden="true">
          <div className="axium-carga-marca">
            {/* plain img: it must paint before React and skip the optimizer */}
            <img
              src="/logo-carga-blanco.webp"
              alt=""
              width={180}
              height={37}
              fetchPriority="high"
            />
            <span className="axium-carga-linea" />
          </div>
        </div>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
          enableColorScheme={false}
        >
          <AuthProvider>
            <TRPCProvider>
              <SmoothScroll>
                {/* Sin RoleBasedRedirect (2026-10-23): sus redirecciones estaban desactivadas y
                    solo dejaba un spinner hasta que respondía la sesión, así que el servidor
                    entregaba la página sin contenido (76 caracteres medidos en producción). Las
                    rutas privadas ya tienen su ProtectedRoute */}
                {children}
              </SmoothScroll>
              <Toaster />
              {/* Google Analytics SOLO con consentimiento: el aviso de cookies decide si se carga
                  (2026-11-04). Antes se montaba aquí sin condición y medía a todos al entrar */}
              <ConsentimientoCookies gaId={GA_TRACKING_ID} />
            </TRPCProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
