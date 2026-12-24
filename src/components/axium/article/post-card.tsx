"use client";

import Link from "next/link";
import { TitleText } from "~/components/axium/article/rich-text";
import { PortadaBlog } from "~/components/axium/portada-blog";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * An article in a list: the cover with square corners, its category and its title. The blog index adds the
 * date and the summary (`dateIso`); «keep reading», at the end of an article, goes without them.
 */
export function PostCard({
  slug,
  sizes,
  shape,
  dateIso,
}: {
  slug: string;
  sizes: string;
  shape?: string;
  dateIso?: string;
}) {
  const { t } = useTranslation("blog");
  return (
    <Link href={`/blog/${slug}`} className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.025]">
          <PortadaBlog slug={slug} sizes={sizes} shape={shape} />
        </div>
      </div>
      <p className="mt-4 flex flex-wrap gap-x-5 text-caption text-ink/60">
        <span>{t(`posts.${slug}.categoria`)}</span>
        {dateIso && <time dateTime={dateIso}>{t(`posts.${slug}.date`)}</time>}
      </p>
      <h3 className="mt-1.5 max-w-[34ch] text-balance pr-4 text-post-title text-ink group-hover:underline">
        <TitleText text={t(`posts.${slug}.title`)} />
      </h3>
      {dateIso && (
        <p className="mt-2.5 max-w-[56ch] text-copy-sm text-ink/65">
          {t(`posts.${slug}.excerpt`)}
        </p>
      )}
    </Link>
  );
}
