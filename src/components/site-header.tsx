"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/content";
import { copy, listingPath, locales, pagePath, resolveRoute } from "@/lib/content";
import { useFavorites } from "@/lib/use-favorites";
import { contact } from "@/lib/site";
import { CloseIcon, HeartIcon, MenuIcon } from "./icons";

/** La misma página en el otro idioma, resuelta desde la URL actual. */
function alternateHref(pathname: string, locale: Locale) {
  const other: Locale = locale === "es" ? "en" : "es";
  const [, first, ...rest] = pathname.split("/");
  if (!locales.includes(first as Locale)) return `/${other}`;
  const route = resolveRoute(first as Locale, rest.filter(Boolean));
  return route ? pagePath(other, route.kind, route.slug) : `/${other}`;
}

export function SiteHeader({ locale, overlay = false }: { locale: Locale; overlay?: boolean }) {
  const t = copy[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { ids } = useFavorites();
  const es = locale === "es";

  /*
   * El header se vuelve sólido al bajar: en fichas largas la navegación y el
   * CTA de contacto siguen disponibles.
   *
   * Con el hero convertido en secuencia anclada, un umbral fijo de 40 px ya no
   * sirve en el inicio: la barra pasaba a papel a los dos dedos de scroll y se
   * quedaba en tinta oscura sobre una fotografía oscura durante toda la
   * transición. Cuando hay escena, el umbral es el 86 % de su recorrido, justo
   * cuando entra el velo claro que da paso al buscador.
   */
  useEffect(() => {
    let threshold = 40;

    const measure = () => {
      const scene = document.querySelector<HTMLElement>(".hero-scene");
      if (!scene) {
        threshold = 40;
        return;
      }
      const start = scene.offsetTop;
      const end = start + scene.offsetHeight - window.innerHeight;
      threshold = Math.max(40, start + (end - start) * 0.86);
    };

    const onScroll = () => setScrolled(window.scrollY > threshold);
    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  /*
   * Sin bloqueo de scroll aquí, a propósito. `useScrollLock` pone
   * `overflow: hidden` en <html>, y eso anula el `position: sticky` del propio
   * header: con la página bajada, al abrir el menú el header saltaba a su
   * posición estática —arriba del documento, fuera de pantalla— y el panel se
   * iba con él, de modo que el menú no aparecía. El panel usa
   * `overscroll-behavior: contain` para que su propio scroll no arrastre la
   * página. El lightbox sí conserva el bloqueo: es una capa fija a pantalla
   * completa y no depende de ningún sticky.
   */

  /*
   * Menú móvil: Escape cierra y el tabulador queda dentro del header. Sin la
   * trampa, con el panel abierto el foco se iba al contenido de fondo —que
   * sigue visible detrás— y no había forma de saber dónde estaba.
   * El recorrido incluye el propio botón de cierre, así que siempre hay salida.
   */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !headerRef.current) return;
      // getClientRects descarta lo que está en display:none, que es como se
      // oculta la navegación de escritorio en este breakpoint.
      const focusable = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>('a[href]:not(.skip-link), button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const outside = !(active instanceof Node) || !headerRef.current.contains(active);
      if (event.shiftKey && (outside || active === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (outside || active === last)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Al cambiar de ruta el menú se cierra; se ajusta en render en lugar de en
  // un efecto para no encadenar un segundo pase.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const links: [string, string][] = [
    [listingPath(locale), t.nav.properties],
    [pagePath(locale, "invest"), t.nav.invest],
    [pagePath(locale, "sell"), t.nav.sell],
    [pagePath(locale, "about"), t.nav.about],
  ];

  const className = [
    "site-header",
    overlay ? "site-header--overlay" : "",
    scrolled ? "is-scrolled" : "",
    open ? "is-open" : "",
  ].filter(Boolean).join(" ");

  return (
    <header className={className} ref={headerRef}>
      <a className="skip-link" href="#main">{es ? "Saltar al contenido" : "Skip to content"}</a>
      <div className="header-inner">
        <Link href={`/${locale}`} className="brand" aria-label="DreamUp Properties">
          <span className="brand-word">DREAM<span>UP</span></span>
          <small>properties</small>
        </Link>
        <nav className="desktop-nav" aria-label={es ? "Navegación principal" : "Main navigation"}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link
            className="locale-switch"
            href={alternateHref(pathname, locale)}
            hrefLang={es ? "en-US" : "es-CR"}
            aria-label={es ? "Switch to English" : "Cambiar a español"}
          >
            {es ? "EN" : "ES"}
          </Link>
          <Link
            className="icon-button header-heart"
            href={pagePath(locale, "favorites")}
            aria-label={es ? `Favoritos (${ids.length})` : `Favorites (${ids.length})`}
          >
            <HeartIcon />
            {ids.length > 0 && <span className="header-heart__count" aria-hidden="true">{ids.length}</span>}
          </Link>
          <Link className="button button--small button--light header-contact" href={pagePath(locale, "contact")}>{t.nav.contact}</Link>
          <button className="icon-button menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span className="sr-only">{open ? (es ? "Cerrar menú" : "Close menu") : (es ? "Abrir menú" : "Open menu")}</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
        <nav aria-label={es ? "Navegación móvil" : "Mobile navigation"}>
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href={pagePath(locale, "contact")}>{t.nav.contact}</Link>
          <Link href={pagePath(locale, "favorites")}>
            {es ? "Favoritos" : "Favorites"}{ids.length > 0 ? ` (${ids.length})` : ""}
          </Link>
        </nav>
        <div className="mobile-menu-meta">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
    </header>
  );
}
