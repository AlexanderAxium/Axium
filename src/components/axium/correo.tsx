"use client";

import {
  type AnchorHTMLAttributes,
  type ReactNode,
  useEffect,
  useState,
} from "react";

/**
 * Un correo de Axium a salvo de los robots de spam (SEO-82, 2026-12-07).
 *
 * Los captadores simples buscan «usuario@dominio» en el texto y en los enlaces del HTML. Aquí el HTML
 * nunca lo trae entero: el texto va en tres nodos (usuario, «@» en su propio span, dominio), y el
 * enlace sale con la arroba codificada (mailto:usuario%40dominio), que los programas de correo leen
 * igual. Al cargar la página, el enlace pasa a la forma de siempre. Para la gente no cambia nada: se ve,
 * se copia y se abre en su correo. Usuario y dominio van por separado para que tampoco se junten en los
 * datos que Next manda al navegador.
 */
export function Correo({
  usuario,
  dominio = "axium.com.pe",
  children,
  ...resto
}: {
  usuario: string;
  dominio?: string;
  /** lo que se ve en vez del correo (un ícono, por ejemplo); sin esto, el correo mismo */
  children?: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">) {
  const [href, setHref] = useState(`mailto:${usuario}%40${dominio}`);
  useEffect(() => setHref(`mailto:${usuario}@${dominio}`), [usuario, dominio]);
  return (
    <a href={href} {...resto}>
      {children ?? (
        <>
          {usuario}
          <span>@</span>
          {dominio}
        </>
      )}
    </a>
  );
}
