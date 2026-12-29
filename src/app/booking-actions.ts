"use server";

import { updateTag } from "next/cache";
import { HOLD_MINUTES, PAY_MINUTES, SERVICE } from "@/lib/agenda";
import { CalRefusal, freeSlots, holdSlot, releaseSlot, SLOTS_TAG } from "@/lib/cal";
import { i18n, type Lang } from "@/lib/i18n";
import { completeBooking, type Outcome, type Patient } from "@/lib/paid-booking";
import { canPayOnline, seal, stripe } from "@/lib/stripe";
import { bookingErrors, fieldText, phoneNumber, type BookingErrors } from "@/lib/validation";

/** `errors` go under their field; `message` is about the whole booking. */
export type PaymentStart =
  | { ok: true; clientSecret: string; until: number }
  | { ok: false; message?: string; errors?: BookingErrors };

/** Checks the form, holds the time and prepares the charge. */
export async function startPayment(language: Lang, start: string, formData: FormData): Promise<PaymentStart> {
  const lang = language === "en" ? "en" : "es";
  const { t } = i18n(lang);
  const failed: PaymentStart = {
    ok: false,
    message: t(
      "No pudimos preparar el pago. No se hizo ningún cargo; inténtalo de nuevo.",
      "We could not prepare the payment. You were not charged; please try again.",
    ),
  };
  if (!canPayOnline()) return failed;

  const errors = bookingErrors(formData, start, lang);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const taken = (): PaymentStart => {
    updateTag(SLOTS_TAG);
    return {
      ok: false,
      errors: { horario: t("Ese horario ya no está disponible. Elige otro.", "That time is no longer available. Choose another one.") },
    };
  };
  const text = (name: string) => fieldText(formData, name);
  const patient: Patient = {
    nombre: `${text("nombre")} ${text("apellido")}`,
    correo: text("correo"),
    telefono: phoneNumber(text("lada"), text("telefono")),
    nacimiento: text("nacimiento"),
    zona: text("zona"),
  };

  let hold = "";
  try {
    const day = String(start).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !(await freeSlots(day.slice(0, 7), lang))[day]?.includes(start)) return taken();
    hold = await holdSlot(start, lang, HOLD_MINUTES);
    const payment = await stripe().paymentIntents.create({
      amount: (SERVICE.price + SERVICE.fee) * 100,
      currency: "mxn",
      // Card only (with Apple Pay and Google Pay): cash and transfers take too long to hold a time
      allowed_payment_method_types: ["card"],
      description: t(SERVICE.name, SERVICE.en),
      receipt_email: patient.correo,
      metadata: { horario: start, idioma: lang, apartado: hold, ...seal(patient) },
    });
    updateTag(SLOTS_TAG);
    return { ok: true, clientSecret: payment.client_secret!, until: Date.now() + PAY_MINUTES * 60_000 };
  } catch (error) {
    if (hold) await releaseSlot(hold);
    else if (error instanceof CalRefusal) return taken();
    console.error("Booking: could not prepare the payment", error);
    return failed;
  }
}

/** The payment that a visitor started: only they know its secret. */
async function ownPayment(clientSecret: string) {
  const id = String(clientSecret).split("_secret_")[0];
  if (!/^pi_\w+$/.test(id)) throw new Error("Not a payment");
  const payment = await stripe().paymentIntents.retrieve(id);
  if (payment.client_secret !== clientSecret) throw new Error("Not this visitor's payment");
  return payment;
}

/** After paying: creates the appointment. "working" means that it is still being confirmed. */
export async function finishBooking(clientSecret: string): Promise<Outcome> {
  try {
    const { id } = await ownPayment(clientSecret);
    const outcome = await completeBooking(id);
    updateTag(SLOTS_TAG);
    return outcome;
  } catch (error) {
    console.error("Booking: could not complete it", error);
    return "working";
  }
}

/** Frees the time when the visitor goes back. Returns false if it was already paid. */
export async function cancelPayment(clientSecret: string): Promise<boolean> {
  try {
    const payment = await ownPayment(clientSecret);
    if (["succeeded", "processing"].includes(payment.status)) return false;
    if (payment.status !== "canceled") await stripe().paymentIntents.cancel(payment.id);
    if (payment.metadata.apartado) await releaseSlot(payment.metadata.apartado);
    updateTag(SLOTS_TAG);
    return true;
  } catch (error) {
    console.error("Booking: could not cancel the payment", error);
    // It may have been paid in the meantime
    return (await ownPayment(clientSecret).catch(() => null))?.status !== "succeeded";
  }
}
