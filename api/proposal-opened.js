// Emails me when someone opens a private proposal. Runs on Vercel, which adds
// an approximate location to each request, so no IP is looked up or kept.
//
// Vercel environment variables:
//   RESEND_API_KEY  a send-only key from resend.com
//   ALERT_EMAIL     where alerts go. Resend's test sender only delivers to the
//                   address its account was created with.
import { createHash, timingSafeEqual } from "node:crypto";
import tokenHash from "./_open-token-hash.js";

// My own visits.
const IGNORED_COUNTRIES = ["JP"];

const reply = (status) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request) {
  // The token is inside the encrypted proposal, so only someone who has opened
  // it can trigger an email.
  const token = (await request.text()).slice(0, 200);
  const hash = createHash("sha256").update(token).digest();
  if (!timingSafeEqual(hash, Buffer.from(tokenHash, "hex"))) return reply(403);

  const header = (name) => request.headers.get(name) ?? "";
  const country = header("x-vercel-ip-country");
  if (IGNORED_COUNTRIES.includes(country)) return reply(204);

  const { RESEND_API_KEY, ALERT_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ALERT_EMAIL) {
    console.error("Proposal alert not sent: RESEND_API_KEY or ALERT_EMAIL is missing");
    return reply(503);
  }

  const countryName = country ? new Intl.DisplayNames(["en"], { type: "region" }).of(country) : "Unknown country";
  const place = [decode(header("x-vercel-ip-city")), countryName].filter(Boolean).join(", ");
  const device = /Mobi|Android|iPhone|iPad/i.test(header("user-agent")) ? "Phone or tablet" : "Computer";
  const at = (timeZone) =>
    new Date().toLocaleString("en-GB", { timeZone, dateStyle: "medium", timeStyle: "short" });

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Proposal alerts <onboarding@resend.dev>",
      to: [ALERT_EMAIL],
      subject: `Your proposal was opened: ${place}`,
      text: [
        "Someone entered the password and opened your proposal.",
        "",
        `Where: ${place} (estimated from their connection)`,
        `When: ${at("Asia/Manila")} in Manila, ${at("Asia/Tokyo")} in Tokyo`,
        `Device: ${device}`,
      ].join("\n"),
    }),
  });
  if (!sent.ok) {
    console.error(`Proposal alert not sent: Resend returned ${sent.status}`);
    return reply(502);
  }
  return reply(204);
}

// Vercel URL-encodes city names.
function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
