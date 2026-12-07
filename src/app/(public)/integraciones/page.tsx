import { PaginaTexto, metaPaginaTexto } from "~/components/axium/pagina-texto";

// 2026-12-07: el texto revisado de ~/Documents/AXIUM-SAC/01-marca/seo/paginas/ (scripts/paginas-texto.py)
// SEO-116: armada pero sin publicar del todo. Espera tres confirmaciones de Alexander (recordatorios por WhatsApp
// en vivo, el OSE, qué ERP ya se conectó): fuera del menú y del sitemap, y sin indexar hasta entonces
export const metadata = {
  ...metaPaginaTexto("integraciones"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PaginaTexto clave="integraciones" />;
}
