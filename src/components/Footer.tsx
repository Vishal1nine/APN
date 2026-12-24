import { company, socials } from "@/lib/data";
import { FacebookIcon, GmailIcon, InstagramIcon, LinkedInIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./icons";

const quickLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#international", label: "International Events" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Clients" },
  { href: "#contact", label: "Contact" },
];

const iconFor = { instagram: InstagramIcon, facebook: FacebookIcon, linkedin: LinkedInIcon, maps: MapPinIcon } as const;

export function Footer() {
  const icon = "flex h-10 w-10 items-center justify-center rounded-full border border-line text-white/70 transition hover:border-teal hover:text-teal";
  return (
    <footer className="border-t border-line pb-40 pt-14 sm:pb-8">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">{company.name}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/40">{company.tagline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{company.address}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/60 transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Talk to our team</p>
          <ul className="mt-4 space-y-3">
            {company.people.map((p) => (
              <li key={p.name} className="flex items-center justify-between gap-4 text-sm text-white/70">
                <span>{p.name}</span>
                <span className="flex gap-2">
                  <a href={p.tel} aria-label={`Call ${p.name}`} className={icon}>
                    <PhoneIcon className="h-4 w-4" />
                  </a>
                  <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.name}`} className={icon}>
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex gap-2">
            {socials.map((s) => {
              const Icon = iconFor[s.id];
              return s.href ? (
                <li key={s.id}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className={icon}>
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ) : null;
            })}
            {company.email && (
              <li>
                <a href={`mailto:${company.email}`} aria-label="Email us" title="Email us" className={icon}>
                  <GmailIcon className="h-4 w-4" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-center text-xs text-white/40 sm:px-8">
        &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
      </p>
    </footer>
  );
}
