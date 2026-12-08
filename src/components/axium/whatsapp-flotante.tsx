"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTranslation } from "~/hooks/useTranslation";

/**
 * El botón flotante de WhatsApp (2026-10-22). Alexander: «un botón flotante de WhatsApp como
 * tienen otros de nuestros sistemas». Es el de Bookit y Vendiq (LandingWhatsApp / WhatsAppFloat):
 * el círculo verde abajo a la derecha, entrada suave, crece un poco con el ratón. Lo único que
 * cambia es el pulso de fondo: allá se repite sin parar; acá late UNA vez al aparecer (memoria
 * «animación sutil»: nada en bucle). El número es el de siempre de la web (contacto, servicios).
 *
 * En el inicio aparece recién al bajar (2026-10-23): en un celular chico tapaba el segundo botón
 * del hero («Ver casos»), y el hero ya tiene su llamado. En las demás páginas, desde el principio.
 */
const NUMERO = "51922342735";

export function WhatsappFlotante() {
  const { t } = useTranslation("common");
  const quieto = useReducedMotion();
  const href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(t("whatsappFlotante.mensaje"))}`;
  const ruta = usePathname();
  const [visible, setVisible] = useState(ruta !== "/");
  useEffect(() => {
    if (ruta !== "/") {
      setVisible(true);
      return;
    }
    const mirar = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    mirar();
    window.addEventListener("scroll", mirar, { passive: true });
    return () => window.removeEventListener("scroll", mirar);
  }, [ruta]);
  return (
    <motion.a
      href={href}
      data-lead="flotante"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappFlotante.etiqueta")}
      // escondido (arriba del todo en el inicio): fuera del foco y de los lectores de pantalla
      inert={!visible}
      // `--aviso-cookies`: el alto del aviso de cookies mientras está abierto (2026-11-04), para no
      // quedar debajo de esa barra. Sin aviso vale 0 y el botón queda donde siempre
      className={`fixed right-4 bottom-[calc(1rem+var(--aviso-cookies,0px))] md:bottom-[calc(1.5rem+var(--aviso-cookies,0px))] z-[80] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-colors duration-300 hover:bg-[#1EBE5B] md:right-6 ${visible ? "" : "pointer-events-none"}`}
      // El estado inicial y el pulso se pintan igual en el servidor y en el navegador:
      // useReducedMotion() da null en el servidor, y decidir el árbol con él rompía la
      // hidratación (React #418) a quien tiene «reducir movimiento». Ahí solo se quita la duración.
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={
        quieto
          ? { duration: 0 }
          : { duration: 0.4, delay: visible && ruta !== "/" ? 1 : 0 }
      }
      whileHover={quieto ? undefined : { scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        initial={{ scale: 1, opacity: 0.4 }}
        animate={{ scale: 1.7, opacity: 0 }}
        transition={
          quieto
            ? { duration: 0 }
            : { duration: 1.4, delay: 1.6, ease: "easeOut" }
        }
      />
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative size-7"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>
    </motion.a>
  );
}
