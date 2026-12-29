"use server";

import { CONTACT_EMAIL } from "@/lib/site";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message: string;
  /** Returned on error so the visitor does not lose what they typed. */
  values?: { nombre: string; correo: string; mensaje: string };
};

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

/** Sends the contact form to the clinic's inbox through Resend. */
export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const text = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  const values = {
    nombre: text("nombre").replace(/\s+/g, " "),
    correo: text("correo"),
    mensaje: text("mensaje"),
  };
  const fail = (message: string): ContactState => ({ status: "error", message, values });
  const sent: ContactState = {
    status: "sent",
    message: "¡Gracias! Recibimos tu mensaje y te responderemos por correo.",
  };

  // Hidden field that only bots fill in.
  if (text("sitio_web")) return sent;

  if (!values.nombre || !values.correo || !values.mensaje)
    return fail("Completa tu nombre, correo y mensaje.");
  if (values.correo.length > 254 || !EMAIL.test(values.correo))
    return fail("Revisa tu correo: no parece válido.");
  if (values.nombre.length > 100 || values.mensaje.length > 5000)
    return fail("Tu mensaje es demasiado largo. Acórtalo e inténtalo de nuevo.");

  const unavailable = `No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos a ${CONTACT_EMAIL}.`;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not set");
    return fail(unavailable);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL],
        reply_to: values.correo,
        subject: `Contacto web: ${values.nombre}`,
        text: `Nombre: ${values.nombre}\nCorreo: ${values.correo}\n\n${values.mensaje}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Resend's error only; never log what the visitor wrote.
      console.error("Contact form: Resend answered", res.status, await res.text());
      return fail(unavailable);
    }
    return sent;
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return fail(unavailable);
  }
}
