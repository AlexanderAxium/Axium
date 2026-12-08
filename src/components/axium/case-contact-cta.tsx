"use client";

import { Mail, Paperclip, Send, X } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Correo } from "~/components/axium/correo";
import contactData from "~/data/contact-cta-data.json";
import { useTranslation } from "~/hooks/useTranslation";
import { lead } from "~/lib/analytics";

/** El correo del CEO en dos partes, para que el HTML no lo traiga entero (SEO-82) */
const CORREO_CEO = contactData.ceo.email.split("@") as [string, string];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const },
  },
};

const SOURCE_OPTIONS = [
  { id: "source-1", key: "sourceGoogle", value: "google" },
  { id: "source-2", key: "sourceLinkedIn", value: "linkedin" },
  { id: "source-3", key: "sourceReferral", value: "referral" },
  { id: "source-4", key: "sourceSocial", value: "social" },
  { id: "source-5", key: "sourceOther", value: "other" },
] as const;

interface FormData {
  name: string;
  email: string;
  message: string;
  file: File | null;
  source: string;
}

const FORMULARIO_VACIO: FormData = {
  name: "",
  email: "",
  message: "",
  file: null,
  source: "",
};

// Los mismos límites que valida /api/contacto: se adelantan acá para avisar antes de enviar
const MAX_ARCHIVO = 5 * 1024 * 1024;
const EXTENSIONES = ["pdf", "doc", "docx", "png", "jpg", "jpeg"];

type Estado =
  | { tipo: "inicial" }
  | { tipo: "enviando" }
  | { tipo: "enviado" }
  | { tipo: "error"; mensaje: string };

/** El código de error de /api/contacto → la clave del mensaje. */
const MENSAJE_DE_ERROR: Record<string, string> = {
  datos_invalidos: "home.contactCta.form.errorInvalid",
  archivo_grande: "home.contactCta.form.errorFileSize",
  archivo_tipo: "home.contactCta.form.errorFileType",
  demasiados_envios: "home.contactCta.form.errorRateLimit",
};

// El fondo abstracto del escritorio: «aurora», elegida entre tres propuestas el 2026-10-23
// (Alexander: «me gustó el de aurora»); antes era abs1.jpg. En el celular va el degradado.
const FONDO = "/images/contacto/fondo-aurora.jpg";

