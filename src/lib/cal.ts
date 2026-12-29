import { cacheLife, cacheTag } from "next/cache";
import { monthDays, TIME_ZONE, type Slots } from "./agenda";
import type { Lang } from "./i18n";

/*
 * Cal.com account and its event types. There is one per language, because each
 * has a single title and reminder text; both share the clinic's calendar, so a
 * time booked in one is taken in the other. Keep their length and notice equal.
 */
const USERNAME = process.env.CAL_USERNAME || "dr-victor-vazquez-wvv61i";
const EVENT_SLUG: Record<Lang, string> = {
  es: process.env.CAL_EVENT_SLUG || "valoracion-presencial",
  en: process.env.CAL_EVENT_SLUG_EN || "in-person-evaluation",
};

export const SLOTS_TAG = "horarios";

/** Free times of a month (YYYY-MM). Throws when Cal.com can't answer. */
export async function freeSlots(month: string, lang: Lang): Promise<Slots> {
  "use cache";
  // Short, so a time that was just taken disappears soon
  cacheLife({ stale: 0, revalidate: 30, expire: 120 });
  cacheTag(SLOTS_TAG);

  const days = monthDays(month);
  const query = new URLSearchParams({
    username: USERNAME,
    eventTypeSlug: EVENT_SLUG[lang],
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

async function post(path: string, body?: object) {
  const res = await fetch(`https://api.cal.com/v2/${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.CAL_API_KEY}`,
      "cal-api-version": "2026-02-25",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body ?? {}),
    signal: AbortSignal.timeout(20_000),
  });
  // Only the status and Cal.com's message: its answer may repeat the visitor's data
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: undefined }));
    throw new Error(`Cal.com answered ${res.status}: ${error?.message ?? "no message"}`);
  }
  return (await res.json()).data as { uid: string; status: string };
}

/**
 * Books a time and approves it, since the event type asks for approval.
 * Cal.com only receives what the appointment needs: no date of birth or area.
 */
export async function createBooking(attendee: {
  name: string;
  email: string;
  phoneNumber: string;
  language: Lang;
}, start: string) {
  const booking = await post("bookings", {
    username: USERNAME,
    eventTypeSlug: EVENT_SLUG[attendee.language],
    start: new Date(start).toISOString(),
    attendee: { ...attendee, timeZone: TIME_ZONE },
  });
  if (booking.status === "accepted") return { approved: true };
  try {
    await post(`bookings/${encodeURIComponent(booking.uid)}/confirm`);
    return { approved: true };
  } catch (error) {
    console.error("Booking: created but not approved", booking.uid, error);
    return { approved: false };
  }
}
