/*
 * Booking rules. There is no calendar backend yet, so availability follows the
 * published opening hours (Mon–Fri, 9:00–19:00) and every request has to be
 * confirmed by the office. Replace `dayStatus` / `TIME_SLOTS` with real data
 * when the calendar system is chosen.
 */
/** `en` texts are shown on the English site. */
export const SERVICE = { name: "Valoración presencial", en: "In-person evaluation", price: 5000, fee: 150 };

export const ZONES = [
  { name: "Abdomen", en: "Abdomen" },
  { name: "Senos", en: "Breast" },
  { name: "Full body", en: "Full body" },
  { name: "Rostro y piel", en: "Face and skin" },
];

export const TIME_SLOTS = [
  "9:00 a.m.",
  "11:00 a.m.",
  "1:00 p.m.",
  "3:00 p.m.",
  "5:00 p.m.",
  "6:00 p.m.",
];

export type DayStatus = "disponible" | "pocos" | "lleno";

/** Weekends and past days (today included) can't be booked. */
export function dayStatus(date: Date, today: Date): DayStatus {
  const weekend = date.getDay() === 0 || date.getDay() === 6;
  return weekend || date <= today ? "lleno" : "disponible";
}
