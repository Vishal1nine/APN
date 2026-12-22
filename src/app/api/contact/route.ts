import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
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

  // Enquiries are sent through the company Gmail account (SMTP) and delivered to the same inbox.
  // GMAIL_APP_PASSWORD is a Google "App password", not the normal Gmail password.
  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const user = process.env.GMAIL_USER || company.email;
  const pass = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s/g, "");

  if (!pass || !to) {
    // Never report success when nothing was delivered.
    if (process.env.NODE_ENV !== "production") {
      console.log("New enquiry (GMAIL_APP_PASSWORD not set, not emailed):", lead);
      return NextResponse.json({ ok: true });
    }
    console.error("Enquiry NOT delivered: GMAIL_APP_PASSWORD or recipient is missing.", lead);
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
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from: `"APN Events Website" <${user}>`,
      to,
      // Replying to the email goes straight to the customer when they gave an address.
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: `New enquiry: ${lead.eventType} from ${lead.name}`,
      text: lines.join("\n"),
    });
  } catch (err) {
    console.error("Enquiry email failed", err, lead);
    return NextResponse.json({ error: "Email failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
