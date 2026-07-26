"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="status-page page-shell">
      <p className="status-page__code">Error</p>
      <h1>Algo salió mal · Something went wrong</h1>
      <p>
        Vuelva a intentarlo o escríbanos por WhatsApp.
        <br />
        Please try again, or reach us on WhatsApp.
      </p>
      <div className="status-page__actions">
        <button className="button" onClick={reset}>Reintentar · Retry</button>
        <a className="button button--outline" href="https://wa.me/50685035445" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </main>
  );
}
