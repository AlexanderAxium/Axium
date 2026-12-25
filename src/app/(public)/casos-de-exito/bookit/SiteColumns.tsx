import { PageTour } from "~/components/axium/case-producto/case-scene";

export type Site = {
  name: string;
  trade: string;
  domain: string;
  src: string;
  height: number;
  alt: string;
};

/**
 * The websites of four clients, whole and next to each other. Each one goes by inside its window, one down and
 * the next one up. They are not tied to the scroll on purpose: Safari moves the page twice as often as its code
 * runs, and pictures that follow the scroll shake. On touch screens the row is swiped.
 */
export function SiteColumns({
  label,
  sites,
}: { label: string; sites: Site[] }) {
  return (
    <ul
      aria-label={label}
      className="-mx-[var(--sangria)] flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-[var(--sangria)] px-[var(--sangria)] [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {sites.map((site, i) => (
        <li
          key={site.domain}
          className="w-[68vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none lg:even:mt-20"
        >
          <a
            href={`https://${site.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            <PageTour
              src={site.src}
              alt={site.alt}
              width={780}
              height={site.height}
              up={i % 2 === 1}
              className="aspect-[1/2] rounded-card bg-white/5"
            />
            <span className="mt-4 block text-copy font-medium">
              {site.name}
            </span>
            <span className="block text-copy-sm text-white/70">
              {site.trade}
            </span>
            <span className="mt-1 block break-words text-copy-sm underline decoration-white/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-white">
              {site.domain}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
