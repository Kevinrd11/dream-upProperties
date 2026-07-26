import Link from "next/link";
import { Suspense } from "react";
import type { Locale, PageKind, Property } from "@/lib/content";
import {
  amenityLabels, copy, destinations, formatPrice, intentLabels, listingPath,
  pagePath, priceInUsd, properties, propertyPath, regionLabels, typeLabels,
} from "@/lib/content";
import { contact, whatsappUrl } from "@/lib/site";
import {
  AreaIcon, ArrowIcon, BathIcon, BedIcon, CalendarIcon, CarIcon, HomeIcon, PinIcon,
} from "./icons";
import { ContactDirect } from "./contact-direct";
import { FavoriteButton } from "./favorite-button";
import { FavoritesGrid } from "./favorites-grid";
import { LeadForm } from "./lead-form";
import { PropertyCard } from "./property-card";
import { PropertyExplorer } from "./property-explorer";
import { PropertyGallery } from "./property-gallery";
import { Reveal } from "./reveal";
import { SearchBar } from "./search-bar";
import { ShareButton } from "./share-button";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { WhatsAppFab } from "./whatsapp-fab";
import { Photo } from "./photo";
import { OrganizationSchema, PropertySchema } from "./structured-data";

function PageFrame({
  locale,
  children,
  overlay = false,
  floatingWhatsapp = true,
}: {
  locale: Locale;
  children: React.ReactNode;
  overlay?: boolean;
  /** La ficha lo desactiva: allí la barra fija inferior ya cubre esa función. */
  floatingWhatsapp?: boolean;
}) {
  return (
    <>
      <SiteHeader locale={locale} overlay={overlay} />
      {children}
      <SiteFooter locale={locale} />
      {floatingWhatsapp && <WhatsAppFab locale={locale} />}
      <Reveal />
      <OrganizationSchema />
    </>
  );
}

