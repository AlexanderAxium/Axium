"use client";

import { ButtonLink } from "~/components/axium/button";
import {
  ANCLA_SERVICIO,
  SERVICIOS_DEL_CASO,
  type SlugCaso,
} from "~/data/servicios-del-caso";
import { rutaServicio } from "~/data/servicios-paginas";
import { useTranslation } from "~/hooks/useTranslation";
import { type TextoPorIdioma, textoEn } from "~/lib/alt";

const TITULO: TextoPorIdioma = {
  es: "Servicios de este proyecto",
  en: "Services in this project",
  pt: "Serviços deste projeto",
};

/**
 * «Servicios de este proyecto»: el puente de cada caso de éxito a la página de los servicios que
 * se usaron (SEO-78). Va justo antes del formulario de contacto, en todas las fichas; los servicios
 * salen de SERVICIOS_DEL_CASO.
 */
export function ServiciosDelCaso({ caso }: { caso: SlugCaso }) {
  const { locale } = useTranslation("landing");
  const servicios = SERVICIOS_DEL_CASO[caso];
  const id = `servicios-del-caso-${caso}`;

  return (
    <section
      aria-labelledby={id}
      data-nav-theme="light"
      className="w-full bg-white"
    >
      <div className="container-section">
        <div className="content-section border-t border-[#e2e8f0] pt-10 md:pt-14">
          <h2 id={id} className="text-overline mb-4 text-[#0072CF]">
            {textoEn(TITULO, locale)}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {servicios.map((s) => (
              <li key={s}>
                <ButtonLink href={rutaServicio(s)} variant="outline">
                  {textoEn(ANCLA_SERVICIO[s], locale)}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
