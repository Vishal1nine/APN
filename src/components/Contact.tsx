"use client";

import { useState } from "react";
import { company } from "@/lib/data";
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
          <div className="space-y-6 rounded-2xl border border-line bg-card p-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Call</p>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="text-lg hover:text-teal">
                {company.phone}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Email</p>
              <a href={`mailto:${company.email}`} className="text-lg hover:text-teal">
                {company.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/40">Based in</p>
              <p className="text-lg">{company.address}</p>
            </div>
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hi APN Events, I would like to discuss an event.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand block rounded-full px-6 py-3 text-center font-semibold text-black transition hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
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
