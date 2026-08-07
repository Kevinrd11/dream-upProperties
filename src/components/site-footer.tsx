import Link from "next/link";
import type { Locale } from "@/lib/content";
import { copy, listingPath, pagePath } from "@/lib/content";
import { contact, whatsappUrl } from "@/lib/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const es = locale === "es";
  return (
    <footer className="site-footer">
      <div className="footer-top page-shell" data-reveal="calm">
        <div className="footer-brand">
          <span className="brand-word">DREAM<span>UP</span></span><small>properties</small>
          <p>{es ? "Propiedades, inversión y acompañamiento local en Costa Rica." : "Properties, investment and local guidance in Costa Rica."}</p>
        </div>
        <div>
          <h2>{es ? "Explorar" : "Explore"}</h2>
          <Link href={listingPath(locale)}>{t.nav.properties}</Link>
          <Link href={pagePath(locale, "invest")}>{t.nav.invest}</Link>
          <Link href={pagePath(locale, "sell")}>{t.nav.sell}</Link>
        </div>
        <div>
          <h2>DreamUp</h2>
          <Link href={pagePath(locale, "about")}>{t.nav.about}</Link>
          <Link href={pagePath(locale, "contact")}>{t.nav.contact}</Link>
          <Link href={pagePath(locale, "favorites")}>{es ? "Favoritos" : "Favorites"}</Link>
          <Link href={pagePath(locale, "privacy")}>{es ? "Privacidad" : "Privacy"}</Link>
        </div>
        <div>
          <h2>{es ? "Contacto" : "Contact"}</h2>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
          <p>Costa Rica</p>
        </div>
      </div>
      <div className="footer-bottom page-shell">
        <p>© {new Date().getFullYear()} DreamUp Properties</p>
        <p>{es ? "La información está sujeta a verificación y disponibilidad." : "Information is subject to verification and availability."}</p>
      </div>
    </footer>
  );
}
