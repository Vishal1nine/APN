import { company } from "@/lib/data";
import { WhatsAppIcon } from "./icons";

// Floating WhatsApp button on every screen. It opens a chat with the first contact in `company.people`.
export function WhatsAppButton() {
  const person = company.people[0];
  if (!person) return null;
  return (
    <a
      href={person.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${person.name} on WhatsApp`}
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_-6px_rgba(37,211,102,0.7)] transition hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
