import { revalidateTag } from "next/cache";
import type Stripe from "stripe";
import { SLOTS_TAG } from "@/lib/cal";
import { completeBooking, isComplete } from "@/lib/paid-booking";
import { stripe } from "@/lib/stripe";

/**
 * Stripe's webhook (event payment_intent.succeeded): books the appointment even
 * if the visitor closed the page right after paying. Stripe tries again for days
 * when it does not get a 200.
 */
export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) return new Response("Not configured", { status: 503 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(await request.text(), request.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return new Response("Bad signature", { status: 400 });
  }
  if (event.type !== "payment_intent.succeeded") return new Response("Ignored");

  try {
    await completeBooking(event.data.object.id);
    revalidateTag(SLOTS_TAG, { expire: 0 });
    return (await isComplete(event.data.object.id)) ? new Response("Done") : new Response("Not finished", { status: 409 });
  } catch (error) {
    console.error("Webhook: could not complete the booking", event.data.object.id, error);
    return new Response("Failed", { status: 500 });
  }
}
