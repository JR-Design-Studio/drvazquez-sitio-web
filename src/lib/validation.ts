import { clinicToday, ZONES } from "./agenda";
import { CALLING_CODES } from "./calling-codes";
import { i18n, type Lang } from "./i18n";

export const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

// Here the first 0 is part of the number; elsewhere it is only dialed inside the country
const KEEPS_ZERO = ["IT", "SM", "VA", "CI", "GA", "CG", "BJ"];

/** International format, as Cal.com asks ("" when invalid). */
export function phoneNumber(country: string, value: string) {
  const code = CALLING_CODES.find(([id]) => id === country)?.[1];
  if (!code || /[^\d\s()+.-]/.test(value)) return "";
  let digits = value.replace(/\D/g, "");
  // Pasted or autofilled with its calling code
  if (value.trim().startsWith("+")) {
    if (!digits.startsWith(code)) return "";
    digits = digits.slice(code.length);
  }
  if (!KEEPS_ZERO.includes(country)) digits = digits.replace(/^0/, "");
  const valid = code === "52" || code === "1" ? digits.length === 10 : digits.length >= 4 && code.length + digits.length <= 15;
  return valid ? `+${code}${digits}` : "";
}

/** Fields of the booking form, in the order they appear. */
export const BOOKING_FIELDS = [
  "zona",
  "horario",
  "nombre",
  "apellido",
  "nacimiento",
  "telefono",
  "correo",
  "terminos",
] as const;
export type BookingField = (typeof BOOKING_FIELDS)[number];
export type BookingErrors = Partial<Record<BookingField, string>>;

/** Text of a form field, without extra spaces. */
export function fieldText(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

/** Latest date of birth (YYYY-MM-DD) of someone who is already 18 on that day. */
export const adultCutoff = (today: string) => `${Number(today.slice(0, 4)) - 18}${today.slice(4)}`;

/** What has to be corrected, by field. Used by the form and again by the server. */
export function bookingErrors(formData: FormData, start: string, lang: Lang): BookingErrors {
  const { t } = i18n(lang);
  const text = (name: BookingField) => fieldText(formData, name);
  const errors: BookingErrors = {};

  if (!ZONES.some((z) => z.name === text("zona")))
    errors.zona = t("Selecciona la zona a tratar.", "Select the area to treat.");
  if (!start) errors.horario = t("Elige un día y un horario.", "Choose a day and a time.");
  if (!text("nombre")) errors.nombre = t("Escribe tu nombre.", "Enter your first name.");
  else if (text("nombre").length > 75) errors.nombre = t("El nombre es demasiado largo.", "The name is too long.");
  if (!text("apellido")) errors.apellido = t("Escribe tu apellido.", "Enter your last name.");
  else if (text("apellido").length > 75) errors.apellido = t("El apellido es demasiado largo.", "The last name is too long.");

  const birth = text("nacimiento");
  if (!birth) errors.nacimiento = t("Escribe tu fecha de nacimiento completa.", "Enter your full date of birth.");
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || Number.isNaN(Date.parse(birth)) || birth < "1900" || birth >= clinicToday())
    errors.nacimiento = t("Revisa tu fecha de nacimiento.", "Check your date of birth.");
  else if (birth > adultCutoff(clinicToday()))
    errors.nacimiento = t("Debes tener 18 años cumplidos para agendar.", "You must be 18 or older to book.");

  if (!text("telefono")) errors.telefono = t("Escribe tu número de contacto.", "Enter your contact number.");
  else if (!phoneNumber(fieldText(formData, "lada"), text("telefono")))
    errors.telefono = ["MX", "US", "CA"].includes(fieldText(formData, "lada"))
      ? t("Escribe los 10 dígitos de tu número, sin la lada del país.", "Enter the 10 digits of your number, without the country code.")
      : t("Revisa tu número y la lada del país.", "Check your number and its country code.");

  if (!text("correo")) errors.correo = t("Escribe tu correo electrónico.", "Enter your email.");
  else if (text("correo").length > 254 || !EMAIL.test(text("correo")))
    errors.correo = t("Revisa tu correo: no parece válido.", "Check your email: it does not look valid.");

  if (!formData.get("terminos"))
    errors.terminos = t("Acepta los términos y condiciones para continuar.", "Accept the terms and conditions to continue.");
  return errors;
}
