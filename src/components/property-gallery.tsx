"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/content";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { ArrowIcon, CloseIcon, ExpandIcon } from "./icons";
import { Photo } from "./photo";

/**
 * La rejilla se adapta al número de fotos: con 1 o 2 imágenes la variante de
 * 3 celdas dejaba un hueco visible, que es el defecto que más se notaba en
 * la ficha de propiedad.
 */
export function PropertyGallery({
  images,
  title,
  locale,
}: {
  images: string[];
  title: string;
  locale: Locale;
}) {
  const es = locale === "es";
  const [openAt, setOpenAt] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const count = images.length;
  const variant = count === 1 ? "one" : count === 2 ? "two" : "many";
  const visible = variant === "many" ? images.slice(0, 3) : images;
  const hidden = count - visible.length;

  const open = useCallback((index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpenAt(index);
  }, []);

  const close = useCallback(() => {
    setOpenAt(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) => setOpenAt((current) => (current === null ? current : (current + delta + count) % count)),
    [count],
  );

  useScrollLock(openAt !== null);

  useEffect(() => {
    if (openAt === null) return;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); close(); }
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      if (event.key !== "Tab") return;
      // Ciclo de foco dentro del visor.
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openAt, close, step]);

  return (
    <>
      <div className={`property-gallery property-gallery--${variant} page-shell`}>
        {visible.map((image, index) => (
          <button
            type="button"
            className={`gallery-image gallery-image--${index + 1}`}
            key={image}
            onClick={(event) => open(index, event.currentTarget)}
            aria-label={`${es ? "Ampliar foto" : "Enlarge photo"} ${index + 1} ${es ? "de" : "of"} ${count}`}
          >
            <Photo
              src={image}
              alt={`${title} · ${es ? "foto" : "photo"} ${index + 1}`}
              fill
              priority={index === 0}
              sizes={
                variant === "one" ? "(max-width: 760px) 100vw, 1180px"
                  : variant === "two" ? "(max-width: 760px) 100vw, 590px"
                    : index === 0 ? "(max-width: 760px) 100vw, 780px" : "(max-width: 760px) 50vw, 390px"
              }
            />
            <span className="gallery-image__zoom" aria-hidden="true"><ExpandIcon /></span>
          </button>
        ))}
        {count > 1 && (
          <button
            type="button"
            className="gallery-all"
            onClick={(event) => open(0, event.currentTarget)}
          >
            {hidden > 0
              ? (es ? `Ver las ${count} fotos` : `View all ${count} photos`)
              : (es ? "Ver galería" : "View gallery")}
          </button>
        )}
      </div>

      {openAt !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — ${es ? "galería" : "gallery"}`}
          ref={dialogRef}
          onClick={(event) => { if (event.target === event.currentTarget) close(); }}
          onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        >
          <div className="lightbox__bar">
            <span className="lightbox__count">{openAt + 1} / {count}</span>
            <button type="button" className="lightbox__close" onClick={close} ref={closeRef}>
              <CloseIcon /><span className="sr-only">{es ? "Cerrar" : "Close"}</span>
            </button>
          </div>
          <figure className="lightbox__figure">
            <Photo
              src={images[openAt]}
              alt={`${title} · ${es ? "foto" : "photo"} ${openAt + 1}`}
              fill
              sizes="100vw"
              priority
            />
          </figure>
          {count > 1 && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)}>
                <ArrowIcon /><span className="sr-only">{es ? "Foto anterior" : "Previous photo"}</span>
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)}>
                <ArrowIcon /><span className="sr-only">{es ? "Foto siguiente" : "Next photo"}</span>
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
