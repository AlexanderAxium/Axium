import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** `**bold**` inside a piece of text. On the dark sections the emphasis is white. */
function withBold(text: string, dark: boolean): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong
        key={i}
        className={`font-semibold ${dark ? "text-white" : "text-ink"}`}
      >
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

/**
 * `**bold**`, `[text](/route)`, `[text](#anchor)` and `[text](https://…)`. A link always carries words that say
 * where it goes (SEO-137); the external ones are official sources and open in a new tab (SEO-141).
 */
export function RichText({
  text,
  dark = false,
}: { text: string; dark?: boolean }) {
  const look = dark
    ? "text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal"
    : "text-ink underline decoration-brand/50 underline-offset-4 transition-colors hover:text-brand";
  return text
    .split(/(\[[^\]]+\]\((?:\/|#|https:\/\/)[^)\s]*\))/g)
    .map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (!m?.[1] || !m[2])
        return <Fragment key={i}>{withBold(part, dark)}</Fragment>;
      return m[2].startsWith("https://") ? (
        <a
          key={i}
          href={m[2]}
          target="_blank"
          rel="noopener noreferrer"
          className={look}
        >
          {withBold(m[1], dark)}
        </a>
      ) : (
        <Link key={i} href={m[2]} className={look}>
          {withBold(m[1], dark)}
        </Link>
      );
    });
}

/**
 * GuarujaTitle draws «» the wrong way round (» and «): inside a title the quotation marks use the body typeface
 * (Gilroy), which draws them well. Measured on the guides of 2026-12-07.
 */
export function TitleText({ text }: { text: string }) {
  return text.split(/([«»])/).map((part, i) =>
    part === "«" || part === "»" ? (
      <span key={i} style={{ fontFamily: "var(--font-family-sans)" }}>
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}
