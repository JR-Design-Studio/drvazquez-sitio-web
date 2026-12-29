import type Stripe from "stripe";
import { TIME_ZONE } from "./agenda";
import { CalRefusal, createBooking, releaseSlot } from "./cal";
import { appointmentEmail } from "./contact-email";
import type { Lang } from "./i18n";
import { sendToClinic } from "./send-email";
import { stripe, unseal } from "./stripe";

export type Patient = { nombre: string; correo: string; telefono: string; nacimiento: string; zona: string };

/** "unavailable": it was paid but the time is gone, so the clinic has to call. */
export type Outcome = "booked" | "unavailable" | "working";

const NO_SLOT = "sin-horario";
const LOCK_MS = 90_000;

/**
 * Turns a successful payment into an appointment. Both the visitor's page and
 * Stripe's webhook call it, maybe at once and more than once: the payment's
 * metadata records what is done, so each step happens a single time.
 * Throws when something failed that is worth trying again.
 */
export async function completeBooking(id: string): Promise<Outcome> {
  let payment = await stripe().paymentIntents.retrieve(id);
  if (payment.status !== "succeeded" || !payment.metadata.horario) return "working";

  const outcome = (): Outcome => (payment.metadata.cita === NO_SLOT ? "unavailable" : "booked");
  if (payment.metadata.cita && payment.metadata.correo) return outcome();

  if (!(await lock(payment))) return payment.metadata.cita ? outcome() : "working";
  const save = async (metadata: Record<string, string>) => {
    payment = await stripe().paymentIntents.update(id, { metadata });
  };

  const { horario, idioma, apartado } = payment.metadata;
  const patient = unseal<Patient>(payment.metadata);
  const lang: Lang = idioma === "en" ? "en" : "es";
  const paid = `Pago recibido: $${(payment.amount_received / 100).toLocaleString("en-US")} MXN.`;

  if (!payment.metadata.cita) {
    if (apartado) await releaseSlot(apartado);
    try {
      const { uid, approved } = await createBooking(
        { name: patient.nombre, email: patient.correo, phoneNumber: patient.telefono, language: lang },
        horario,
        id,
      );
      await save({ cita: uid, aprobada: approved ? "si" : "no" });
    } catch (error) {
      if (!(error instanceof CalRefusal)) throw error;
      console.error("Booking: paid but without a time", id, error);
      await save({ cita: NO_SLOT });
    }
  }

  const status =
    payment.metadata.cita === NO_SLOT
      ? "ATENCIÓN: el horario ya no estaba libre y la cita NO se creó. Contacta al paciente para darle otro horario o reembolsarle."
      : payment.metadata.aprobada === "no"
        ? "Falta aprobar la cita en Cal.com."
        : "La cita quedó confirmada.";
  const sent = await sendToClinic(
    patient.correo,
    appointmentEmail({
      ...patient,
      nacimiento: new Date(patient.nacimiento).toLocaleDateString("es-MX", { dateStyle: "long", timeZone: "UTC" }),
      cuando: new Date(horario).toLocaleString("es-MX", {
        weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE,
      }),
      titulo: payment.metadata.cita === NO_SLOT ? ["Pago", "sin cita"] : ["Nueva", "cita"],
      estado: `${paid} ${status}`,
    }),
  );
  if (sent) await save({ correo: "enviado" });
  else console.error("Booking: the clinic did not get the email of", id);
  return outcome();
}

/** Whether the clinic already knows everything about a payment. */
export async function isComplete(id: string) {
  const { metadata } = await stripe().paymentIntents.retrieve(id);
  return Boolean(!metadata.horario || (metadata.cita && metadata.correo));
}

/**
 * Lets a single caller work on a payment. Stripe refuses an idempotency key that
 * comes back with other values, so of two callers only the first one gets in.
 * The lock ends by itself, in case that caller never finished.
 */
async function lock(payment: Stripe.PaymentIntent) {
  const previous = payment.metadata.turno ?? "0";
  if (Date.now() - Number(previous.split("-")[0]) < LOCK_MS) return false;
  const turn = `${Date.now()}-${crypto.randomUUID()}`;
  try {
    const { metadata } = await stripe().paymentIntents.update(
      payment.id,
      { metadata: { turno: turn } },
      { idempotencyKey: `turno-${payment.id}-${previous}` },
    );
    return metadata.turno === turn;
  } catch (error) {
    const type = (error as { type?: string }).type;
    if (type === "StripeIdempotencyError" || (error as { statusCode?: number }).statusCode === 409) return false;
    throw error;
  }
}