export function CaseContactCTA() {
  const { t } = useTranslation("landing");
  const [formData, setFormData] = useState<FormData>(FORMULARIO_VACIO);
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const isSubmitting = estado.tipo === "enviando";
  const fileInputRef = useRef<HTMLInputElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  // Un botón de la página puede decir qué servicio o plan eligió la persona (2026-11-17, Marca y
  // crecimiento): dispara `axium:interes` con el texto y lo pone en el mensaje.
  // Cada botón reescribe lo que puso el anterior, pero nunca lo que escribió la persona.
  const ultimoInteres = useRef("");
  useEffect(() => {
    const alElegir = (e: Event) => {
      const texto = (e as CustomEvent<string>).detail;
      if (typeof texto !== "string" || !texto) return;
      setFormData((prev) => {
        const propio =
          prev.message.trim() !== "" && prev.message !== ultimoInteres.current;
        if (propio) return prev;
        ultimoInteres.current = texto;
        return { ...prev, message: texto };
      });
    };
    window.addEventListener("axium:interes", alElegir);
    return () => window.removeEventListener("axium:interes", alElegir);
  }, []);

  const mensajeDeError = (codigo?: string) =>
    t(MENSAJE_DE_ERROR[codigo ?? ""] ?? "home.contactCta.form.errorGeneric", {
      email: contactData.ceo.email,
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setEstado({ tipo: "enviando" });

    const cuerpo = new FormData();
    cuerpo.set("name", formData.name);
    cuerpo.set("email", formData.email);
    cuerpo.set("message", formData.message);
    if (formData.source) cuerpo.set("source", formData.source);
    if (formData.file) cuerpo.set("file", formData.file);
    cuerpo.set("pagina", window.location.pathname);
    cuerpo.set("website", honeypotRef.current?.value ?? "");

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        body: cuerpo,
      });
      const json = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;
      if (res.ok && json?.ok) {
        setEstado({ tipo: "enviado" });
        // SEO-99: el contacto, solo con éxito (y solo si Google cargó tras «Aceptar»)
        lead("formulario", "formulario-de-contacto");
        setFormData(FORMULARIO_VACIO);
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }
      setEstado({ tipo: "error", mensaje: mensajeDeError(json?.error) });
    } catch {
      setEstado({ tipo: "error", mensaje: mensajeDeError() });
    }
  };

  const quitarArchivo = () => {
    setFormData((prev) => ({ ...prev, file: null }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
      const problema = !EXTENSIONES.includes(extension)
        ? "archivo_tipo"
        : file.size > MAX_ARCHIVO
          ? "archivo_grande"
          : null;
      if (problema) {
        e.target.value = "";
        setFormData((prev) => ({ ...prev, file: null }));
        setEstado({ tipo: "error", mensaje: mensajeDeError(problema) });
        return;
      }
    }
    setFormData((prev) => ({ ...prev, file }));
    if (estado.tipo === "error") setEstado({ tipo: "inicial" });
  };

  const handleSourceSelect = (value: string) => {
    setFormData({
      ...formData,
      source: formData.source === value ? "" : value,
    });
  };

  return (
    <section
      id="contacto"
      data-nav-theme="light"
      className="w-full py-10 md:py-14 lg:py-20 bg-white"
    >
      <div className="container-section">
        <div className="content-section">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl p-6 md:p-8 lg:p-10 xl:p-12"
          >
            {/* Background móvil: mesh gradient oscuro sutil (sin imagen) */}
            <div
              className="absolute inset-0 z-[1] rounded-2xl sm:hidden"
              style={{
                background:
                  "radial-gradient(1200px 700px at 20% 20%, rgba(56,189,248,0.10) 0%, rgba(56,189,248,0) 55%), radial-gradient(900px 600px at 80% 30%, rgba(99,102,241,0.10) 0%, rgba(99,102,241,0) 60%), radial-gradient(900px 650px at 40% 85%, rgba(20,184,166,0.08) 0%, rgba(20,184,166,0) 55%), linear-gradient(180deg, #07101f 0%, #050b16 100%)",
              }}
              aria-hidden
            />

            {/* Background desktop: imagen + overlay */}
            <div
              className="absolute inset-0 z-[1] rounded-2xl hidden sm:block bg-cover bg-center"
              style={{ backgroundImage: `url('${FONDO}')` }}
              aria-hidden
            />
            <div
              className="absolute inset-0 z-[2] rounded-2xl hidden sm:block"
              style={{
                background:
                  "linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.05) 100%)",
              }}
              aria-hidden
            />

            <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
              <div className="flex flex-col justify-between lg:w-[40%]">
                <div>
                  <motion.h2
                    variants={itemVariants}
                    className="titulo-seccion mb-4"
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #B8D4E8 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {t("home.contactCta.title")}
                  </motion.h2>

                  <motion.p
                    variants={itemVariants}
                    className="sm:hidden text-body-sm text-gray-300 max-w-[400px] leading-relaxed"
                  >
                    {t("home.contactCta.step1")} {t("home.contactCta.step2")}
                  </motion.p>

                  <motion.ul
                    variants={itemVariants}
                    className="hidden sm:flex flex-col gap-3 text-body-sm text-gray-400 max-w-[400px]"
                  >
                    <li className="leading-relaxed">
                      <span className="text-accent font-semibold">1.</span>{" "}
                      {t("home.contactCta.step1")}
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-accent font-semibold">2.</span>{" "}
                      {t("home.contactCta.step2")}
                    </li>
                  </motion.ul>
                </div>

                <motion.div
                  variants={itemVariants}
                  className="hidden md:block mt-8"
                >
                  <p className="text-body-sm mb-3 text-white/90">
                    {t("home.contactCta.ceoSectionTitle")}
                  </p>
                  <div className="relative flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 max-w-[380px]">
                    <div className="flex items-center gap-3">
                      <Image
                        src={contactData.ceo.image}
                        alt={contactData.ceo.name}
                        width={50}
                        height={50}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-body font-bold text-white">
                          {contactData.ceo.name}
                        </span>
                        <span className="text-body-sm text-white/60">
                          {t("home.contactCta.ceoPosition")}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {/* Red social LinkedIn - comentado por ahora */}
                      {/* <a
                        href={contactData.ceo.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors duration-300 hover:bg-white/10"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                      </a> */}
                      <Correo
                        usuario={CORREO_CEO[0]}
                        dominio={CORREO_CEO[1]}
                        target="_blank"
                        rel="noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors duration-300 hover:bg-white/10"
                        aria-label="Email"
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </Correo>
                    </div>
                  </div>
                </motion.div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3.5 lg:flex-1"
                encType="multipart/form-data"
              >
                {/* Honeypot: fuera de la vista y del tabulador. Una persona no lo ve ni lo llena;
                    un bot que completa todo, sí, y /api/contacto lo descarta */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden"
                >
                  <label>
                    Sitio web
                    <input
                      ref={honeypotRef}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      defaultValue=""
                    />
                  </label>
                </div>
                <motion.div
                  variants={itemVariants}
                  className="flex flex-col sm:flex-row gap-3.5"
                >
                  <div className="relative flex-1 group rounded-lg p-[1px] transition-all duration-300 bg-white/10 hover:bg-gradient-to-r hover:from-secondary hover:via-transparent hover:to-accent focus-within:bg-gradient-to-r focus-within:from-secondary focus-within:via-transparent focus-within:to-accent">
                    <input
                      type="text"
                      placeholder={t("home.contactCta.form.namePlaceholder")}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="text-body h-11 md:h-12 w-full rounded-[7px] bg-[#0d1a30] px-4 text-white placeholder:text-gray-400 outline-none"
                      name="name"
                    />
                  </div>
                  <div className="relative flex-1 group rounded-lg p-[1px] transition-all duration-300 bg-white/10 hover:bg-gradient-to-r hover:from-secondary hover:via-transparent hover:to-accent focus-within:bg-gradient-to-r focus-within:from-secondary focus-within:via-transparent focus-within:to-accent">
                    <input
                      type="email"
                      placeholder={t("home.contactCta.form.emailPlaceholder")}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      autoComplete="email"
                      className="text-body h-11 md:h-12 w-full rounded-[7px] bg-[#0d1a30] px-4 text-white placeholder:text-gray-400 outline-none"
                      name="email"
                    />
                  </div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="relative group rounded-lg p-[1px] transition-all duration-300 bg-white/10 hover:bg-gradient-to-r hover:from-secondary hover:via-transparent hover:to-accent focus-within:bg-gradient-to-r focus-within:from-secondary focus-within:via-transparent focus-within:to-accent"
                >
                  <textarea
                    placeholder={t("home.contactCta.form.messagePlaceholder")}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={4}
                    className="text-body w-full min-h-[110px] rounded-[7px] bg-[#0d1a30] px-4 py-3 text-white placeholder:text-gray-400 outline-none resize-none"
                    name="message"
                  />
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="relative group hidden sm:flex flex-wrap items-center gap-x-3 gap-y-1.5"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    name="file"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-body-sm flex h-10 max-w-full items-center gap-2 rounded-lg bg-secondary px-4 font-medium text-white transition-all duration-300 hover:bg-accent hover:text-primary"
                  >
                    <span className="truncate">
                      {formData.file
                        ? formData.file.name
                        : t("home.contactCta.form.attachFileLabel")}
                    </span>
                    <Paperclip className="h-3.5 w-3.5 shrink-0" />
                  </button>
                  {formData.file ? (
                    <button
                      type="button"
                      onClick={quitarArchivo}
                      aria-label={t("home.contactCta.form.removeFile")}
                      title={t("home.contactCta.form.removeFile")}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors duration-300 hover:bg-white/15"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="text-body-sm text-white/50">
                      {t("home.contactCta.form.fileHint")}
                    </span>
                  )}
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="mt-1 hidden sm:flex flex-col gap-2.5"
                >
                  <p className="text-body-sm text-white/90">
                    {t("home.contactCta.sourceTitle")}
                  </p>
                  <ul className="hidden sm:flex flex-wrap gap-2">
                    {SOURCE_OPTIONS.map((option) => (
                      <li key={option.id}>
                        <button
                          type="button"
                          onClick={() => handleSourceSelect(option.value)}
                          className={`text-pill relative flex h-9 items-center justify-center whitespace-nowrap rounded-lg border px-3.5 font-medium transition-all duration-300 ${
                            formData.source === option.value
                              ? "border-accent bg-accent/20 text-accent"
                              : "border-white/20 bg-white/5 text-white hover:border-accent/50 hover:bg-accent/10"
                          }`}
                        >
                          {t(`home.contactCta.${option.key}`)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div variants={itemVariants} className="mt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-body-sm group flex h-11 md:h-12 items-center justify-center gap-2 rounded-lg bg-white/10 border border-white/10 px-7 font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-white/20 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      t("home.contactCta.form.submitting")
                    ) : (
                      <>
                        {t("home.contactCta.form.submitLabel")}
                        <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                  {/* El resultado real del envío: siempre montado para que el lector de pantalla
                      anuncie el cambio */}
                  <div aria-live="polite" aria-atomic="true">
                    {estado.tipo === "enviado" && (
                      <p className="text-body-sm mt-3 text-accent">
                        {t("home.contactCta.form.success")}
                      </p>
                    )}
                    {estado.tipo === "error" && (
                      <p className="text-body-sm mt-3 text-red-300">
                        {estado.mensaje}
                      </p>
                    )}
                  </div>
                </motion.div>
              </form>

              <motion.div variants={itemVariants} className="md:hidden">
                <p className="text-body-sm mb-3 text-white/90">
                  {t("home.contactCta.ceoSectionTitle")}
                </p>
                <div className="relative flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3">
                    <Image
                      src={contactData.ceo.image}
                      alt={contactData.ceo.name}
                      width={50}
                      height={50}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-body font-bold text-white">
                        {contactData.ceo.name}
                      </span>
                      <span className="text-body-sm text-white/60">
                        {t("home.contactCta.ceoPosition")}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Red social LinkedIn - comentado por ahora */}
                    {/* <a
                      href={contactData.ceo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors duration-300 hover:bg-white/10"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                    </a> */}
                    <Correo
                      usuario={CORREO_CEO[0]}
                      dominio={CORREO_CEO[1]}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-white transition-colors duration-300 hover:bg-white/10"
                      aria-label="Email"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </Correo>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
