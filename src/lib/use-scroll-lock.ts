"use client";

import { useEffect } from "react";

/**
 * Bloquea el scroll de fondo mientras hay una capa abierta (lightbox, menú).
 *
 * Se actúa sobre <html> y se restaura la posición a mano: aplicar
 * `overflow: hidden` al <body> —que ya lleva `overflow-x: hidden`— propaga el
 * valor al viewport y devuelve la página al inicio, de modo que al cerrar la
 * capa el visitante perdía el punto donde estaba.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const y = window.scrollY;
    const previousOverflow = root.style.overflow;
    const previousGutter = root.style.scrollbarGutter;

    root.style.overflow = "hidden";
    // Evita el salto horizontal al desaparecer la barra de desplazamiento.
    root.style.scrollbarGutter = "stable";

    return () => {
      root.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
      window.scrollTo(0, y);
    };
  }, [active]);
}
