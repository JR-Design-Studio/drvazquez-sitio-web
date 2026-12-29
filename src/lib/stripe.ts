import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import Stripe from "stripe";

/** Online payment needs both services; without them the form sends the request by WhatsApp. */
export const canPayOnline = () =>
  Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY && process.env.CAL_API_KEY);

let client: Stripe | undefined;
export const stripe = () => (client ??= new Stripe(process.env.STRIPE_SECRET_KEY!, { maxNetworkRetries: 2, timeout: 20_000 }));

/*
 * The visitor's data travels with the payment until it is confirmed, because the
 * site has no database. It is encrypted: Stripe only stores unreadable text.
 */
const key = () => createHash("sha256").update(`agenda:${process.env.STRIPE_SECRET_KEY}`).digest();
const PIECE = 500; // Stripe's limit for each value

export function seal(data: object): Record<string, string> {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify(data), "utf8"), cipher.final()]);
  const text = Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64");
  return Object.fromEntries(
    Array.from({ length: Math.ceil(text.length / PIECE) }, (_, i) => [`datos_${i}`, text.slice(i * PIECE, (i + 1) * PIECE)]),
  );
}

export function unseal<T>(metadata: Record<string, string>): T {
  let text = "";
  for (let i = 0; metadata[`datos_${i}`]; i++) text += metadata[`datos_${i}`];
  const raw = Buffer.from(text, "base64");
  const decipher = createDecipheriv("aes-256-gcm", key(), raw.subarray(0, 12));
  decipher.setAuthTag(raw.subarray(12, 28));
  return JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8"));
}
