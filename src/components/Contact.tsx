"use client";

import { useState } from "react";
import { company, socials } from "@/lib/data";
import { FacebookIcon, GmailIcon, InstagramIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { Reveal, SectionHeading } from "./Reveal";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-black/40 px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-teal";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="Let's talk"
        title="Plan your next event with us"
        text="Tell us a little about what you have in mind and we will get back to you quickly."
      />
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <div className="space-y-7 rounded-2xl border border-line bg-card p-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Talk to our team</p>
              <ul className="mt-3 space-y-3">
                {company.people.map((ph) => (
                  <li key={ph.tel} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-black/30 p-3 pl-4">
                    <p className="font-serif text-xl leading-tight">{ph.name}</p>
                    <span className="flex gap-2">
                      <a
                        href={ph.tel}
                        aria-label={`Call ${ph.name}`}
                        title={`Call ${ph.name}`}
                        className="bg-brand flex h-11 w-11 items-center justify-center rounded-full text-black transition hover:scale-105"
                      >
                        <PhoneIcon className="h-5 w-5" />
                      </a>
                      <a
                        href={ph.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat with ${ph.name} on WhatsApp`}
                        title={`WhatsApp ${ph.name}`}
                        className="border-brand flex h-11 w-11 items-center justify-center rounded-full text-teal transition hover:scale-105"
                      >
                        <WhatsAppIcon className="h-5 w-5" />
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Based in</p>
              <p className="text-lg">{company.address}</p>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm text-teal hover:underline"
              >
                <MapPinIcon className="h-4 w-4" />
                View on Google Maps
              </a>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Connect with us</p>
              <ul className="mt-3 flex gap-3">
                {socials.map((s) => {
                  const Icon = s.id === "instagram" ? InstagramIcon : s.id === "facebook" ? FacebookIcon : MapPinIcon;
                  const base = "flex h-12 w-12 items-center justify-center rounded-full border border-line";
                  return (
                    <li key={s.id}>
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.name}
                          title={s.name}
                          className={`${base} text-white/80 transition hover:border-teal hover:text-teal`}
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      ) : (
                        <span aria-label={`${s.name} (coming soon)`} title={`${s.name} (coming soon)`} className={`${base} text-white/30`}>
                          <Icon className="h-5 w-5" />
                        </span>
                      )}
                    </li>
                  );
                })}
                <li>
                  {company.email ? (
                    <a
                      href={`mailto:${company.email}?subject=${encodeURIComponent("Event enquiry")}`}
                      aria-label={`Email us at ${company.email}`}
                      title="Email us"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-white/80 transition hover:border-teal hover:text-teal"
                    >
                      <GmailIcon className="h-5 w-5" />
                    </a>
                  ) : (
                    <span
                      aria-label="Email (coming soon)"
                      title="Email (coming soon)"
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-white/30"
                    >
                      <GmailIcon className="h-5 w-5" />
                    </span>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-card p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Name</span>
                <input name="name" required placeholder="Your name" className={field} autoComplete="name" />
              </label>
              <label className="block">
                <span className="sr-only">Phone</span>
                <input name="phone" required placeholder="Phone number" className={field} autoComplete="tel" inputMode="tel" />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Email</span>
                <input name="email" type="email" placeholder="Email (optional)" className={field} autoComplete="email" />
              </label>
              <label className="block">
                <span className="sr-only">Event type</span>
                <select name="eventType" defaultValue="" required className={field}>
                  <option value="" disabled>
                    Type of event
                  </option>
                  <option>Events</option>
                  <option>Activations &amp; Promotions</option>
                  <option>Branding</option>
                  <option>Exhibitions</option>
                  <option>International event</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Event date</span>
              <input name="date" type="date" className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea name="message" rows={4} placeholder="Tell us about your event" className={field} />
            </label>
            {/* Honeypot: real visitors never see or fill this */}
            <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <button
              type="submit"
              disabled={status === "sending"}
              className="bg-brand w-full rounded-full px-8 py-3.5 font-semibold text-black transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send enquiry"}
            </button>
            <p role="status" aria-live="polite" className="min-h-6 text-center text-sm">
              {status === "sent" && <span className="text-teal">Thank you! We will contact you shortly.</span>}
              {status === "error" && (
                <span className="text-red-400">Something went wrong. Please call or WhatsApp us instead.</span>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
