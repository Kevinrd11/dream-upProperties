"use client";

import { useEffect, useRef } from "react";

/**
 * Titular que se revela línea a línea.
 *
 * El servidor emite el titular como texto plano —así no hay desajuste de
 * hidratación, ni salto de maquetación, ni titular invisible si el JavaScript
 * falla—. Ya en el cliente se mide dónde parte el navegador cada línea y se
 * reconstruye envolviendo cada una en una caja con `overflow: hidden`, que es
 * lo que permite que el texto suba desde debajo del recorte.
 *
 * No se usa un ancho de carácter estimado: se leen los `offsetTop` reales, de
 * modo que el corte respeta el `text-wrap: balance` del propio navegador.
 */
export function SplitLines({
  text,
  className,
  as: Tag = "h1",
  ...rest
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2";
  "data-hero"?: string;
} & React.HTMLAttributes<HTMLHeadingElement>) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /*
     * El corte ocurre después del primer pintado, así que si la hidratación
     * llega tarde el titular ya se vio: en ese caso se parte igual —el scroll
     * lo necesita— pero sin animar la entrada, para no reproducirla dos veces.
     */
    let animate = performance.now() < 900;
    let width = element.clientWidth;

    const split = () => {
      const words = text.split(" ");
      element.replaceChildren(
        ...words.flatMap((word, index) => {
          const span = document.createElement("span");
          span.className = "sl-word";
          span.textContent = word;
          return index < words.length - 1 ? [span, document.createTextNode(" ")] : [span];
        }),
      );

      // Agrupar por línea: cambio de offsetTop = línea nueva.
      const lines: string[][] = [];
      let top = Number.NaN;
      element.querySelectorAll<HTMLSpanElement>(".sl-word").forEach((span) => {
        const y = Math.round(span.offsetTop);
        if (y !== top) {
          lines.push([]);
          top = y;
        }
        lines[lines.length - 1].push(span.textContent ?? "");
      });

      element.replaceChildren(
        ...lines.map((line, index) => {
          const box = document.createElement("span");
          box.className = "sl-line";
          const inner = document.createElement("span");
          inner.className = "sl-line__in";
          inner.textContent = line.join(" ");
          if (animate) inner.style.animationDelay = `${0.13 + index * 0.1}s`;
          else inner.style.animation = "none";
          box.append(inner);
          return box;
        }),
      );
      element.classList.add("is-split");
    };

    split();
    // A partir de aquí cualquier reconstrucción es por cambio de ancho: se
    // reparte de nuevo, pero ya sin volver a animar.
    animate = false;

    const onResize = () => {
      if (element.clientWidth === width) return;
      width = element.clientWidth;
      element.textContent = text;
      split();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      element.textContent = text;
      element.classList.remove("is-split");
    };
  }, [text]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {text}
    </Tag>
  );
}
