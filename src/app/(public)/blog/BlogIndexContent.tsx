"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { PostCard } from "~/components/axium/article/post-card";
import { TitleText } from "~/components/axium/article/rich-text";
import { CaseContactCTA } from "~/components/axium/case-contact-cta";
import { PortadaBlog } from "~/components/axium/portada-blog";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * The list of articles (2026-12-24), with the same opening as the article page: ink, and the cover of the
 * newest one running to the edge of the screen. Below, the rest by date: two large, then rows of three.
 */
export default function BlogIndexContent({
  posts,
}: {
  /** newest first; the ISO date is read on the server from the Spanish text */
  posts: { slug: string; dateIso?: string }[];
}) {
  const { t } = useTranslation("blog");
  const [latest, ...rest] = posts;
  // large cards that open the grid on desktop, so its rows of three always close, whatever the count
  const largeCount = [0, 4, 2][rest.length % 3] ?? 0;
  if (!latest) return null;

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
                className="text-caption text-white/60"
              >
                <Link href="/" className="-my-3 py-3 hover:text-white">
                  {t("meta.home")}
                </Link>
              </nav>
              <h1 className="mt-7 text-hero">{t("meta.title")}</h1>
              <p className="mt-6 max-w-[40ch] text-lead text-white/70">
                {t("meta.subtitle")}
              </p>
              <div className="mt-12 lg:mt-auto lg:pt-16">
                <p className="flex flex-wrap gap-x-8 gap-y-2 border-white/15 border-t pt-5 text-small text-white/70">
                  <span>{t("meta.latest")}</span>
                  <time dateTime={latest.dateIso}>
                    {t(`posts.${latest.slug}.date`)}
                  </time>
                </p>
                <h2 className="mt-4 max-w-[24ch] text-balance text-article-heading">
                  <Link
                    href={`/blog/${latest.slug}`}
                    className="hover:underline"
                  >
                    <TitleText text={t(`posts.${latest.slug}.title`)} />
                  </Link>
                </h2>
              </div>
            </div>
          </div>
        </div>
        {/* same link as the title: the picture is for the pointer, so the keyboard and the reader skip it */}
        <Link
          href={`/blog/${latest.slug}`}
          aria-hidden="true"
          tabIndex={-1}
          className="entra-css group block overflow-hidden lg:absolute lg:top-16 lg:right-0 lg:bottom-0 lg:w-[46%]"
          style={{ "--entra-retraso": "0.12s" } as CSSProperties}
        >
          <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.025] lg:h-full">
            <PortadaBlog
              slug={latest.slug}
              sizes="(min-width: 1024px) 60vw, 100vw"
              shape="aspect-[4/3] md:aspect-video lg:aspect-auto lg:h-full"
              headline={false}
              priority
            />
          </div>
        </Link>
      </header>

      <section
        aria-label={t("meta.allPosts")}
        data-nav-theme="light"
        className="container-section"
      >
        <ul className="content-section grid gap-x-5 gap-y-12 py-14 sm:grid-cols-2 md:gap-y-16 md:py-20 lg:grid-cols-6 lg:py-24">
          {rest.map(({ slug, dateIso }, i) => {
            const large = i < largeCount;
            const opens = i === 0 && rest.length % 2 === 1;
            return (
              <li
                key={slug}
                className={`aparecer ${large ? "lg:col-span-3" : "lg:col-span-2"} ${opens ? "sm:max-lg:col-span-2" : ""}`}
                style={
                  {
                    "--aparecer-retraso": `${(large ? i % 2 : (i - largeCount) % 3) * 0.08}s`,
                  } as CSSProperties
                }
              >
                <PostCard
                  slug={slug}
                  dateIso={dateIso}
                  shape={
                    opens
                      ? "aspect-[4/3] sm:max-lg:aspect-video"
                      : "aspect-[4/3]"
                  }
                  sizes={`(min-width: 1024px) ${large ? 46 : 30}vw, (min-width: 640px) ${opens ? 92 : 46}vw, 92vw`}
                />
              </li>
            );
          })}
        </ul>
      </section>

      <CaseContactCTA />
    </main>
  );
}
