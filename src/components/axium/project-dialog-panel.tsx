"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useId, useRef, useState } from "react";
import {
  ButtonArrow,
  buttonClass,
  iconButtonClass,
} from "~/components/axium/button";
import {
  Grafico,
  IridescentStops,
  type Pieza,
} from "~/components/axium/servicios-seis";
import contactData from "~/data/contact-cta-data.json";
import { ANCLA_SERVICIO } from "~/data/servicios-del-caso";
import { useTranslation } from "~/hooks/useTranslation";
import { textoEn } from "~/lib/alt";
import { lead } from "~/lib/analytics";
import { sendContact } from "~/lib/contact-form";

/**
 * The project form of the process section (2026-12-23). Alexander passed a reference: a serrated
 * seal that grows until it leaves the screen, with the form inside. Ours keeps the gesture and
 * changes the piece: a hexagonal plate, which is the silhouette of the isometric cube of the phase
 * icons, with the same iridescent on its sides and the same line frame behind. It grows out of the
 * button that opens it. Where the reference asks for a budget, this one asks for the phase, with the
 * icons of the section.
 *
 * Only `transform` and `opacity` move (keyframes `plate-*` in globals.css), and nothing is blurred:
 * the home froze in Safari because of blurs over moving layers.
 */

export type ProjectPhase = { id: string; label: string; scene: Pieza[] };

type Status =
  | { kind: "idle" | "sending" | "sent" }
  | { kind: "error"; key: string };

const EMPTY = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  phase: "",
  message: "",
};
type Values = typeof EMPTY;

// ── The plate, in units of its radius (100): a hexagon standing on a vertex ──────────────────────
const COS30 = 0.866;
const HEX: [number, number][] = [
  [0, -100],
  [86.6, -50],
  [86.6, 50],
  [0, 100],
  [-86.6, 50],
  [-86.6, -50],
];
/** How thick the plate is, and how far behind it the line frame sits. */
const DEPTH = 9;
const FRAME = 15;
const shift = ([x, y]: [number, number], d: number): [number, number] => [
  x + d * COS30,
  y - d / 2,
];
const poly = (points: [number, number][]) =>
  points.map((p) => p.map((n) => n.toFixed(2)).join(",")).join(" ");
const at = (i: number) => HEX[i % 6] as [number, number];
const side = (i: number) =>
  poly([at(i), at(i + 1), shift(at(i + 1), DEPTH), shift(at(i), DEPTH)]);