/* ---------------------------------- home ---------------------------------- */

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const es = locale === "es";
  const available = properties.filter((property) => property.status === "available");
  const featured = available.filter((property) => property.featured);
  const activeDestinations = destinations
    .map((destination) => ({
      ...destination,
      count: available.filter((property) => property.region === destination.id).length,
    }))
    .filter((destination) => destination.count > 0);

  return (
    <PageFrame locale={locale} overlay>
      <main id="main">
        <section className="hero">
          <div className="hero-copy">
            <div className="hero-copy__inner">
              <p className="eyebrow">Dream Up Properties · Costa Rica</p>
              <h1>{es ? "Propiedades en venta en Guanacaste y La Fortuna." : "Properties for sale in Guanacaste and La Fortuna."}</h1>
              <p className="hero-lede">
                {es
                  ? `Consulte ubicación, precio y características de ${available.length} propiedades disponibles antes de coordinar una visita.`
                  : `Review location, price and features for ${available.length} available properties before arranging a visit.`}
              </p>
              <div className="hero-actions">
                <Link className="button button--light" href={listingPath(locale)}>{t.explore}<ArrowIcon /></Link>
                <a className="button button--ghost-light" href={whatsappUrl()} target="_blank" rel="noreferrer">{t.advisor}</a>
              </div>
              <SearchBar locale={locale} />
            </div>
          </div>
          <div className="hero-media">
            <Photo
              src="/images/casa-rise-1.jpg"
              alt={es ? "Residencia contemporánea con piscina y vista al océano en Costa Rica" : "Contemporary residence with pool and ocean view in Costa Rica"}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 52vw"
            />
            <div className="hero-media__scrim" />
            <p className="hero-media__caption">
              <span>{featured[0]?.title[locale]}</span>
              <span>{featured[0]?.location[locale]}</span>
            </p>
          </div>
        </section>

        <section className="featured section-pad">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="section-kicker">{es ? "Inventario destacado" : "Featured inventory"}</p>
                <h2>{es ? "Tres propiedades para comparar con detalle." : "Three properties to compare in detail."}</h2>
              </div>
              <Link className="text-link" href={listingPath(locale)}>
                {es ? `Ver las ${available.length} disponibles` : `View all ${available.length} available`}<ArrowIcon />
              </Link>
            </div>
            <div className="featured-grid stagger" data-reveal>
              {featured.map((property, index) => (
                <PropertyCard key={property.id} property={property} locale={locale} priority={index === 0} variant={index === 0 ? "lead" : "standard"} />
              ))}
            </div>
          </div>
        </section>

        <section className="destinations-section section-pad">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="section-kicker">{es ? "Explorar por zona" : "Explore by area"}</p>
                <h2>{es ? "Empiece por el lugar, no por una lista interminable." : "Start with the place, not an endless list."}</h2>
              </div>
            </div>
            <div className="destination-grid stagger" data-reveal>
              {activeDestinations.map((destination) => (
                <Link className="destination-card" key={destination.id} href={`${listingPath(locale)}?region=${destination.id}`}>
                  <Photo src={destination.image} alt={destination.title[locale]} fill sizes="(max-width: 760px) 100vw, 33vw" />
                  <div className="destination-overlay">
                    <h3>{destination.title[locale]}</h3>
                    <p>
                      {destination.count} {destination.count === 1
                        ? (es ? "propiedad disponible" : "available property")
                        : (es ? "propiedades disponibles" : "available properties")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="guidance section-pad">
          <div className="page-shell guidance-grid" data-reveal>
            <div className="guidance-intro">
              <p className="section-kicker">{es ? "Antes de consultar" : "Before you enquire"}</p>
              <h2>{es ? "Información concreta para una decisión importante." : "Concrete information for an important decision."}</h2>
              <p>
                {es
                  ? "Dream Up presenta cada propiedad con precio, ubicación, fotografías y características confirmadas en el inventario. Las condiciones finales se verifican directamente antes de avanzar."
                  : "Dream Up presents each property with its listed price, location, photographs and confirmed inventory details. Final conditions are verified directly before moving forward."}
              </p>
              <Link className="text-link" href={pagePath(locale, "about")}>{es ? "Conocer cómo trabajamos" : "Learn how we work"}<ArrowIcon /></Link>
            </div>
            <div className="guidance-steps">
              <div>
                <h3>{es ? "Compare con claridad" : "Compare clearly"}</h3>
                <p>{es ? "Revise precio, ubicación, dormitorios, baños y fotografías sin solicitar primero los datos básicos." : "Review price, location, bedrooms, bathrooms and photographs before requesting basic details."}</p>
              </div>
              <div>
                <h3>{es ? "Consulte con referencia" : "Enquire with context"}</h3>
                <p>{es ? "Cada mensaje desde una ficha incluye la propiedad y su referencia para responder con precisión." : "Every message from a property page includes its name and reference for a precise response."}</p>
              </div>
              <div>
                <h3>{es ? "Confirme y coordine" : "Confirm and arrange"}</h3>
                <p>{es ? "Verifique disponibilidad y condiciones actuales antes de coordinar una visita presencial o remota." : "Confirm current availability and conditions before arranging an in-person or remote visit."}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="seller-callout">
          <div className="seller-callout__media">
            <Photo src="/images/sell-property.jpg" alt={es ? "Residencia presentada por Dream Up Properties" : "Residence presented by Dream Up Properties"} fill sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
          <div className="seller-callout__copy" data-reveal>
            <p className="section-kicker">{es ? "Para propietarios" : "For owners"}</p>
            <h2>{es ? "¿Está considerando vender una propiedad?" : "Considering selling a property?"}</h2>
            <p>{es ? "Conversemos sobre valoración, fotografía, presentación y el perfil de comprador adecuado para su propiedad." : "Let’s discuss valuation, photography, presentation and the right buyer profile for your property."}</p>
            <Link className="button button--light" href={pagePath(locale, "sell")}>{es ? "Consultar sobre mi propiedad" : "Discuss my property"}<ArrowIcon /></Link>
          </div>
        </section>

        <section className="contact-close page-shell section-pad" data-reveal>
          <div className="contact-close__intro">
            <p className="section-kicker">{es ? "Contacto" : "Contact"}</p>
            <h2>{es ? "Cuéntenos qué propiedad está evaluando." : "Tell us which property you are considering."}</h2>
            <p>{es ? "Puede escribir por WhatsApp, llamar o dejar una consulta breve." : "You can message us on WhatsApp, call or leave a short enquiry."}</p>
            <ContactDirect locale={locale} />
          </div>
          <LeadForm locale={locale} />
        </section>
      </main>
    </PageFrame>
  );
}

/* -------------------------------- inventario ------------------------------- */

export function ListingPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PageFrame locale={locale}>
      <main id="main">
        <section className="page-hero page-shell">
          <p className="section-kicker">{es ? "Inventario actual" : "Current inventory"}</p>
          <h1>{es ? "Propiedades disponibles en Costa Rica." : "Available properties in Costa Rica."}</h1>
          <p>{es ? "Compare ubicación, precio y características. La disponibilidad y las condiciones se confirman directamente antes de avanzar." : "Compare location, price and features. Availability and conditions are confirmed directly before moving forward."}</p>
        </section>
        <div className="page-shell listing-content">
          <Suspense fallback={<ResultsSkeleton />}>
            <PropertyExplorer locale={locale} items={properties} />
          </Suspense>
        </div>
        <section className="listing-contact">
          <div className="page-shell listing-contact__inner">
            <div>
              <p className="section-kicker">{es ? "¿No encontró la opción adecuada?" : "Didn’t find the right option?"}</p>
              <h2>{es ? "Cuéntenos ubicación, presupuesto y tipo de propiedad." : "Tell us your location, budget and property type."}</h2>
            </div>
            <a className="button button--light" href={whatsappUrl(es ? "Hola, busco una propiedad en Costa Rica." : "Hello, I’m looking for a property in Costa Rica.")} target="_blank" rel="noreferrer">
              {es ? "Consultar por WhatsApp" : "Enquire on WhatsApp"}<ArrowIcon />
            </a>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

function ResultsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="filters filters--skeleton" />
      <div className="results-head" />
      <div className="property-grid">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div className="card-skeleton" key={index}>
            <div className="card-skeleton__media" />
            <div className="card-skeleton__line card-skeleton__line--short" />
            <div className="card-skeleton__line" />
            <div className="card-skeleton__line card-skeleton__line--short" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- ficha de propiedad --------------------------- */

type Fact = { icon: React.ReactNode; label: string; value: string };

function keyFacts(property: Property, locale: Locale): Fact[] {
  const t = copy[locale];
  // Sólo se muestran los datos que existen: nada se publica sin confirmar.
  const facts: Fact[] = [
    { icon: <BedIcon />, label: t.bedrooms, value: String(property.bedrooms) },
    { icon: <BathIcon />, label: t.bathrooms, value: String(property.bathrooms) },
  ];
  if (property.area) facts.push({ icon: <AreaIcon />, label: t.area, value: `${property.area} m²` });
  if (property.lotArea) facts.push({ icon: <AreaIcon />, label: t.lotArea, value: `${property.lotArea} m²` });
  if (property.yearBuilt) facts.push({ icon: <CalendarIcon />, label: t.yearBuilt, value: String(property.yearBuilt) });
  if (property.parking) facts.push({ icon: <CarIcon />, label: t.parking, value: String(property.parking) });
  facts.push({ icon: <HomeIcon />, label: t.type, value: typeLabels[property.type][locale] });
  return facts;
}

/** Similares por región, intención y banda de precio; sin comparar texto traducido. */
function similarTo(property: Property) {
  const reference = priceInUsd(property);
  return properties
    .filter((item) => item.id !== property.id && item.status === "available")
    .map((item) => {
      let score = 0;
      if (item.region === property.region) score += 3;
      if (item.intent === property.intent) score += 2;
      const ratio = priceInUsd(item) / reference;
      if (ratio > 0.6 && ratio < 1.6) score += 2;
      if (item.type === property.type) score += 1;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ item }) => item);
}

export function PropertyPage({ locale, property }: { locale: Locale; property: Property }) {
  const t = copy[locale];
  const es = locale === "es";
  const similar = similarTo(property);
  const facts = keyFacts(property, locale);
  const enquiry = `${es ? "Hola, me interesa" : "Hello, I’m interested in"} ${property.title[locale]} (${property.id})`;
  const sold = property.status === "sold";
  const availableProperties = properties.filter((item) => item.status === "available");
  const navigationIndex = availableProperties.findIndex((item) => item.id === property.id);
  const previous = navigationIndex > 0 ? availableProperties[navigationIndex - 1] : undefined;
  const next = navigationIndex >= 0 && navigationIndex < availableProperties.length - 1
    ? availableProperties[navigationIndex + 1]
    : undefined;

  return (
    <PageFrame locale={locale} floatingWhatsapp={false}>
      <PropertySchema property={property} locale={locale} />
      <main id="main">
        <section className="property-heading page-shell">
          <nav className="breadcrumb" aria-label={es ? "Ruta de navegación" : "Breadcrumb"}>
            <Link href={listingPath(locale)}>{t.nav.properties}</Link>
            <span aria-hidden="true">/</span>
            <span>{regionLabels[property.region][locale]}</span>
          </nav>
          <div className="property-heading-grid">
            <div>
              <div className="status-line">
                <span className={sold ? "status-chip status-chip--sold" : "status-chip"}>{sold ? t.sold : t.available}</span>
                <span className="status-chip">{intentLabels[property.intent][locale]}</span>
              </div>
              <h1>{property.title[locale]}</h1>
              <p className="property-location"><PinIcon />{property.location[locale]}</p>
            </div>
            <div className="property-heading-aside">
              <p className="property-price property-price--large">{formatPrice(property)}</p>
              <div className="property-heading-actions">
                <FavoriteButton id={property.id} locale={locale} variant="inline" withLabel />
                <ShareButton locale={locale} title={property.title[locale]} />
              </div>
            </div>
          </div>
        </section>

        <PropertyGallery images={property.images} title={property.title[locale]} locale={locale} />

        <section className="property-main page-shell section-pad">
          <div className="property-story">
            <h2 className="sr-only">{t.keyFacts}</h2>
            <ul className="keyfacts">
              {facts.map((fact) => (
                <li key={fact.label}>
                  <span className="keyfacts__icon" aria-hidden="true">{fact.icon}</span>
                  <span className="keyfacts__value">{fact.value}</span>
                  <span className="keyfacts__label">{fact.label}</span>
                </li>
              ))}
            </ul>

            <div data-reveal>
              <h2>{property.short[locale]}</h2>
              <p className="property-description">{property.description[locale]}</p>
            </div>

            {property.amenities?.length ? (
              <div className="property-block" data-reveal>
                <h2>{t.amenities}</h2>
                <ul className="amenity-grid">
                  {property.amenities.map((key) => (
                    <li key={key}>{amenityLabels[key][locale]}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {property.neighborhood || property.distances?.length ? (
              <div className="property-block" data-reveal>
                <h2>{t.neighborhood}</h2>
                {property.neighborhood && <p className="property-description">{property.neighborhood[locale]}</p>}
                {property.distances?.length ? (
                  <ul className="distance-list">
                    {property.distances.map((distance) => (
                      <li key={distance.value}>
                        <span>{distance.label[locale]}</span>
                        <strong>{distance.value}</strong>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            <p className="property-disclaimer">
              {es
                ? "Precio, disponibilidad, amenidades, ubicación exacta y condiciones se confirman directamente con DreamUp. Esta presentación no sustituye una revisión legal o técnica."
                : "Price, availability, amenities, exact location and conditions are confirmed directly with DreamUp. This presentation does not replace legal or technical review."}
              {" "}
              <span className="property-disclaimer__ref">{t.reference}: {property.id}</span>
            </p>
          </div>

          <aside className="property-contact">
            <p className="property-contact__brand">Dream Up Properties</p>
            <h2>{es ? "¿Quiere conocer esta propiedad?" : "Would you like to see this property?"}</h2>
            <p>{es ? "Escríbanos para confirmar disponibilidad y coordinar una visita presencial o remota." : "Contact us to confirm availability and arrange an in-person or remote visit."}</p>
            <a className="button" href={whatsappUrl(enquiry)} target="_blank" rel="noreferrer">{t.whatsapp}<ArrowIcon /></a>
            <a className="button button--outline" href={contact.phoneHref}>{contact.phone}</a>
            <a className="text-link property-contact__link" href="#property-form">{t.visit}<ArrowIcon /></a>
          </aside>
        </section>

        <section className="property-lead section-pad" id="property-form">
          <div className="page-shell"><LeadForm locale={locale} propertyId={property.id} propertyTitle={property.title[locale]} /></div>
        </section>

        {similar.length > 0 && (
          <section className="similar page-shell section-pad">
            <div className="section-heading" data-reveal>
              <div>
                <h2>{es ? "Propiedades similares" : "Similar properties"}</h2>
              </div>
            </div>
            <div className="property-grid stagger" data-reveal>
              {similar.map((item) => <PropertyCard key={item.id} property={item} locale={locale} />)}
            </div>
          </section>
        )}

        {(previous || next) && (
          <nav className="property-pagination page-shell" aria-label={es ? "Navegar entre propiedades" : "Browse properties"}>
            {previous ? (
              <Link href={propertyPath(locale, previous.slug)} className="property-pagination__item">
                <span>← {es ? "Anterior" : "Previous"}</span>
                <strong>{previous.title[locale]}</strong>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={propertyPath(locale, next.slug)} className="property-pagination__item property-pagination__item--next">
                <span>{es ? "Siguiente" : "Next"} →</span>
                <strong>{next.title[locale]}</strong>
              </Link>
            ) : <span />}
          </nav>
        )}

        {/* Precio y contacto siempre a la vista, también en escritorio. */}
        <div className="contact-bar">
          <div className="contact-bar__price">
            <strong>{formatPrice(property)}</strong>
            <span>{property.title[locale]}</span>
          </div>
          <div className="contact-bar__actions">
            <a className="button button--small button--outline" href={whatsappUrl(enquiry)} target="_blank" rel="noreferrer">{t.whatsapp}</a>
            <a className="button button--small" href="#property-form">{es ? "Consultar" : "Enquire"}</a>
          </div>
        </div>
      </main>
    </PageFrame>
  );
}

/* ------------------------------ páginas de info ----------------------------- */

type InfoPageKind = Extract<PageKind, "destinations" | "invest" | "sell" | "about" | "contact">;

export function InfoPage({ locale, kind }: { locale: Locale; kind: InfoPageKind }) {
  const es = locale === "es";
  const data = {
    destinations: {
      title: es ? "Cada región propone una manera distinta de vivir Costa Rica." : "Every region offers a different way to experience Costa Rica.",
      body: es ? "Compare clima, conectividad, comunidad y tipo de propiedad antes de decidir." : "Compare climate, connectivity, community and property type before deciding.",
    },
    invest: {
      title: es ? "Una inversión empieza por información clara, no por promesas." : "An investment starts with clear information, not promises.",
      body: es ? "Identificamos propiedades y proyectos relevantes. Cualquier dato de rentabilidad, ocupación o proyección se comparte únicamente cuando existe una fuente verificable." : "We identify relevant properties and developments. Any yield, occupancy or forecast information is shared only when supported by a verifiable source.",
    },
    sell: {
      title: es ? "Presente su propiedad con criterio, claridad y una historia bien contada." : "Present your property with care, clarity and a story worth telling.",
      body: es ? "Conversemos sobre valoración, fotografía, posicionamiento y el perfil de comprador adecuado." : "Let’s discuss valuation, photography, positioning and the right buyer profile.",
    },
    about: {
      title: es ? "Acompañamiento inmobiliario con perspectiva local y trato humano." : "Real estate guidance shaped by local perspective and human service.",
      body: es ? "DreamUp conecta compradores, inversionistas y propietarios con oportunidades en Costa Rica. Nuestro trabajo empieza escuchando y continúa con información ordenada, comunicación directa y seguimiento." : "DreamUp connects buyers, investors and owners with opportunities in Costa Rica. Our work starts by listening and continues with organized information, direct communication and follow-through.",
    },
    contact: {
      title: es ? "Cuéntenos qué está buscando. Empecemos por una conversación." : "Tell us what you’re looking for. Let’s start with a conversation.",
      body: es ? "Atendemos consultas sobre vivienda, inversión, venta y recorridos remotos en español e inglés." : "We assist with homes, investment, sales and remote tours in Spanish and English.",
    },
  }[kind];

  return (
    <PageFrame locale={locale}>
      <main id="main">
        <section className="info-hero page-shell">
          <div className="info-hero__copy">
            <p className="section-kicker">Dream Up Properties · Costa Rica</p>
            <h1>{data.title}</h1>
            <p>{data.body}</p>
            {kind !== "contact" && <a className="text-link" href="#next">{es ? "Ver más" : "Learn more"}<ArrowIcon /></a>}
          </div>
        </section>

        {kind === "invest" && (
          <section className="page-shell section-pad editorial-columns" id="next" data-reveal>
            <div><h2>{es ? "Defina el uso" : "Define the use"}</h2><p>{es ? "Diferencie vivienda, uso personal e inversión antes de comparar propiedades." : "Separate home, personal use and investment goals before comparing properties."}</p></div>
            <div><h2>{es ? "Valide los datos" : "Validate the details"}</h2><p>{es ? "Confirme disponibilidad, condición, ubicación y documentación con las partes correspondientes." : "Confirm availability, condition, location and documentation with the appropriate parties."}</p></div>
            <div><h2>{es ? "Consulte especialistas" : "Consult specialists"}</h2><p>{es ? "Rentabilidad, aspectos legales y financiación requieren fuentes y profesionales autorizados." : "Returns, legal matters and financing require reliable sources and authorized professionals."}</p></div>
          </section>
        )}

        {kind === "about" && (
          <section className="page-shell section-pad editorial-copy" id="next" data-reveal>
            <h2>{es ? "Una consulta empieza con información ordenada." : "An enquiry starts with organized information."}</h2>
            <p>{es ? "Dream Up presenta inventario verificable, fotografías reales y vías de contacto directo. La disponibilidad, los precios y las condiciones se confirman antes de coordinar una visita o tomar una decisión." : "Dream Up presents verifiable inventory, real photographs and direct contact channels. Availability, prices and conditions are confirmed before arranging a visit or making a decision."}</p>
            <ContactDirect locale={locale} />
          </section>
        )}

        {kind === "sell" && (
          <section className="page-shell section-pad sell-process" id="next" data-reveal>
            <div><h2>{es ? "Valoración inicial" : "Initial valuation"}</h2><p>{es ? "Revisar ubicación, condición, características y contexto comercial de la propiedad." : "Review the property’s location, condition, features and commercial context."}</p></div>
            <div><h2>{es ? "Presentación" : "Presentation"}</h2><p>{es ? "Definir fotografía, información y una descripción concreta para el comprador adecuado." : "Define photography, information and a concrete description for the right buyer."}</p></div>
            <div><h2>{es ? "Consulta y seguimiento" : "Enquiry and follow-up"}</h2><p>{es ? "Atender preguntas, confirmar condiciones y coordinar los siguientes pasos." : "Answer questions, confirm conditions and coordinate next steps."}</p></div>
          </section>
        )}

        <section
          className={kind === "contact" ? "contact-close page-shell section-pad" : kind === "sell" ? "page-shell section-pad" : "contact-section page-shell section-pad"}
          id={kind === "sell" || kind === "contact" ? "next" : undefined}
          data-reveal
        >
          <LeadForm locale={locale} intent={kind === "sell" ? "seller" : kind} />
          {kind === "contact" && <ContactDirect locale={locale} />}
        </section>
      </main>
    </PageFrame>
  );
}

/* -------------------------------- favoritos -------------------------------- */

export function FavoritesPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PageFrame locale={locale}>
      <main id="main">
        <section className="page-hero page-shell">
          <h1>{es ? "Propiedades guardadas" : "Saved properties"}</h1>
          <p>{es ? "Los favoritos se guardan en este dispositivo. El acceso con cuenta se activará con el CMS." : "Favorites are saved on this device. Account sync will be enabled with the CMS."}</p>
        </section>
        <section className="page-shell section-pad">
          <FavoritesGrid locale={locale} items={properties} />
        </section>
      </main>
    </PageFrame>
  );
}

/* -------------------------------- privacidad ------------------------------- */

export function PrivacyPage({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <PageFrame locale={locale}>
      <main id="main">
        <section className="page-hero page-shell">
          <p className="eyebrow eyebrow--dark">{es ? "Legal" : "Legal"}</p>
          <h1>{es ? "Política de privacidad" : "Privacy policy"}</h1>
        </section>
        <section className="page-shell section-pad legal-copy">
          <p className="legal-note">
            {es
              ? "Borrador operativo. DreamUp debe validar este texto con asesoría legal antes de publicarlo."
              : "Working draft. DreamUp must have this text validated by legal counsel before publication."}
          </p>
          <h2>{es ? "Qué datos recogemos" : "What we collect"}</h2>
          <p>{es ? "Únicamente los datos que usted escribe en el formulario de contacto: nombre, teléfono o WhatsApp, correo electrónico opcional y el mensaje. Si la consulta parte de una propiedad, se incluye su referencia." : "Only the data you enter in the contact form: name, phone or WhatsApp, optional email and your message. If the enquiry starts from a property, its reference is included."}</p>
          <h2>{es ? "Para qué los usamos" : "How we use it"}</h2>
          <p>{es ? "Para responder su consulta y darle seguimiento comercial. No vendemos ni cedemos sus datos a terceros con fines publicitarios." : "To answer your enquiry and follow up commercially. We do not sell or transfer your data to third parties for advertising."}</p>
          <h2>{es ? "Cuánto tiempo se conservan" : "How long we keep it"}</h2>
          <p>{es ? "Mientras exista una relación comercial activa o hasta que usted solicite su eliminación." : "As long as an active commercial relationship exists, or until you request deletion."}</p>
          <h2>{es ? "Sus derechos" : "Your rights"}</h2>
          <p>
            {es ? "Puede solicitar acceso, corrección o eliminación de sus datos escribiendo a " : "You may request access, correction or deletion of your data by writing to "}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
          <h2>{es ? "Almacenamiento en su dispositivo" : "Storage on your device"}</h2>
          <p>{es ? "Las propiedades que guarda como favoritas se almacenan en su propio navegador. No se envían a ningún servidor y puede borrarlas limpiando los datos del sitio." : "Properties you save as favorites are stored in your own browser. They are not sent to any server and can be removed by clearing the site data."}</p>
        </section>
      </main>
    </PageFrame>
  );
}
