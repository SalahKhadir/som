"use server";

import { validateField, type DemoFields } from "./validation";

export async function sendDemo(fields: DemoFields, requestId: string) {
  if (!fields || typeof requestId !== "string" || !/^[a-f\d-]{36}$/i.test(requestId))
    return false;

  for (const field of ["artistName", "email", "trackUrl", "style", "message"] as const) {
    if (typeof fields[field] !== "string" || validateField(field, fields[field]))
      return false;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  const artist = fields.artistName.trim();
  const email = fields.email.trim();

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `som-demo/${requestId}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Sounds of Morocco <contact@soundsofmorocco.com>",
        to: [process.env.CONTACT_EMAIL || "contact@soundsofmorocco.com"],
        reply_to: email,
        subject: `New SOM demo: ${artist}`,
        text: [
          `Artist or project: ${artist}`,
          `Contact: ${email}`,
          `Track: ${fields.trackUrl.trim()}`,
          `Style: ${fields.style}`,
          fields.message.trim(),
        ].filter(Boolean).join("\n\n"),
      }),
      signal: AbortSignal.timeout(15000),
    });
    return response.ok && Boolean((await response.json()).id);
  } catch {
    return false;
  }
}
