import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="status-page page-shell">
      <p className="status-page__code">Error 404</p>
      <h1>No encontramos esta página · We couldn’t find this page</h1>
      <p>
        Es posible que la propiedad ya no esté disponible o que el enlace haya cambiado.
        <br />
        The property may no longer be available, or the link may have changed.
      </p>
      <div className="status-page__actions">
        <Link className="button" href="/es/propiedades">Ver propiedades</Link>
        <Link className="button button--outline" href="/en/properties">View properties</Link>
      </div>
    </main>
  );
}
