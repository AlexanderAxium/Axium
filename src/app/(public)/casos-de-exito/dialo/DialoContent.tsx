"use client";

import {
  CaseArticle,
  CaseArticleText,
  CaseHeroSplit,
  CaseNextProject,
} from "~/components/axium/case-blocks";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { ServiciosDelCaso } from "~/components/axium/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { useCaseContent } from "~/lib/case-translations";

/**
 * Dialo (dialo.pe), Axium's own WhatsApp inbox for teams. Simple placeholder page (2026-12-16):
 * hero, one paragraph and the link to the product.
 */
// TODO(dialo): full case storytelling (screens, story, sections) pending, like the other own
// products (Rematch, Bookit, Vendiq). The cover is final; the screens still have to be captured.
export default function DialoContent() {
  const data = useCaseContent("dialo");
  const { t } = useTranslation("landing");

  if (!data) return null;

  return (
    <div className="min-h-screen">
      <CaseHeroSplit
        title={data.title}
        description={data.description}
        image={data.image}
        industry={data.industry}
        location={data.location}
        gradient="linear-gradient(180deg, #0e0c15 0%, #1d1640 55%, #241a55 100%)"
        blurOrbs={["rgba(106,75,255,0.16)", "rgba(111,207,163,0.10)"]}
        services={data.services}
        technologies={data.technologyStack}
        liveUrl={data.liveUrl}
      />

      <CaseArticle>
        <CaseArticleText>
          <p className="text-overline mb-4 text-[#0072CF]">
            {t("caseDetail.aboutProject")}
          </p>
          <p className="text-body-lg mb-6 leading-relaxed text-[#334155]">
            {data.problem}
          </p>
          <p className="text-body mb-12 leading-relaxed text-[#334155] lg:mb-16">
            {data.solution}
          </p>
        </CaseArticleText>
      </CaseArticle>

      <CaseNextProject excludeSlug="dialo" />

      <ServiciosDelCaso caso="dialo" />
      <CaseContactCTA />
    </div>
  );
}
