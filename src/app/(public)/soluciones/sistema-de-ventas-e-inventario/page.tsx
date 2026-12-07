import { PaginaTexto, metaPaginaTexto } from "~/components/axium/pagina-texto";

// 2026-12-07: el texto revisado de ~/Documents/AXIUM-SAC/01-marca/seo/paginas/ (scripts/paginas-texto.py)
export const metadata = metaPaginaTexto("sistema-de-ventas-e-inventario");

export default function Page() {
  return <PaginaTexto clave="sistema-de-ventas-e-inventario" />;
}
