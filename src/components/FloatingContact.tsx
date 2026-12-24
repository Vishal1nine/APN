"use client";

import { useEffect, useRef, useState } from "react";
import { company } from "@/lib/data";
import { PhoneIcon, WhatsAppIcon } from "./icons";

type Kind = "call" | "whatsapp";

// Two floating buttons (Call and WhatsApp) fixed in the bottom-right corner of every screen.
// Tapping one opens a small list of the people in `company.people`; picking a name calls or opens WhatsApp.
// Other parts of the page can open a list with: window.dispatchEvent(new CustomEvent("apn:open-contact", { detail: "call" }))
export function FloatingContact() {
  const [open, setOpen] = useState<Kind | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => setOpen((e as CustomEvent<Kind>).detail);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("apn:open-contact", onOpen);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      window.removeEventListener("apn:open-contact", onOpen);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, []);

  const toggle = (k: Kind) => setOpen((cur) => (cur === k ? null : k));
  const fab = "flex h-14 w-14 items-center justify-center rounded-full transition hover:scale-110";

  return (
    <div ref={box} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {open && (
        <div
          role="menu"
          aria-label={open === "call" ? "Choose who to call" : "Choose who to message on WhatsApp"}
          className="w-64 rounded-2xl border border-line bg-card p-3 shadow-2xl"
        >
          <p className="px-2 pb-2 pt-1 text-xs uppercase tracking-widest text-white/40">
            {open === "call" ? "Who would you like to call?" : "Who would you like to message?"}
          </p>
          <ul className="space-y-2">
            {company.people.map((p) => (
              <li key={p.name}>
                <a
                  role="menuitem"
                  href={open === "call" ? p.tel : p.whatsapp}
                  target={open === "call" ? undefined : "_blank"}
                  rel={open === "call" ? undefined : "noopener noreferrer"}
                  onClick={() => setOpen(null)}
                  className="flex items-center justify-between rounded-xl border border-line bg-black/30 px-4 py-3 transition hover:border-teal"
                >
                  <span className="font-serif text-xl">{p.name}</span>
                  {open === "call" ? <PhoneIcon className="h-5 w-5 text-teal" /> : <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="button"
        onClick={() => toggle("call")}
        aria-label="Call us"
        aria-haspopup="menu"
        aria-expanded={open === "call"}
        title="Call us"
        className={`${fab} bg-brand glow text-black`}
      >
        <PhoneIcon className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={() => toggle("whatsapp")}
        aria-label="Chat on WhatsApp"
        aria-haspopup="menu"
        aria-expanded={open === "whatsapp"}
        title="Chat on WhatsApp"
        className={`${fab} bg-[#25D366] text-white shadow-[0_8px_30px_-6px_rgba(37,211,102,0.7)]`}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </button>
    </div>
  );
}
