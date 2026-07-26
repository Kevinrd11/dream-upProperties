import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · DreamUp Properties",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <main id="main" className="status-page page-shell">
          <p className="status-page__code">Error 404</p>
          <h1>Esta dirección no existe · This address doesn’t exist</h1>
          <div className="status-page__actions">
            <Link className="button" href="/es">Ir al inicio</Link>
            <Link className="button button--outline" href="/en">Go to homepage</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
