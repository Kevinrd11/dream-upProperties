"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";
import { useFavorites } from "@/lib/use-favorites";
import { HeartIcon } from "./icons";

/**
 * Única parte cliente de la tarjeta: así la grilla entera se sirve
 * como Server Component.
 */
export function FavoriteButton({
  id,
  locale,
  variant = "floating",
  withLabel = false,
}: {
  id: string;
  locale: Locale;
  variant?: "floating" | "inline";
  withLabel?: boolean;
}) {
  const { has, toggle } = useFavorites();
  const [announcement, setAnnouncement] = useState("");
  const saved = has(id);
  const es = locale === "es";

  const label = saved
    ? (es ? "Quitar de favoritos" : "Remove from favorites")
    : (es ? "Guardar en favoritos" : "Save to favorites");

  function onClick() {
    const nowSaved = toggle(id);
    setAnnouncement(
      nowSaved
        ? (es ? "Guardada en favoritos" : "Saved to favorites")
        : (es ? "Quitada de favoritos" : "Removed from favorites"),
    );
  }

  return (
    <>
      <button
        type="button"
        className={`favorite favorite--${variant} ${saved ? "is-saved" : ""}`}
        onClick={onClick}
        aria-pressed={saved}
        aria-label={withLabel ? undefined : label}
      >
        <HeartIcon />
        {withLabel && <span>{saved ? (es ? "Guardada" : "Saved") : (es ? "Guardar" : "Save")}</span>}
      </button>
      <span className="sr-only" role="status">{announcement}</span>
    </>
  );
}
