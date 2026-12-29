import { CONTACT_EMAIL } from "./site";

/** Sends an email to the clinic's inbox through Resend. Returns whether it was accepted. */
export async function sendToClinic(replyTo: string, email: { subject: string; html: string; text: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Email: RESEND_API_KEY or CONTACT_FROM_EMAIL is not set");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL],
        reply_to: replyTo,
        ...email,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // Resend's error only; never log what the visitor wrote.
    if (!res.ok) console.error("Email: Resend answered", res.status, await res.text());
    return res.ok;
  } catch (error) {
    console.error("Email: could not reach Resend", error);
    return false;
  }
}
