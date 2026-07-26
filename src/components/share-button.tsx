"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";
import { copy } from "@/lib/content";
import { CheckIcon, ShareIcon } from "./icons";

/** Compartir nativo donde exista; copiar el enlace donde no. */
export function ShareButton({ locale, title }: { locale: Locale; title: string }) {
  const t = copy[locale];
  const [copied, setCopied] = useState(false);

  async function onClick() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // El usuario canceló el diálogo nativo: no es un error que reportar.
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      /* Sin portapapeles disponible no hay acción alternativa razonable. */
    }
  }

  return (
    <button type="button" className="share-button" onClick={onClick}>
      {copied ? <CheckIcon /> : <ShareIcon />}
      <span>{copied ? t.linkCopied : t.share}</span>
    </button>
  );
}
