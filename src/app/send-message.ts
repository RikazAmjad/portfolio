"use server";

/** Emails a contact form message to Rikaz. Anyone can call this, so everything is checked again here. */
export async function sendMessage(from: string, message: string, trap: string): Promise<"sent" | "invalid" | "failed"> {
  if (typeof from !== "string" || typeof message !== "string") return "invalid";
  const email = from.trim();
  const text = message.trim();
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) || email.length > 254 || !text || text.length > 1500) return "invalid";
  if (trap) return "sent"; // people never see this field, so only a bot fills it in

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set, so nothing was sent.");
    return "failed";
  }
  try {
    // shortcut: no per-visitor limit, add one if spam ever eats Resend's free 100 emails a day.
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      // Without a verified domain Resend only delivers from this address to the account owner's own inbox, which is all we need.
      body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: "rikazamjad@gmail.com", reply_to: email, subject: `Portfolio message from ${email}`, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return "sent";
    console.error("Contact form: Resend answered", res.status, await res.text());
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
  }
  return "failed";
}
