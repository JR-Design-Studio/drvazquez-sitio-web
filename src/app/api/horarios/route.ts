import type { NextRequest } from "next/server";
import { addMonths, clinicToday, MAX_MONTHS_AHEAD } from "@/lib/agenda";
import { freeSlots } from "@/lib/cal";

/** GET /api/horarios?mes=2027-01 → free times of that month. */
export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get("mes") ?? "";
  const today = clinicToday();
  if (!/^\d{4}-\d{2}$/.test(month) || month < today.slice(0, 7) || month > addMonths(today, MAX_MONTHS_AHEAD))
    return Response.json({ error: "mes" }, { status: 400 });
  try {
    return Response.json(await freeSlots(month), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Booking: could not read the free times", error);
    return Response.json({ error: "cal" }, { status: 502 });
  }
}
