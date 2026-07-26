"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Locale } from "@/lib/content";
import { pagePath } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";
import { ArrowIcon } from "./icons";

type Status = "idle" | "sending" | "success" | "error";

export function LeadForm({
  locale,
  propertyId,
  propertyTitle,
  intent = "buyer",
}: {
  locale: Locale;
  propertyId?: string;
  propertyTitle?: string;
  intent?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [whatsapp, setWhatsapp] = useState(whatsappUrl());
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formId = useId();
  const es = locale === "es";

  const t = es ? {
    title: propertyTitle ? "Consultar por esta propiedad" : "Conversemos sobre lo que busca",
    about: "Consulta sobre",
    name: "Nombre", email: "Correo electrónico", phone: "Teléfono / WhatsApp",
    message: "¿Qué tipo de propiedad le interesa?",
    consentBefore: "Acepto que DreamUp me contacte sobre esta consulta y he leído la ",
    consentLink: "política de privacidad",
    submit: "Enviar consulta", sending: "Enviando…",
    success: "Recibimos su información. Puede continuar la conversación por WhatsApp.",
    whatsappOnly: "Su consulta está preparada. Para enviarla al equipo, continúe por WhatsApp.",
    error: "No pudimos procesar la consulta. Inténtelo por WhatsApp.",
    continue: "Continuar por WhatsApp",
    required: "Este campo es obligatorio.",
    contactRequired: "Indique un teléfono o un correo para poder responderle.",
    invalidEmail: "Revise el formato del correo.",
    optional: "opcional",
  } : {
    title: propertyTitle ? "Enquire about this property" : "Let’s talk about what you’re looking for",
    about: "Enquiry about",
    name: "Name", email: "Email", phone: "Phone / WhatsApp",
    message: "What kind of property are you interested in?",
    consentBefore: "I agree to be contacted by DreamUp about this enquiry and I have read the ",
    consentLink: "privacy policy",
    submit: "Send enquiry", sending: "Sending…",
    success: "We received your information. You can continue the conversation on WhatsApp.",
    whatsappOnly: "Your enquiry is ready. Continue on WhatsApp to send it to the team.",
    error: "We couldn’t process your enquiry. Please try WhatsApp.",
    continue: "Continue on WhatsApp",
    required: "This field is required.",
    contactRequired: "Add a phone or an email so we can reply.",
    invalidEmail: "Please check the email format.",
    optional: "optional",
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Al menos un canal de respuesta: exigir sólo el teléfono deja fuera a
    // buena parte de los compradores internacionales.
    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = t.required;
    if (!data.phone?.trim() && !data.email?.trim()) next.phone = t.contactRequired;
    if (data.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = t.invalidEmail;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale, propertyId, propertyTitle, intent }),
      });
      if (!response.ok) throw new Error();
      const result = await response.json();
      setWhatsapp(result.whatsappUrl);
      setPersisted(Boolean(result.persisted));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      <h2>{t.title}</h2>
      {propertyTitle && <p className="lead-form__context">{t.about}: <strong>{propertyTitle}</strong></p>}

      <div className="form-grid">
        <label>
          <span>{t.name}</span>
          <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${formId}-name` : undefined} />
          {errors.name && <em className="field-error" id={`${formId}-name`}>{errors.name}</em>}
        </label>
        <label>
          <span>{t.email}</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${formId}-email` : undefined} />
          {errors.email && <em className="field-error" id={`${formId}-email`}>{errors.email}</em>}
        </label>
        <label>
          <span>{t.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${formId}-phone` : undefined} />
          {errors.phone && <em className="field-error" id={`${formId}-phone`}>{errors.phone}</em>}
        </label>
        <label className="form-wide">
          <span>{t.message} <i>({t.optional})</i></span>
          <textarea name="message" rows={4} />
        </label>
      </div>

      {/* Trampa para bots: invisible y fuera del orden de tabulación. */}
      <div className="honeypot" aria-hidden="true">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>
          {t.consentBefore}
          <Link href={pagePath(locale, "privacy")}>{t.consentLink}</Link>.
        </span>
      </label>

      <button className="button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.submit}<ArrowIcon />
      </button>

      <div className="form-status" aria-live="polite">
        {status === "success" && (
          <p className="form-status--ok">
            {persisted ? t.success : t.whatsappOnly}{" "}
            <a href={whatsapp} target="_blank" rel="noreferrer">{t.continue}</a>
          </p>
        )}
        {status === "error" && <p className="form-status--error">{t.error}</p>}
      </div>
    </form>
  );
}
