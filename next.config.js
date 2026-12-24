/** @type {import("next").NextConfig} */
const config = {
  // no anunciar «Next.js» en cada respuesta (la auditoría de creator, 2026-10-23)
  poweredByHeader: false,
  // SEO-143 (2026-12-08): el CSS va dentro del HTML. Medido en producción: el LCP del celular era igual a
  // la primera pintura en las 6 corridas, y esa pintura esperaba un CSS bloqueante de 30 KB que pedía otro
  // viaje al servidor (~300 ms, sin CDN) y compartía la red con el JS. Cuesta ~30 KB comprimidos más por
  // HTML en la primera carga; las navegaciones dentro del sitio no lo repiten
  experimental: { inlineCss: true },
  // Cabeceras de seguridad que no rompen nada (2026-10-23). HSTS sin includeSubDomains: el correo y
  // el webmail de axium.com.pe viven en cPanel y no hay que arriesgarlos. La CSP queda pendiente:
  // con Analytics, three.js, los vídeos y los scripts en línea hay que probarla en Report-Only
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  // Casos que salieron del portafolio: 301 a la lista, para no dejar un 404 indexado.
  // Luján salió el 2026-11-13 (Alexander: «lujan dale de baja»).
  async redirects() {
    return [
      // 2026-12-24: three guides on custom software (cost, examples, off-the-shelf) merged into one
      {
        source: "/blog/ejemplos-de-software-a-medida",
        destination: "/blog/cuanto-cuesta-un-software-a-medida-en-peru",
        permanent: true,
      },
      {
        source: "/blog/software-a-medida-o-software-enlatado",
        destination: "/blog/cuanto-cuesta-un-software-a-medida-en-peru",
        permanent: true,
      },
      // 2026-12-24: the case is named by what the system does
      {
        source: "/casos-de-exito/cuadre",
        destination: "/casos-de-exito/sistema-de-presupuesto-universitario",
        permanent: true,
      },
      {
        source: "/casos-de-exito/lujan",
        destination: "/portafolio",
        permanent: true,
      },
      // 2026-11-17: «Diseño de producto y marca» se repartió entre Apps y diseño de producto (UX/UI) y Marca y
      // crecimiento (branding + marketing); la URL vieja, con su posicionamiento de marca, va a la nueva de marca
      {
        source: "/servicios/design-branding",
        destination: "/servicios/branding-y-marketing-digital",
        permanent: true,
      },
      // 2026-11-30 (SEO-86): «Páginas web y tiendas online» se partió en Diseño de páginas web y Tiendas virtuales;
      // la URL vieja va a la de webs, que enlaza a la de tiendas
      {
        source: "/servicios/web-and-apps",
        destination: "/servicios/diseno-paginas-web",
        permanent: true,
      },
      // 2026-12-07 (SEO-105): «metodologias-agiles» no tenía búsquedas que valgan; va a software a medida, donde se
      // explica cómo trabajamos por etapas
      {
        source: "/blog/metodologias-agiles",
        destination: "/servicios/desarrollo-de-software-a-medida",
        permanent: true,
      },
      // 2026-12-07 (SEO-96): las rutas de servicio pasan al español con la búsqueda; 308 en un solo salto (las
      // redirecciones de arriba apuntan ya a la ruta nueva, sin cadenas)
      ...[
        ["software-development", "desarrollo-de-software-a-medida"],
        ["apps-and-product-design", "desarrollo-de-aplicaciones-moviles"],
        ["ai-agentic-systems", "inteligencia-artificial-para-empresas"],
        ["cloud-and-support", "cloud-y-soporte-tecnico"],
        ["brand-and-growth", "branding-y-marketing-digital"],
        ["iot", "soluciones-iot"],
      ].map(([vieja, nueva]) => ({
        source: `/servicios/${vieja}`,
        destination: `/servicios/${nueva}`,
        permanent: true,
      })),
    ];
  },
  images: {
    // Calidad por defecto alta para no pixelar; heroes/banners usan quality={95}
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // AVIF primero (2026-10-23): pesa un tercio menos que WebP en las fotos de las fichas. Y un
    // día de caché en vez de los 60 s por defecto; no más, porque las portadas se reemplazan
    // con el mismo nombre de archivo
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com", pathname: "/**" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/**" },
    ],
  },
};

export default config;
