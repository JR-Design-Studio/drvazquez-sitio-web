import { cacheLife, cacheTag } from "next/cache";
import { monthDays, TIME_ZONE, type Slots } from "./agenda";
import type { Lang } from "./i18n";

/*
 * Event types of the clinic's Cal.com account. There is one per language, because each
 * has a single title and reminder text; both share the clinic's calendar, so a
 * time booked in one is taken in the other. Keep their length and notice equal.
 */
const EVENT_ID: Record<Lang, number> = {
  es: Number(process.env.CAL_EVENT_ID || 8454763), // valoracion-presencial
  en: Number(process.env.CAL_EVENT_ID_EN || 8455137), // in-person-evaluation
};

export const SLOTS_TAG = "horarios";

/** Free times of a month (YYYY-MM). Throws when Cal.com can't answer. */
export async function freeSlots(month: string, lang: Lang): Promise<Slots> {
  "use cache";
  // Short, so a time that was just taken disappears soon
  cacheLife({ stale: 0, revalidate: 15, expire: 60 });
  cacheTag(SLOTS_TAG);

  const days = monthDays(month);
  const query = new URLSearchParams({
    eventTypeId: String(EVENT_ID[lang]),
    start: days[0],
    // One extra day: Cal.com reads these dates as UTC, behind which the clinic runs
    end: new Date(Date.parse(days[days.length - 1]) + 86_400_000).toISOString().slice(0, 10),
    timeZone: TIME_ZONE,
  });
  const res = await fetch(`https://api.cal.com/v2/slots?${query}`, {
    headers: { "cal-api-version": "2024-09-04" },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Cal.com answered ${res.status}: ${await res.text()}`);
  const { data } = (await res.json()) as { data: Record<string, { start: string }[]> };
  return Object.fromEntries(
    Object.entries(data)
      .filter(([day, slots]) => day.startsWith(month) && slots.length > 0)
      .map(([day, slots]) => [day, slots.map((s) => s.start)]),
  );
}

/** Cal.com refused the request (its answer won't change by asking again). */
export class CalRefusal extends Error {}

async function call(method: "GET" | "POST" | "DELETE", path: string, version: string, body?: object) {
  const res = await fetch(`https://api.cal.com/v2/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.CAL_API_KEY}`,
      "cal-api-version": version,
      "Content-Type": "application/json",
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  // Only the status and Cal.com's message: its answer may repeat the visitor's data
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: undefined }));
    const message = `Cal.com answered ${res.status}: ${error?.message ?? "no message"}`;
    // A wrong key (401, 403) or too many requests (429) are not about this booking
    throw [400, 404, 409, 422].includes(res.status) ? new CalRefusal(message) : new Error(message);
  }
  return (await res.json()).data;
}

/** Holds a time while the visitor pays. Throws CalRefusal when somebody else has it. */
export async function holdSlot(start: string, lang: Lang, minutes: number): Promise<string> {
  const data = await call("POST", "slots/reservations", "2024-09-04", {
    eventTypeId: EVENT_ID[lang],
    slotStart: new Date(start).toISOString(),
    reservationDuration: minutes,
  });
  return data.reservationUid;
}

export async function releaseSlot(reservation: string) {
  try {
    await call("DELETE", `slots/reservations/${encodeURIComponent(reservation)}`, "2024-09-04");
  } catch (error) {
    // It also ends by itself
    if (!(error instanceof CalRefusal)) console.error("Booking: could not release the time", error);
  }
}

type CalBooking = { uid: string; status: string; start: string; metadata?: Record<string, string> };

/**
 * Books a paid time and approves it, since the event types ask for approval.
 * Cal.com only receives what the appointment needs: no date of birth or area.
 * `payment` ties it to its charge, so asking twice never books twice.
 */
export async function createBooking(
  attendee: { name: string; email: string; phoneNumber: string; language: Lang },
  start: string,
  payment: string,
) {
  const version = "2026-02-25";
  let booking: CalBooking;
  try {
    booking = await call("POST", "bookings", version, {
      eventTypeId: EVENT_ID[attendee.language],
      start: new Date(start).toISOString(),
      attendee: { ...attendee, timeZone: TIME_ZONE },
      metadata: { pago: payment },
    });
  } catch (error) {
    // An earlier attempt may have booked it without getting the answer
    const same = ((await call(
      "GET",
      `bookings?${new URLSearchParams({ attendeeEmail: attendee.email, take: "100" })}`,
      version,
    )) as CalBooking[]).find((b) => b.metadata?.pago === payment && b.status !== "cancelled");
    if (!same) throw error;
    booking = same;
  }
  if (booking.status === "accepted") return { uid: booking.uid, approved: true };
  try {
    await call("POST", `bookings/${encodeURIComponent(booking.uid)}/confirm`, version, {});
    return { uid: booking.uid, approved: true };
  } catch (error) {
    console.error("Booking: created but not approved", booking.uid, error);
    return { uid: booking.uid, approved: false };
  }
}
