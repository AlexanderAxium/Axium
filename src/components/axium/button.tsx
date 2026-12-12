import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * The one button of the Axium web (DESIGN.md, Componentes). Two variants and two sizes:
 * - primary: filled, carries the arrow. One per view is the main action.
 * - outline: the secondary action next to it, or a quiet CTA.
 * - tone: the background it sits on (light section or dark section / photo).
 * - size: "lg" only in the hero; everything else is "md".
 * Use <ButtonLink> for links, buttonClass() on a <button> or a <span> inside a card link.
 */

export type ButtonVariant = "primary" | "outline";
export type ButtonTone = "light" | "dark";
export type ButtonSize = "md" | "lg";

type Options = {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  className?: string;
};

const BASE =
  "group inline-flex shrink-0 items-center justify-center gap-3 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal disabled:pointer-events-none disabled:opacity-60";

const SIZE: Record<ButtonSize, string> = {
  md: "h-12 px-6 text-button",
  lg: "h-13 px-7 text-button-lg sm:h-14",
};

const LOOK: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    light: "bg-ink text-white hover:bg-ink-hover",
    dark: "bg-white text-ink hover:bg-white/85",
  },
  outline: {
    light: "border border-ink/20 text-ink hover:bg-ink/[0.04]",
    dark: "border border-white/30 text-white hover:bg-white/10",
  },
};

export function buttonClass({
  variant = "primary",
  tone = "light",
  size = "md",
  className = "",
}: Options = {}) {
  return `${BASE} ${SIZE[size]} ${LOOK[variant][tone]} ${className}`.trim();
}

/** The arrow of the primary button: turns 45° on hover. */
export function ButtonArrow({ size = "md" }: { size?: ButtonSize }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`${size === "lg" ? "size-6" : "size-5"} -mr-1 shrink-0 transition-transform duration-500 group-hover:rotate-45`}
    >
      <path
        d="M9.45 14.55l5.1-5.1m0 0h-4.46m4.46 0v4.46M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonLinkProps = Options &
  Omit<ComponentProps<typeof Link>, "className"> & { children: ReactNode };

export function ButtonLink({
  variant = "primary",
  tone = "light",
  size = "md",
  className,
  children,
  ...link
}: ButtonLinkProps) {
  return (
    <Link {...link} className={buttonClass({ variant, tone, size, className })}>
      <span>{children}</span>
      {variant === "primary" && <ButtonArrow size={size} />}
    </Link>
  );
}

/** For external links (WhatsApp): a plain <a>, same look. */
export function ButtonAnchor({
  variant = "primary",
  tone = "light",
  size = "md",
  className,
  children,
  ...a
}: Options & Omit<ComponentProps<"a">, "className"> & { children: ReactNode }) {
  return (
    <a {...a} className={buttonClass({ variant, tone, size, className })}>
      <span>{children}</span>
      {variant === "primary" && <ButtonArrow size={size} />}
    </a>
  );
}
