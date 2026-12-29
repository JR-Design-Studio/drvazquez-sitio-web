"use server";

import { updateTag } from "next/cache";
import { TIME_ZONE } from "@/lib/agenda";
import { isTestBooking } from "@/lib/booking-mode";
import { createBooking, freeSlots, SLOTS_TAG } from "@/lib/cal";
import { appointmentEmail } from "@/lib/contact-email";
import { i18n, type Lang } from "@/lib/i18n";
import { sendToClinic } from "@/lib/send-email";
import { bookingErrors, fieldText, phoneNumber, type BookingErrors } from "@/lib/validation";

/** `errors` go under their field; `message` is about the whole booking. */
export type BookingResult = { ok: boolean; message?: string; errors?: BookingErrors };

/** Test only: books the chosen time without paying. */
export async function bookWithoutPayment(language: Lang, start: string, formData: FormData): Promise<BookingResult> {
  const lang = language === "en" ? "en" : "es";
  const { t } = i18n(lang);
  const fail = (message: string): BookingResult => ({ ok: false, message });
  if (!isTestBooking()) return fail(t("Esta opción no está disponible.", "This option is not available."));

  const errors = bookingErrors(formData, start, lang);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const text = (name: string) => fieldText(formData, name);
  const nombre = `${text("nombre")} ${text("apellido")}`;
  const correo = text("correo");
  const telefono = phoneNumber(text("lada"), text("telefono"));
  const nacimiento = text("nacimiento");
  const zona = text("zona");

  let approved: boolean;
  try {
    const day = String(start).slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !(await freeSlots(day.slice(0, 7), lang))[day]?.includes(start)) {
      updateTag(SLOTS_TAG);
      return {
        ok: false,
        errors: { horario: t("Ese horario ya no está disponible. Elige otro.", "That time is no longer available. Choose another one.") },
      };
    }
    ({ approved } = await createBooking({ name: nombre, email: correo, phoneNumber: telefono, language: lang }, start));
  } catch (error) {
    console.error("Booking: could not create the appointment", error);
    updateTag(SLOTS_TAG);
    return fail(t("No pudimos crear tu cita. Elige otro horario o inténtalo de nuevo.", "We could not create your appointment. Choose another time or try again."));
  }
  updateTag(SLOTS_TAG);

  const sent = await sendToClinic(
    correo,
    appointmentEmail({
      nombre,
      correo,
      telefono,
      nacimiento: new Date(nacimiento).toLocaleDateString("es-MX", { dateStyle: "long", timeZone: "UTC" }),
      zona,
      cuando: new Date(start).toLocaleString("es-MX", {
        weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE,
      }),
      estado: `Prueba sin pago.${approved ? "" : " Falta aprobarla en Cal.com."}`,
    }),
  );
  return {
    ok: true,
    message: [
      approved
        ? t("La cita quedó confirmada en Cal.com.", "The appointment is confirmed in Cal.com.")
        : t("La cita se creó, pero falta aprobarla en Cal.com.", "The appointment was created, but it has to be approved in Cal.com."),
      sent
        ? t("El correo al consultorio se envió.", "The email to the clinic was sent.")
        : t("El correo al consultorio no se pudo enviar.", "The email to the clinic could not be sent."),
    ].join(" "),
  };
}
