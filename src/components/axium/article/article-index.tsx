"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TitleText } from "~/components/axium/article/rich-text";

type Entry = { id: string; title: string };

/**
 * «In this guide»: the chapters of an article. On desktop it stays beside the text, marks the chapter being read
 * and its line fills with the reading; on a phone it is a closed list at the start of the article.
 */
export function ArticleIndex({
  label,
  entries,
  onPhone = true,
}: {
  label: string;
  entries: Entry[];
  /** off when the article already opens with its chapters as cards */
  onPhone?: boolean;
}) {
  const [current, setCurrent] = useState("");
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const article = document.getElementById("article-body");
    if (!article) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let active = "";
      for (const { id } of entries) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) active = id;
      }
      setCurrent(active);
      const box = article.getBoundingClientRect();
      const done = (line - box.top) / box.height;
      if (bar.current)
        bar.current.style.transform = `scaleY(${Math.min(1, Math.max(0, done))})`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  return (
    <>
      <details
        className={`group rounded-tile bg-canvas-soft lg:hidden ${onPhone ? "" : "hidden"}`}
      >
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 text-post-title text-ink [&::-webkit-details-marker]:hidden">
          {label}
          <ChevronDown
            aria-hidden="true"
            className="size-5 transition-transform duration-300 group-open:rotate-180"
          />
        </summary>
        <ol className="px-5 pb-3">
          {entries.map((e) => (
            <li key={e.id} className="border-ink/10 border-t">
              <a
                href={`#${e.id}`}
                className="flex min-h-11 items-center py-2.5 text-copy text-ink/75"
              >
                <TitleText text={e.title} />
              </a>
            </li>
          ))}
        </ol>
      </details>

      <nav aria-label={label} className="hidden lg:block">
        <p className="mb-5 text-caption text-ink/60">{label}</p>
        <div className="relative pl-5">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px bg-ink/12"
          />
          <span
            ref={bar}
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-px origin-top bg-ink"
            style={{ transform: "scaleY(0)" }}
          />
          <ol className="flex flex-col gap-1">
            {entries.map((e) => (
              <li key={e.id}>
                <a
                  href={`#${e.id}`}
                  aria-current={current === e.id ? "location" : undefined}
                  className={`block py-1.5 text-small transition-colors duration-300 hover:text-ink ${
                    current === e.id ? "text-ink" : "text-ink/60"
                  }`}
                >
                  <TitleText text={e.title} />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </>
  );
}
