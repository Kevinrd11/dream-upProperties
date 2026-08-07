"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

/**
 * Acceso permanente a WhatsApp en todo el sitio.
 *
 * Antes la barra fija de contacto existía únicamente en la ficha de propiedad:
 * en el inicio, el listado y las páginas de información el visitante tenía que
 * llegar al pie o abrir el menú. Con el acceso siempre a un toque, los CTAs de
 * WhatsApp repetidos en cada banda dejan de ser necesarios.
 *
 * En la ficha no se muestra: allí la barra fija ya ocupa ese lugar y el mensaje
 * lleva además la referencia de la propiedad.
 *
 * Se repliega mientras el buscador del inicio está en pantalla. En móvil el
 * botón cae justo encima del botón de búsqueda y lo tapaba; durante ese tramo
 * WhatsApp sigue accesible desde «Hablar con un asesor», que es el mismo
 * enlace. En el resto del sitio no hay buscador que observar y el botón no se
 * mueve nunca.
 */
export function WhatsAppFab({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const label = es ? "Escribir por WhatsApp" : "Message us on WhatsApp";
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const fab = ref.current;
    const search = document.querySelector(".hero-search");
    if (!fab || !search || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => fab.classList.toggle("is-tucked", entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(search);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      className="whatsapp-fab"
      href={whatsappUrl(es ? "Hola, quisiera información sobre una propiedad." : "Hello, I’d like information about a property.")}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      <WhatsAppIcon />
    </a>
  );
}