function Plate() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      className="plate absolute top-1/2 left-1/2 overflow-visible"
    >
      <defs>
        <linearGradient id={`${uid}a`} x1="0" y1="0" x2="1.7" y2="1.7">
          <IridescentStops />
        </linearGradient>
        <linearGradient id={`${uid}b`} x1="0" y1="0" x2="0.35" y2="1.3">
          <IridescentStops />
        </linearGradient>
      </defs>
      {/* the frame, behind and to the left, as in the icons */}
      <g
        className="plate-frame stroke-ink/50"
        fill="none"
        strokeWidth="1.25"
        strokeLinejoin="round"
      >
        <polygon
          points={poly(HEX.map((p) => shift(p, -FRAME)))}
          vectorEffect="non-scaling-stroke"
        />
        {[3, 4, 5].map((i) => (
          <polyline
            key={i}
            points={poly([at(i), shift(at(i), -FRAME)])}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <polygon points={side(0)} fill={`url(#${uid}a)`} />
      <polygon points={side(1)} fill={`url(#${uid}b)`} />
      <polygon points={poly(HEX)} className="fill-ink" />
    </svg>
  );
}

const field =
  "w-full rounded-lg border border-white/35 bg-white/[0.04] px-4 text-base text-white outline-none transition-colors duration-200 placeholder:text-white/50 hover:border-white/60 focus:border-signal focus:ring-1 focus:ring-signal sm:text-button sm:font-normal";
const labelText = "mb-1.5 block text-small text-white/80";

export function ProjectDialogPanel({
  phases,
  open,
  origin,
  onOpenChange,
  onClosed,
}: {
  phases: ProjectPhase[];
  open: boolean;
  /** --from-x and --from-y: where the button is, measured from the centre of the screen */
  origin: CSSProperties;
  onOpenChange: (open: boolean) => void;
  /** the plate is gone: the focus goes back to the button */
  onClosed: () => void;
}) {
  const { t, locale } = useTranslation("landing");
  const K = "home.procesoFases.proyecto";
  const [values, setValues] = useState<Values>(EMPTY);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  /** Which phase icon draws itself again, and how many times it has been picked. */
  const [picks, setPicks] = useState<Record<string, number>>({});
  const panel = useRef<HTMLDivElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const sending = status.kind === "sending";

  const set = (key: keyof Values) => (e: { target: { value: string } }) =>
    setValues((prev) => ({ ...prev, [key]: e.target.value }));

  // The dialog covers the screen, so «outside» is what the hexagon leaves uncovered
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (panel.current?.contains(e.target as Node)) return;
    const box = e.currentTarget
      .querySelector(".plate")
      ?.getBoundingClientRect();
    if (!box) return;
    const r = box.height / 2;
    const dx = Math.abs(e.clientX - (box.left + box.width / 2));
    const dy = Math.abs(e.clientY - (box.top + r));
    if (dx > r * COS30 || dy > r - dx * 0.577) onOpenChange(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setStatus({ kind: "sending" });
    const body = new FormData();
    for (const [key, value] of Object.entries(values))
      if (value) body.set(key, value);
    body.set("website", honeypot.current?.value ?? "");
    const error = await sendContact(body);
    if (error) {
      setStatus({ kind: "error", key: error });
      return;
    }
    lead("formulario", "proyecto-en-fases");
    setValues(EMPTY);
    setStatus({ kind: "sent" });
    panel.current?.focus();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="plate-veil fixed inset-0 z-[110] bg-white/80" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          onPointerDown={onPointerDown}
          onOpenAutoFocus={(e) => {
            // on a phone, focusing the first field would open the keyboard over the animation
            e.preventDefault();
            panel.current?.focus();
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            onClosed();
            // the next time it opens with the form, not with the thank-you
            setStatus((prev) =>
              prev.kind === "sent" ? { kind: "idle" } : prev
            );
          }}
          className="plate-stage fixed inset-0 z-[111] overflow-hidden outline-none"
          style={origin}
        >
          <Plate />
          <div className="plate-content absolute inset-x-0 inset-y-5 overflow-y-auto overscroll-contain sm:inset-y-0">
            <div className="flex min-h-full items-center justify-center px-4 py-6 sm:py-10">
              <div
                ref={panel}
                tabIndex={-1}
                className="w-full max-w-[640px] text-white outline-none"
              >
                {status.kind === "sent" ? (
                  <div className="mx-auto flex max-w-[420px] flex-col items-center text-center">
                    <div className="size-[150px]">
                      <Grafico
                        id="sent"
                        escena={phases.at(-1)?.scene}
                        icono
                        toque={1}
                      />
                    </div>
                    <Dialog.Title className="mt-8 text-dialog-title">
                      {t(`${K}.enviadoTitulo`)}
                    </Dialog.Title>
                    <p className="mt-4 text-copy text-white/75">
                      {t(`${K}.enviadoTexto`)}
                    </p>
                    <Dialog.Close
                      className={buttonClass({
                        variant: "outline",
                        tone: "dark",
                        className: "mt-8",
                      })}
                    >
                      {t(`${K}.cerrar`)}
                    </Dialog.Close>
                  </div>
                ) : (
                  <form onSubmit={submit}>
                    <div className="flex items-center justify-between gap-6">
                      <Dialog.Title className="text-dialog-title">
                        {t(`${K}.titulo`)}
                      </Dialog.Title>
                      <Dialog.Close
                        aria-label={t(`${K}.cerrar`)}
                        className={iconButtonClass({ tone: "dark" })}
                      >
                        <X className="size-5" />
                      </Dialog.Close>
                    </div>

                    {/* Honeypot: people never see it, bots fill it, /api/contacto drops it */}
                    <div aria-hidden="true" className="honeypot">
                      <label>
                        Sitio web
                        <input
                          ref={honeypot}
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          defaultValue=""
                        />
                      </label>
                    </div>

                    <fieldset className="mt-6">
                      <legend className={labelText}>{t(`${K}.fase`)}</legend>
                      <div className="grid grid-cols-4 gap-2 sm:gap-3">
                        {phases.map((p) => (
                          <label
                            key={p.id}
                            className="group/phase relative flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-white/20 px-1 pt-3 pb-2.5 text-center text-caption text-white/75 transition-colors duration-200 hover:border-white/50 hover:text-white has-checked:border-signal has-checked:bg-white/10 has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal"
                          >
                            <input
                              type="radio"
                              name="phase"
                              value={p.id}
                              checked={values.phase === p.id}
                              onChange={(e) => {
                                set("phase")(e);
                                setPicks((prev) => ({
                                  ...prev,
                                  [p.id]: (prev[p.id] ?? 0) + 1,
                                }));
                              }}
                              className="absolute inset-0 cursor-pointer appearance-none opacity-0"
                            />
                            <span className="size-11 opacity-60 transition-opacity duration-200 group-hover/phase:opacity-100 group-has-checked/phase:opacity-100 sm:size-12">
                              <Grafico
                                id={p.id}
                                escena={p.scene}
                                icono
                                quieto
                                grosor={3.4}
                                velocidad={1.6}
                                toque={picks[p.id] ?? 0}
                              />
                            </span>
                            <span className="leading-tight">{p.label}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mt-5 grid gap-x-4 gap-y-3.5 sm:grid-cols-2">
                      <label>
                        <span className={labelText}>{t(`${K}.nombre`)}</span>
                        <input
                          type="text"
                          required
                          maxLength={120}
                          autoComplete="name"
                          value={values.name}
                          onChange={set("name")}
                          className={`${field} h-11`}
                        />
                      </label>
                      <label>
                        <span className={labelText}>
                          {t(`${K}.empresa`)}{" "}
                          <span className="text-white/55">
                            {t(`${K}.opcional`)}
                          </span>
                        </span>
                        <input
                          type="text"
                          maxLength={120}
                          autoComplete="organization"
                          value={values.company}
                          onChange={set("company")}
                          className={`${field} h-11`}
                        />
                      </label>
                      <label>
                        <span className={labelText}>{t(`${K}.correo`)}</span>
                        <input
                          type="email"
                          required
                          maxLength={254}
                          autoComplete="email"
                          value={values.email}
                          onChange={set("email")}
                          className={`${field} h-11`}
                        />
                      </label>
                      <label>
                        <span className={labelText}>
                          WhatsApp{" "}
                          <span className="text-white/55">
                            {t(`${K}.opcional`)}
                          </span>
                        </span>
                        <input
                          type="tel"
                          maxLength={40}
                          autoComplete="tel"
                          placeholder="+51"
                          value={values.phone}
                          onChange={set("phone")}
                          className={`${field} h-11`}
                        />
                      </label>
                      <label className="sm:col-span-2">
                        <span className={labelText}>{t(`${K}.servicio`)}</span>
                        <select
                          value={values.service}
                          onChange={set("service")}
                          className={`${field} plate-select h-11 appearance-none pr-10`}
                        >
                          <option value="">{t(`${K}.servicioVacio`)}</option>
                          {Object.entries(ANCLA_SERVICIO).map(([id, name]) => (
                            <option key={id} value={textoEn(name, "es")}>
                              {textoEn(name, locale)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="sm:col-span-2">
                        <span className={labelText}>{t(`${K}.mensaje`)}</span>
                        <textarea
                          required
                          rows={3}
                          maxLength={5000}
                          placeholder={t(`${K}.mensajeEjemplo`)}
                          value={values.message}
                          onChange={set("message")}
                          className={`${field} block resize-none py-2.5`}
                        />
                      </label>
                    </div>

                    <div className="mt-5 flex flex-col gap-4 sm:flex-row-reverse sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={sending}
                        className={buttonClass({ tone: "dark" })}
                      >
                        <span>
                          {t(
                            sending
                              ? "home.contactCta.form.submitting"
                              : `${K}.enviar`
                          )}
                        </span>
                        {!sending && <ButtonArrow />}
                      </button>
                      <p className="max-w-[44ch] text-caption text-white/65">
                        {t(`${K}.privacidad`)}{" "}
                        <Link
                          href="/legal/privacy"
                          target="_blank"
                          className="text-white/85 underline underline-offset-4 hover:text-white"
                        >
                          {t(`${K}.privacidadEnlace`)}
                        </Link>
                        .
                      </p>
                    </div>
                    <div aria-live="polite" aria-atomic="true">
                      {status.kind === "error" && (
                        <p className="mt-3 text-small text-red-300">
                          {t(status.key, { email: contactData.ceo.email })}
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
