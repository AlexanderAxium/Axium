"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useMemo } from "react";
import { ArticleBlock } from "~/components/axium/article/article-block";
import { ArticleIndex } from "~/components/axium/article/article-index";
import { RichText, TitleText } from "~/components/axium/article/rich-text";
import { ButtonAnchor, ButtonLink } from "~/components/axium/button";
import { PortadaBlog } from "~/components/axium/portada-blog";
import { FaqTiles } from "~/components/axium/preguntas";
import { useTranslation } from "~/hooks/useTranslation";
import { type TextoPorIdioma, textoEn } from "~/lib/alt";
import { readArticle } from "~/lib/blog-body";

const WHATSAPP = "51922342735";

/**
 * The page of an article (2026-12-24; Alexander: «es un layout antiguo, genera uno más moderno y acorde a
 * Axium»). It opens on ink like the services and the cases, with the cover running to the edge of the screen;
 * the text sits beside an index that follows the reading, and tables, cards and examples go wider than it.
 * `readArticle` decides what each part of the Markdown is; `page.tsx` resolves on the server what comes from
 * other data (covers of the cases, names of the services, articles to read next).
 */
export default function BlogPostContent({
  slug,
  dateIso,
  covers,
  services,
  next,
}: {
  slug: string;
  dateIso?: string;
  covers: Record<string, string>;
  services: { href: string; name: TextoPorIdioma }[];
  next: string[];
}) {
  const { t, locale } = useTranslation("blog");
  const title = t(`posts.${slug}.title`);
  const body = t(`posts.${slug}.body`);
  const article = useMemo(() => readArticle(body), [body]);
  const entries = useMemo(
    () => article.sections.map(({ id, title }) => ({ id, title })),
    [article]
  );
  const opensWithChapters = article.intro.some(({ type }) => type === "jumps");
  const service = services.find(({ href }) => href !== "/");
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t("meta.closingMessage", { title }))}`;

  return (
    <main className="bg-white selection:bg-mark/25 selection:text-ink">
      <header
        id="page-hero"
        data-nav-theme="dark"
        className="relative overflow-hidden bg-ink text-white"
      >
        <div className="container-section">
          <div className="content-section lg:grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-16">
            <div className="entra-css flex flex-col pt-28 pb-10 md:pt-36 lg:pt-40 lg:pb-14">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap gap-x-2 text-caption text-white/60"
              >
                <Link href="/" className="-my-3 py-3 hover:text-white">
                  {t("meta.home")}
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog" className="-my-3 py-3 hover:text-white">
                  {t("meta.title")}
                </Link>
              </nav>
              <h1 className="mt-7 text-balance text-article-title">
                <TitleText text={title} />
              </h1>
              <p className="mt-6 max-w-[52ch] text-lead text-white/70">
                {t(`posts.${slug}.excerpt`)}
              </p>
              <div className="mt-10 lg:mt-auto lg:pt-10">
                <p className="flex flex-wrap gap-x-8 gap-y-2 border-white/15 border-t pt-5 text-small text-white/70">
                  <span>{t(`posts.${slug}.categoria`)}</span>
                  <time dateTime={dateIso}>{t(`posts.${slug}.date`)}</time>
                  <span>
                    {t("meta.readingTime", { n: String(article.minutes) })}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* below the text on a phone; on desktop it fills its side, under the bar and up to the edge of the screen */}
        <div
          className="entra-css lg:absolute lg:top-16 lg:right-0 lg:bottom-0 lg:w-[46%]"
          style={{ "--entra-retraso": "0.12s" } as CSSProperties}
        >
          <PortadaBlog
            slug={slug}
            sizes="(min-width: 1024px) 60vw, 100vw"
            shape="aspect-[4/3] md:aspect-video lg:aspect-auto lg:h-full"
            headline={false}
            priority
          />
        </div>
      </header>

      <div data-nav-theme="light" className="container-section">
        <div
          className={`content-section grid py-14 md:py-20 lg:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-16 lg:py-24 xl:gap-24 ${opensWithChapters ? "" : "gap-12"}`}
        >
          {/* a short article has no chapters: its text keeps the same column */}
          <div
            className={
              entries.length > 0
                ? "lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto"
                : "max-lg:hidden"
            }
          >
            {entries.length > 0 && (
              <ArticleIndex
                label={t("meta.inThisGuide")}
                entries={entries}
                onPhone={!opensWithChapters}
              />
            )}
          </div>
          <article id="article-body" className="min-w-0">
            {article.intro.map((block, i) => (
              <ArticleBlock
                key={i}
                block={block}
                covers={covers}
                lead={i === 0}
              />
            ))}
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="mt-14 scroll-mt-16 border-ink/12 border-t pt-10 md:mt-20 md:pt-14"
              >
                <h2 className="mb-7 max-w-[24ch] text-balance text-article-heading text-ink md:mb-9">
                  <TitleText text={section.title} />
                </h2>
                {section.blocks.map((block, i) => (
                  <ArticleBlock key={i} block={block} covers={covers} />
                ))}
                {section.faqs && (
                  <FaqTiles
                    faqs={section.faqs.map(({ q, a }) => ({
                      q,
                      a: <RichText text={a} dark />,
                    }))}
                  />
                )}
              </section>
            ))}
            {services.length > 0 && (
              <nav
                aria-labelledby="related-services"
                className="mt-14 border-ink/12 border-t pt-10 md:mt-20 md:pt-14"
              >
                <h2 id="related-services" className="text-card-title text-ink">
                  {t("meta.relatedServices")}
                </h2>
                <ul className="mt-6 max-w-[56rem] border-ink/12 border-b">
                  {services.map(({ href, name }) => (
                    <li key={href} className="border-ink/12 border-t">
                      <Link
                        href={href}
                        className="group flex min-h-16 items-center justify-between gap-6 py-4 text-post-title text-ink transition-colors hover:text-brand"
                      >
                        {textoEn(name, locale)}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </article>
        </div>
      </div>

      <section data-nav-theme="dark" className="bg-ink text-white">
        <div className="container-section">
          <div className="content-section grid gap-8 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
            <h2 className="aparecer titulo-seccion max-w-[14ch] text-balance">
              <TitleText
                text={article.closing?.title ?? t("meta.closingTitle")}
              />
            </h2>
            <div
              className="aparecer"
              style={{ "--aparecer-retraso": "0.08s" } as CSSProperties}
            >
              <p className="max-w-[52ch] text-prose text-white/75">
                <RichText
                  text={article.closing?.text ?? t("meta.closingText")}
                  dark
                />
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonAnchor
                  href={whatsapp}
                  data-lead={`blog-${slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="dark"
                  className="max-sm:w-full"
                >
                  {t("meta.closingButton")}
                </ButtonAnchor>
                {service && (
                  <ButtonLink
                    href={service.href}
                    variant="outline"
                    tone="dark"
                    className="max-sm:w-full"
                  >
                    {textoEn(service.name, locale)}
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-canvas-soft">
        <div className="container-section">
          <div className="content-section py-20 md:py-28">
            <div className="aparecer flex flex-wrap items-end justify-between gap-6">
              <h2 className="titulo-seccion text-ink">
                {t("meta.keepReading")}
              </h2>
              <ButtonLink href="/blog" variant="outline">
                {t("meta.allPosts")}
              </ButtonLink>
            </div>
            <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
              {next.map((post, i) => (
                <li
                  key={post}
                  className="aparecer sm:max-lg:last:hidden"
                  style={
                    { "--aparecer-retraso": `${i * 0.08}s` } as CSSProperties
                  }
                >
                  <Link href={`/blog/${post}`} className="group block">
                    <div className="overflow-hidden">
                      <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.025]">
                        <PortadaBlog
                          slug={post}
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                        />
                      </div>
                    </div>
                    <p className="mt-4 text-caption text-ink/60">
                      {t(`posts.${post}.categoria`)}
                    </p>
                    <h3 className="mt-1.5 pr-4 text-post-title text-ink group-hover:underline">
                      <TitleText text={t(`posts.${post}.title`)} />
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
