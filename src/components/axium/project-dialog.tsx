"use client";

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ButtonArrow, buttonClass } from "~/components/axium/button";
import type { ProjectDialogPanel } from "~/components/axium/project-dialog-panel";
import type { Pieza } from "~/components/axium/servicios-seis";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * The button of the process section that opens the project form. The form (project-dialog-panel.tsx)
 * is not part of the first load: it is fetched when the button is about to come into view. Kept in
 * state and not behind next/dynamic: React holds a lazy component back up to 300 ms, and the click
 * felt dead.
 */
export function ProjectDialog({ sentScene }: { sentScene: Pieza[] }) {
  const { t } = useTranslation("landing");
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  /** Once mounted it stays, so closing it does not lose what the person wrote. */
  const [Panel, setPanel] = useState<typeof ProjectDialogPanel | null>(null);
  const [origin, setOrigin] = useState<CSSProperties>({});

  const load = useCallback(() => {
    void import("~/components/axium/project-dialog-panel").then((m) =>
      setPanel(() => m.ProjectDialogPanel)
    );
  }, []);

  useEffect(() => {
    if (!button.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        load();
        observer.disconnect();
      },
      { rootMargin: "400px" }
    );
    observer.observe(button.current);
    return () => observer.disconnect();
  }, [load]);

  // The plate leaves from the button and goes back to it, wherever the page is scrolled
  const onOpenChange = (next: boolean) => {
    const r = button.current?.getBoundingClientRect();
    if (r)
      setOrigin({
        "--from-x": `${r.left + r.width / 2 - window.innerWidth / 2}px`,
        "--from-y": `${r.top + r.height / 2 - window.innerHeight / 2}px`,
      } as CSSProperties);
    if (!Panel) load();
    setOpen(next);
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => onOpenChange(true)}
        className={buttonClass()}
      >
        <span>{t("home.procesoFases.proyecto.abrir")}</span>
        <ButtonArrow />
      </button>
      {Panel && (
        <Panel
          sentScene={sentScene}
          open={open}
          origin={origin}
          onOpenChange={onOpenChange}
          onClosed={() => button.current?.focus({ preventScroll: true })}
        />
      )}
    </>
  );
}
