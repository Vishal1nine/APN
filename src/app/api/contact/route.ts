import { NextResponse } from "next/server";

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
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Email the enquiry through Resend when configured (set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL).
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (key && to && from) {
    const text = Object.entries(lead)
      .map(([k, v]) => `${k}: ${v || "-"}`)
      .join("\n");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: `New enquiry from ${lead.name} (${lead.eventType})`, text }),
    });
    if (!res.ok) return NextResponse.json({ error: "Email failed" }, { status: 502 });
  } else {
    console.log("New enquiry (email not configured):", lead);
  }

  return NextResponse.json({ ok: true });
}
