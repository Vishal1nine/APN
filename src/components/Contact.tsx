"use client";

import { useState } from "react";
import { Reveal, SectionHeading } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

type Status = "idle" | "sending" | "sent" | "error";

// Opens the floating Call / WhatsApp list (see FloatingContact.tsx)
const open = (kind: "call" | "whatsapp") => window.dispatchEvent(new CustomEvent("apn:open-contact", { detail: kind }));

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
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-14 pt-24 sm:px-8 sm:pb-16 sm:pt-32">
      <SectionHeading
        eyebrow="Let's talk"
        title="Plan your next event with us"
        text="Tell us a little about what you have in mind and we will get back to you quickly."
      />
      <div className="mx-auto max-w-3xl">
        <Reveal>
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
              <span className="mb-1.5 block text-sm text-white/60">Event date (optional)</span>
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
            <p role="status" aria-live="polite" className="text-center text-sm empty:hidden">
              {status === "sent" && <span className="text-teal">Thank you! We will contact you shortly.</span>}
              {status === "error" && (
                <span className="text-red-400">Sorry, your enquiry could not be sent. Please use the Call or WhatsApp buttons instead.</span>
              )}
            </p>
          </form>
        </Reveal>

        <p className="mt-8 text-center text-white/60">
          Prefer to talk?{" "}
          <button type="button" onClick={() => open("call")} className="text-teal font-medium underline-offset-4 hover:underline">
            Call us
          </button>{" "}
          or{" "}
          <button type="button" onClick={() => open("whatsapp")} className="text-teal font-medium underline-offset-4 hover:underline">
            message us on WhatsApp
          </button>
          .
        </p>

        <SocialLinks className="mt-8" />
      </div>
    </section>
  );
}
