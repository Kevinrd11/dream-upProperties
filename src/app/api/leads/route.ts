import { NextResponse } from "next/server";
import { whatsappUrl } from "@/lib/site";

const clip = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // El honeypot va relleno sólo si lo completó un bot: se acepta en silencio
  // para no darle señal, pero no se reenvía a ningún destino.
  if (clip(body.company, 1)) {
    return NextResponse.json({ ok: true, whatsappUrl: whatsappUrl(), persisted: false });
  }

  const name = clip(body.name, 80);
  const phone = clip(body.phone, 40);
  const email = clip(body.email, 120);
  const message = clip(body.message, 1000);
  const en = body.locale === "en";

  // Nombre, consentimiento y al menos un canal de respuesta.
  if (!name || !body.consent || (!phone && !email)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const propertyLabel = clip(body.propertyTitle, 120) || clip(body.propertyId, 40);
  const text = [
    en ? "Hello DreamUp," : "Hola DreamUp,",
    propertyLabel ? `${en ? "Property" : "Propiedad"}: ${propertyLabel}` : "",
    `${en ? "Name" : "Nombre"}: ${name}`,
    phone ? `${en ? "Phone" : "Teléfono"}: ${phone}` : "",
    email ? `${en ? "Email" : "Correo"}: ${email}` : "",
    message ? `${en ? "Message" : "Mensaje"}: ${message}` : "",
  ].filter(Boolean).join("\n");

  const webhook = process.env.LEADS_WEBHOOK_URL;
  let persisted = false;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name, phone, email, message,
          locale: body.locale, intent: body.intent,
          propertyId: clip(body.propertyId, 40),
          receivedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(5000),
      });
      persisted = response.ok;
    } catch {
      // Si el CRM no responde, la consulta sigue siendo válida por WhatsApp:
      // el visitante no debe quedarse sin salida por un fallo de integración.
      persisted = false;
    }
  }

  return NextResponse.json({ ok: true, whatsappUrl: whatsappUrl(text), persisted });
}
