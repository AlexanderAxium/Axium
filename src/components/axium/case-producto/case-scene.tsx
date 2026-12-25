"use client";

import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import {
  motion,
  transform,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import {
  type CSSProperties,
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Aparece,
  Mandos,
} from "~/components/axium/case-producto/case-producto";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "~/components/ui/carousel";

/**
 * Pieces for the case pages with their own script (Rematch and LumioLearn, 2026-12-24).
 *
 * CaseScene: one task told from left to right. With a mouse and enough room (`pin:` in globals.css) the scene
 * stays on screen and the page scroll moves it sideways; on touch, on short windows and with reduced motion it
 * is a plain row that is swiped. The content and its order are the same in both.
 *
 * Alexander, 2026-12-24: «incluye scrolls horizontales de vez en cuando, que me gustan». And 2026-10-06:
 * «ya estás haciendo demasiados carruseles… haz un intermedio». So: one scene and one strip per page at most.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

/** True when the scene is about to be seen. The browser would only load a card once it slides in. */
const NearCtx = createContext(false);

export function CaseScene({
  label,
  title,
  body,
  counter,
  children,
}: {
  /** What the row holds, for screen readers and the keyboard. */
  label: string;
  title: string;
  body: string;
  /** Someone's progress next to the bar. It goes through the `progress` of the steps, each one reached when it
   *  is in the middle of the window. Swiped, the row has no counter: the steps carry the same figure. */
  counter?: { label: string; format: (percent: number) => string };
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const near = useInView(section, { once: true, margin: "100% 0px" });
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const distance = useMotionValue(0);
  const x = useTransform(() => -scrollYProgress.get() * distance.get());
  const stops = useRef<{ at: number[]; percent: number[] }>({
    at: [0, 1],
    percent: [0, 100],
  });
  const percent = useTransform(() => {
    const moved = scrollYProgress.get() * distance.get();
    return transform(moved, stops.current.at, stops.current.percent);
  });
  const bar = useTransform(() =>
    counter ? percent.get() / 100 : scrollYProgress.get()
  );
  const figure = useTransform(
    () => counter?.format(Math.round(percent.get())) ?? ""
  );

  // The distance is what does not fit in the window; 0 where the row is swiped instead
  useEffect(() => {
    const row = track.current;
    const box = viewport.current;
    if (!row || !box) return;
    const pin = window.matchMedia(
      "(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (prefers-reduced-motion: no-preference)"
    );
    const measure = () => {
      const next = pin.matches
        ? Math.max(0, row.scrollWidth - box.clientWidth)
        : 0;
      if (pin.matches) box.scrollLeft = 0;
      const marked = [...row.querySelectorAll<HTMLElement>("[data-progress]")];
      if (marked.length > 1) {
        stops.current = {
          at: marked.map((el) =>
            Math.max(
              0,
              el.offsetLeft + el.offsetWidth / 2 - box.clientWidth / 2
            )
          ),
          percent: marked.map((el) => Number(el.dataset.progress)),
        };
      }
      distance.set(next);
      setTravel(next);
    };
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(row);
    seen.observe(box);
    pin.addEventListener("change", measure);
    return () => {
      seen.disconnect();
      pin.removeEventListener("change", measure);
    };
  }, [distance]);

  /** Pinned, the Tab key must bring the focused card into view: the row does not scroll by itself. */
  const reveal = (el: HTMLElement) => {
    const box = viewport.current;
    const root = section.current;
    if (!box || !root || distance.get() === 0) return;
    box.scrollLeft = 0;
    const r = el.getBoundingClientRect();
    if (r.left >= 0 && r.right <= box.clientWidth) return;
    const inTrack = r.left + scrollYProgress.get() * distance.get();
    const part = Math.min(
      1,
      Math.max(0, (inTrack - box.clientWidth / 3) / distance.get())
    );
    window.scrollTo({
      top:
        root.getBoundingClientRect().top + window.scrollY + part * travel - 1,
    });
  };

  return (
    <section
      ref={section}
      className="pin:h-[calc(100svh+var(--travel))]"
      style={{ "--travel": `${travel}px` } as CSSProperties}
    >
      {/* Pinned, the opening text travels with the cards; swiped, it stays above them */}
      <div className="container-section pb-10 pin:hidden">
        <div className="content-section">
          <h2 className="titulo-seccion">{title}</h2>
          <p className="mt-5 max-w-2xl text-lead text-white/75">{body}</p>
        </div>
      </div>
      <div className="pin:sticky pin:top-0 pin:flex pin:h-svh pin:flex-col pin:justify-center pin:overflow-hidden pin:pt-16">
        <section
          ref={viewport}
          aria-label={label}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a row that scrolls needs the keyboard
          tabIndex={0}
          onFocus={(e) => {
            if (e.target !== e.currentTarget) reveal(e.target);
          }}
          className="snap-x snap-proximity overflow-x-auto overscroll-x-contain scroll-px-4 [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-signal sm:scroll-px-6 [&::-webkit-scrollbar]:hidden pin:snap-none pin:overflow-hidden"
        >
          <motion.div
            ref={track}
            style={{ x }}
            className="flex w-max items-stretch gap-4 px-[var(--sangria)] [--scene:min(128vw,34rem)] sm:gap-5 pin:gap-6 pin:[--scene:min(64svh,40rem)]"
          >
            <div className="hidden w-104 shrink-0 flex-col justify-end pr-10 pb-16 pin:flex">
              <h2 className="titulo-seccion">{title}</h2>
              <p className="mt-5 text-lead text-white/75">{body}</p>
            </div>
            <NearCtx.Provider value={near}>{children}</NearCtx.Provider>
          </motion.div>
        </section>
        <div className="container-section mt-8">
          <div className="content-section">
            <div className="hidden items-center gap-8 pin:flex">
              {counter ? (
                <p
                  aria-hidden="true"
                  className="flex items-baseline gap-4 text-copy-sm text-white/70"
                >
                  <motion.span className="titulo-seccion w-[5ch] whitespace-nowrap tabular-nums text-white">
                    {figure}
                  </motion.span>
                  {counter.label}
                </p>
              ) : null}
              <div className="h-0.5 grow overflow-hidden rounded-full bg-white/15">
                <motion.div
                  style={{ scaleX: bar }}
                  className="h-full origin-left bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The marker of a part of the scene («On the other side, the club»). */
export function SceneText({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex w-[62vw] max-w-72 shrink-0 snap-start flex-col justify-end pb-16 pin:w-72 pin:max-w-none pin:pl-6">
      <h3 className="text-step-title">{title}</h3>
      <p className="mt-3 text-copy text-white/70">{body}</p>
    </div>
  );
}

/** One step: the picture and, under it, the number (or a short mark like «50 %») and what happens. `ratio` is
 *  width over height; `progress`, the percentage of the counter of the scene when this step is in the middle. */
export function SceneStep({
  n,
  title,
  body,
  ratio = 0.8,
  progress,
  children,
}: {
  n?: number | string;
  title: string;
  body: string;
  ratio?: number;
  progress?: number;
  children: ReactNode;
}) {
  return (
    <figure
      data-progress={progress}
      className="w-[min(calc(var(--scene)*var(--ratio)),82vw)] shrink-0 snap-center"
      style={{ "--ratio": ratio } as CSSProperties}
    >
      <div className="relative h-[var(--scene)] overflow-hidden rounded-card bg-white/5">
        {children}
      </div>
      <figcaption className="mt-4 flex gap-3 pr-4">
        {n ? (
          <span className="shrink-0 whitespace-nowrap text-copy tabular-nums text-white/60">
            {n}
          </span>
        ) : null}
        <span className="block">
          <span className="block text-copy font-medium text-white">
            {title}
          </span>
          <span className="block text-copy-sm text-white/70">{body}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/** A picture that fills its box inside the scene. */
export function SceneImage({
  src,
  alt,
  sizes,
  className = "object-cover",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const near = useContext(NearCtx);
  return (
    <Image
      src={src}
      alt={alt}
      fill
      quality={90}
      sizes={sizes}
      loading={near ? "eager" : "lazy"}
      className={className}
    />
  );
}

/** Two captures of the same place: it turns into the second one when it has been seen for a moment. Its box
 *  comes in `className` and must be positioned (`absolute` or `relative`). */
export function SwapOnView({
  before,
  after,
  alt,
  sizes,
  className = "",
  crop = "",
}: {
  before: string;
  after: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Which side of the captures stays when the box is narrower than them (`object-right`). */
  crop?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.75 }}
      className={className}
    >
      <SceneImage
        src={before}
        alt=""
        sizes={sizes}
        className={`object-cover ${crop}`}
      />
      <motion.div
        className="absolute inset-0"
        variants={{ before: { opacity: 0 }, after: { opacity: 1 } }}
        transition={
          reduce ? { duration: 0 } : { duration: 0.45, delay: 0.9, ease: EASE }
        }
      >
        <SceneImage
          src={after}
          alt={alt}
          sizes={sizes}
          className={`object-cover ${crop}`}
        />
      </motion.div>
    </motion.div>
  );
}

/** A row of same-size cards that bleeds to the right edge, with a caption under each. */
export function CaseStrip({
  label,
  items,
  tone = "dark",
  shape = "portrait",
}: {
  label: string;
  /** The background it sits on. */
  tone?: "dark" | "light";
  /** `sheet`: landscape pages (a brand manual, a presentation), shown whole. */
  shape?: "portrait" | "sheet";
  items: { src: string; alt: string; title: string; body: string }[];
}) {
  const plugins = useMemo(() => [WheelGesturesPlugin()], []);
  return (
    <Carousel
      opts={{ align: "start", containScroll: "trimSnaps" }}
      plugins={plugins}
      aria-label={label}
    >
      <div style={{ marginRight: "calc(-1 * var(--sangria))" }}>
        <CarouselContent className="-ml-4 cursor-grab touch-pan-y touch-pinch-zoom select-none active:cursor-grabbing md:-ml-5">
          {items.map((item, i) => (
            <CarouselItem
              key={item.src}
              className={`pl-4 md:pl-5 ${shape === "sheet" ? "basis-[90%] sm:basis-[72%] lg:basis-[56%]" : "basis-[82%] sm:basis-[46%] lg:basis-[30%] 2xl:basis-[24%]"}`}
            >
              <Aparece retraso={Math.min(i, 3) * 0.08}>
                <figure>
                  <div
                    className={`relative overflow-hidden rounded-card bg-white/5 ${shape === "sheet" ? "aspect-[1500/1060]" : "aspect-[4/5]"}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      quality={90}
                      sizes={
                        shape === "sheet"
                          ? "(min-width: 1024px) 54vw, (min-width: 640px) 72vw, 90vw"
                          : "(min-width: 1536px) 24vw, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                      }
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-4 pr-4">
                    <span className="block text-copy font-medium">
                      {item.title}
                    </span>
                    <span
                      className={`block text-copy-sm ${tone === "light" ? "text-ink/70" : "text-white/70"}`}
                    >
                      {item.body}
                    </span>
                  </figcaption>
                </figure>
              </Aparece>
            </CarouselItem>
          ))}
          <div
            aria-hidden="true"
            className="shrink-0 grow-0 basis-[var(--sangria)]"
          />
        </CarouselContent>
      </div>
      <Mandos tone={tone} className="mt-8 flex" />
    </Carousel>
  );
}

/** A whole page inside its window that goes down and up by itself while it is on screen (GUIA-WORKS, R37).
 *  `unoptimized` on purpose: these captures are very long (up to 7 megapixels) and the optimiser turns them into
 *  AVIF, which Safari decodes in the frame in which they come into view (up to 72 ms, 2026-12-25). The WebP file
 *  itself, already made at its size, has no such jump. */
export function PageTour({
  src,
  alt,
  width,
  height,
  up,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Starts half way and goes up: for one of every two in a row of them. */
  up?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.3 });
  return (
    <div
      ref={ref}
      className={`page-tour overflow-hidden ${className}`}
      data-playing={seen}
      data-up={up}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        className="h-auto w-full"
      />
    </div>
  );
}
