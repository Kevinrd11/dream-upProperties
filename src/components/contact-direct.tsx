import type { Locale } from "@/lib/content";
import { contact, whatsappUrl } from "@/lib/site";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * Teléfono, WhatsApp y correo a la vista.
 *
 * Estos datos vivían sólo en el pie y en el menú móvil: la página de Contacto
 * no mostraba ninguno en el cuerpo, únicamente un formulario. Quien prefiere
 * llamar o escribir en el momento —la mayoría desde el móvil— no encontraba
 * cómo hacerlo.
 *
 * Falta el horario de atención: es un dato que debe confirmar DreamUp y no se
 * publica inventado (ver CONTENIDO.md).
 */
export function ContactDirect({ locale }: { locale: Locale }) {
  const es = locale === "es";

  return (
    <div className="contact-direct">
      <h2>{es ? "Hablemos directamente" : "Talk to us directly"}</h2>
      <p className="contact-direct__note">
        {es
          ? "Atendemos en español e inglés. Si prefiere no escribir el formulario, cualquiera de estas vías llega al mismo equipo."
          : "We assist in Spanish and English. If you’d rather not fill in the form, any of these reaches the same team."}
      </p>
      <ul className="contact-direct__list">
        <li>
          <a href={whatsappUrl(es ? "Hola, quisiera información sobre una propiedad." : "Hello, I’d like information about a property.")} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            <span>
              <strong>WhatsApp</strong>
              {contact.phone}
            </span>
          </a>
        </li>
        <li>
          <a href={contact.phoneHref}>
            <PhoneIcon />
            <span>
              <strong>{es ? "Teléfono" : "Phone"}</strong>
              {contact.phone}
            </span>
          </a>
        </li>
        <li>
          <a href={`mailto:${contact.email}`}>
            <MailIcon />
            <span>
              <strong>{es ? "Correo" : "Email"}</strong>
              {contact.email}
            </span>
          </a>
        </li>
      </ul>
    </div>
  );
}
