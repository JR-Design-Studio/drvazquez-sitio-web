/* Booking details shared by the form and the server. Free times come from Cal.com (`cal.ts`). */

/** `en` texts are shown on the English site. */
export const SERVICE = { name: "Valoración presencial", en: "In-person evaluation", price: 5000, fee: 150 };

export const ZONES = [
  { name: "Abdomen", en: "Abdomen" },
  { name: "Senos", en: "Breast" },
  { name: "Full body", en: "Full body" },
  { name: "Rostro y piel", en: "Face and skin" },
];

/** Dates and times are always the clinic's, wherever the visitor is. */
export const TIME_ZONE = "America/Mexico_City";
export const MAX_MONTHS_AHEAD = 5;

/** Time to pay. The hold lasts longer, for a payment sent at the last minute. */
export const PAY_MINUTES = 15;
export const HOLD_MINUTES = 20;

/** Free start times (ISO) by day (YYYY-MM-DD). Days without free times are left out. */
export type Slots = Record<string, string[]>;

/** Today at the clinic, as YYYY-MM-DD. */
export const clinicToday = () => new Date().toLocaleDateString("en-CA", { timeZone: TIME_ZONE });

/** "2026-12-29", 1 → "2027-01" */
export function addMonths(day: string, months: number) {
  const [year, month] = day.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1 + months, 1)).toISOString().slice(0, 7);
}

/** Every day of a month (YYYY-MM) as YYYY-MM-DD. */
export function monthDays(month: string) {
  const [year, m] = month.split("-").map(Number);
  const length = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return Array.from({ length }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
}

export type DayStatus = "disponible" | "pocos" | "lleno";

export function dayStatus(free: number): DayStatus {
  if (free === 0) return "lleno";
  return free <= 2 ? "pocos" : "disponible";
}
