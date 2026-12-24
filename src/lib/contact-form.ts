/** What /api/contacto answers, shared by the contact section and the project dialog. */

/** Error code of /api/contacto → key of the message in the `landing` namespace. */
const ERROR_KEYS: Record<string, string> = {
  datos_invalidos: "home.contactCta.form.errorInvalid",
  archivo_grande: "home.contactCta.form.errorFileSize",
  archivo_tipo: "home.contactCta.form.errorFileType",
  demasiados_envios: "home.contactCta.form.errorRateLimit",
};

export const contactErrorKey = (code?: string) =>
  ERROR_KEYS[code ?? ""] ?? "home.contactCta.form.errorGeneric";

/** Sends the form. Resolves to null when it went through, or to the key of the error message. */
export async function sendContact(body: FormData): Promise<string | null> {
  body.set("pagina", window.location.pathname);
  try {
    const res = await fetch("/api/contacto", { method: "POST", body });
    const json = (await res.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;
    return res.ok && json?.ok ? null : contactErrorKey(json?.error);
  } catch {
    return contactErrorKey();
  }
}
