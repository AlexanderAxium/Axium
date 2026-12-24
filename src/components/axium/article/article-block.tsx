import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { RichText, TitleText } from "~/components/axium/article/rich-text";
import { IMAGENES_CUERPO } from "~/data/blog-data";
import type { Block, CaseExample, Lead } from "~/lib/blog-body";

/** The width of a comfortable line. Tables, cards and pictures go wider, up to the edge of the column. */
const MEASURE = "max-w-[42rem]";

/** The hexagon of the Axium cube, as the bullet of a list */
function Hexagon() {
  return (
    <svg
      viewBox="0 0 10 11"
      aria-hidden="true"
      className="mt-2.5 h-2.5 w-2 shrink-0 fill-mark"
    >
      <path d="M5 0l5 2.75v5.5L5 11 0 8.25v-5.5z" />
    </svg>
  );
}

/** «Title. text» as rows between rules: the title on the left, what it means on the right */
function Leads({ items }: { items: Lead[] }) {
  return (
    <ul className="max-w-[56rem] border-ink/12 border-b">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-x-10 gap-y-2 border-ink/12 border-t py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-baseline md:py-6"
        >
          <p className="flex gap-4 text-post-title text-ink">
            {item.number && (
              <span className="w-5 shrink-0 text-ink/60">{item.number}</span>
            )}
            <span>
              <TitleText text={item.title} />
            </span>
          </p>
          <p
            className={`text-copy text-ink/75 ${item.number ? "max-md:pl-9" : ""}`}
          >
            <RichText text={item.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

function Trio({ items }: { items: Lead[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3">
      {items.map((item) => (
        <li
          key={item.title}
          className="rounded-tile bg-canvas-soft p-6 md:p-7 xl:min-h-72"
        >
          <p className="text-card-title text-ink">
            <TitleText text={item.title} />
          </p>
          <p className="mt-4 text-copy text-ink/75">
            <RichText text={item.text} />
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Two lists face to face; the second one, on ink, is what the guide is about */
function Versus({
  items,
}: { items: Extract<Block, { type: "versus" }>["items"] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((side, i) => {
        const dark = i === 1;
        return (
          <div
            key={side.title}
            className={`rounded-tile p-6 md:p-8 ${dark ? "bg-ink text-white" : "bg-canvas-soft text-ink"}`}
          >
            <h3 className="text-card-title">
              <TitleText text={side.title} />
            </h3>
            <ul className="mt-6">
              {side.points.map((point) => (
                <li
                  key={point}
                  className={`border-t py-4 text-copy last:pb-0 ${dark ? "border-white/15 text-white/75" : "border-ink/12 text-ink/75"}`}
                >
                  <RichText text={point} dark={dark} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/**
 * On a phone each row becomes a block with the option named over its answer, so the table never scrolls
 * sideways (same model as TablaComparativa in pagina-servicio). That name comes from CSS: it is not repeated
 * as page text. On desktop the last column, the one the guide is about, sits on grey.
 */
function ArticleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  const last = head.length - 1;
  return (
    <table className="block w-full border-separate border-spacing-0 text-left md:table md:table-fixed">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          {head.map((h, i) => (
            <th
              key={h}
              scope="col"
              className={`px-6 pt-6 pb-5 align-bottom ${
                i === 0
                  ? "pl-0 font-normal text-caption text-ink/60"
                  : "text-post-title text-ink"
              } ${i === last ? "rounded-t-tile bg-canvas-soft" : ""}`}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block border-ink/12 max-md:border-b md:table-row-group">
        {rows.map(([name, ...rest], r) => (
          <tr
            key={name}
            className="block border-ink/12 py-5 max-md:border-t md:table-row md:py-0"
          >
            <th
              scope="row"
              className="block pb-2 align-top font-semibold text-copy text-ink md:table-cell md:border-ink/12 md:border-t md:py-4 md:pr-6"
            >
              {name}
            </th>
            {rest.map((cell, i) => (
              <td
                key={head[i + 1]}
                data-option={head[i + 1]}
                className={`flex gap-4 py-1 align-top text-copy text-ink/75 before:w-24 before:shrink-0 before:text-ink/60 before:content-[attr(data-option)] md:table-cell md:border-ink/12 md:border-t md:px-6 md:py-4 md:before:hidden ${
                  i + 1 === last ? "md:bg-canvas-soft md:text-ink" : ""
                } ${i + 1 === last && r === rows.length - 1 ? "md:rounded-b-tile" : ""}`}
              >
                <span>
                  <RichText text={cell} />
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Real projects as cards, each with the cover of its case. On a phone they slide sideways, one and a half per
 * view like the carousels of the home page, so that fourteen of them do not become an endless column.
 */
function Cases({
  items,
  covers,
}: { items: CaseExample[]; covers: Record<string, string> }) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0">
      {items.map((item, i) => {
        const cover = covers[item.slug];
        return (
          <li
            key={item.slug}
            className="aparecer w-[80vw] shrink-0 snap-start sm:w-[56vw] md:w-auto"
            style={
              { "--aparecer-retraso": `${(i % 2) * 0.08}s` } as CSSProperties
            }
          >
            <div className="group relative">
              {cover && (
                <div className="relative aspect-[3/2] overflow-hidden rounded-tile bg-surface-deep">
                  <Image
                    src={cover}
                    alt={
                      item.sector ? `${item.name}, ${item.sector}` : item.name
                    }
                    fill
                    sizes="(min-width: 1536px) 560px, (min-width: 1024px) 36vw, (min-width: 768px) 46vw, 80vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.025]"
                  />
                </div>
              )}
              {item.sector && (
                <p className="mt-4 text-caption text-ink/60 first-letter:uppercase">
                  {item.sector}
                </p>
              )}
              <h4 className="mt-1 text-card-title text-ink">
                <TitleText text={item.name} />
              </h4>
              <p className="mt-2.5 text-copy-sm text-ink/70">
                <RichText text={item.text} />
              </p>
              {/* the link covers the whole card, and its words still say which case it opens */}
              <Link
                href={`/casos-de-exito/${item.slug}`}
                className="mt-2 inline-block py-3 text-button text-ink after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-signal focus-visible:after:outline-offset-4"
              >
                <span className="underline decoration-ink/25 underline-offset-4 transition-colors group-hover:decoration-ink">
                  {item.link}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-1.5 inline size-4 align-[-0.15em]"
                />
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** The chapters of a long guide, named with what each one answers */
function Jumps({
  items,
}: { items: Extract<Block, { type: "jumps" }>["items"] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="group flex h-full items-start justify-between gap-5 rounded-tile bg-canvas-soft p-6 text-ink transition-colors duration-300 hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            <span>
              <span className="block text-card-title">
                <TitleText text={item.title} />
              </span>
              <span className="mt-2 block text-copy-sm opacity-70">
                {item.text}
              </span>
            </span>
            <ArrowDown
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ArticleBlock({
  block,
  covers,
  lead = false,
}: {
  block: Block;
  /** the cover of each case that the article shows, by slug */
  covers: Record<string, string>;
  /** the first paragraph of the article, set larger */
  lead?: boolean;
}) {
  switch (block.type) {
    case "h3":
      return (
        <h3 className={`mt-14 text-card-title text-ink first:mt-0 ${MEASURE}`}>
          <TitleText text={block.text} />
        </h3>
      );
    case "image": {
      const [width, height] = IMAGENES_CUERPO[block.src] ?? [1600, 1000];
      return (
        <figure className="mt-8 overflow-hidden rounded-card bg-canvas-soft">
          <Image
            src={block.src}
            alt={block.alt}
            width={width}
            height={height}
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="h-auto w-full"
          />
        </figure>
      );
    }
    case "list": {
      if (block.ordered)
        return (
          <ol className={`mt-7 border-ink/12 border-b ${MEASURE}`}>
            {block.items.map((item, i) => (
              <li
                key={item}
                className="flex items-baseline gap-4 border-ink/12 border-t py-4 text-copy text-ink/80"
              >
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 font-heading text-ink/60"
                >
                  {i + 1}
                </span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ol>
        );
      return (
        <ul className={`mt-6 flex flex-col gap-3.5 ${MEASURE}`}>
          {block.items.map((item) => (
            <li key={item} className="flex gap-4 text-prose text-ink/75">
              <Hexagon />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    }
    case "leads":
      return (
        <div className="mt-8">
          <Leads items={block.items} />
        </div>
      );
    case "trio":
      return (
        <div className="mt-8">
          <Trio items={block.items} />
        </div>
      );
    case "versus":
      return (
        <div className="mt-12">
          <Versus items={block.items} />
        </div>
      );
    case "table":
      return (
        <div className="mt-10">
          <ArticleTable head={block.head} rows={block.rows} />
        </div>
      );
    case "cases":
      return (
        <div className="mt-7">
          <Cases items={block.items} covers={covers} />
        </div>
      );
    case "jumps":
      return (
        <div className="mt-10">
          <Jumps items={block.items} />
        </div>
      );
    default:
      return (
        <p
          className={`mt-6 first:mt-0 ${MEASURE} ${lead ? "text-prose-lead text-ink" : "text-prose text-ink/75"}`}
        >
          <RichText text={block.text} />
        </p>
      );
  }
}
