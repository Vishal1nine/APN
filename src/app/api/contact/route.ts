import { NextResponse } from "next/server";
import { company } from "@/lib/data";

type Payload = {
  name?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  date?: string;
  message?: string;
  website?: string; // honeypot
};

const clean = (v: unknown, max = 1000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success and drop it.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 100),
    phone: clean(body.phone, 30),
    email: clean(body.email, 120),
    eventType: clean(body.eventType, 60),
    date: clean(body.date, 20),
    message: clean(body.message, 2000),
  };

  if (!lead.name || !lead.phone || !lead.eventType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (lead.email && !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Where enquiries are delivered. Defaults to the company email in src/lib/data.ts.
  const to = process.env.CONTACT_TO_EMAIL || company.email;
  // "onboarding@resend.dev" is Resend's test sender. Replace it with an address on your own domain once the domain is verified.
  const from = process.env.CONTACT_FROM_EMAIL || "APN Events Website <onboarding@resend.dev>";
  const key = process.env.RESEND_API_KEY;

  if (!key || !to) {
    // Never report success when nothing was delivered.
    if (process.env.NODE_ENV !== "production") {
      console.log("New enquiry (RESEND_API_KEY not set, not emailed):", lead);
      return NextResponse.json({ ok: true });
    }
    console.error("Enquiry NOT delivered: RESEND_API_KEY or recipient is missing.", lead);
    return NextResponse.json({ error: "Email is not configured" }, { status: 503 });
  }

  const lines = [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email || "-"}`,
    `Event type: ${lead.eventType}`,
    `Event date: ${lead.date || "-"}`,
    "",
    "Message:",
    lead.message || "-",
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        // Replying to the email goes straight to the customer when they gave an address.
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject: `New enquiry: ${lead.eventType} from ${lead.name}`,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text().catch(() => ""), lead);
      return NextResponse.json({ error: "Email failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Resend request failed", err, lead);
    return NextResponse.json({ error: "Email failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
