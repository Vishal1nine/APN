import { company, socials } from "@/lib/data";
import { FacebookIcon, GmailIcon, InstagramIcon, LinkedInIcon, MapPinIcon } from "./icons";

const iconFor = { instagram: InstagramIcon, facebook: FacebookIcon, linkedin: LinkedInIcon, maps: MapPinIcon } as const;

// Row of round social icons (Instagram, Facebook, LinkedIn, Google Maps, Gmail). Links come from `socials` and `company.email`.
export function SocialLinks({ className = "" }: { className?: string }) {
  const base =
    "flex h-12 w-12 items-center justify-center rounded-full border border-line text-white/85 transition hover:border-teal hover:text-teal";
  return (
    <ul className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {socials.map((s) => {
        const Icon = iconFor[s.id];
        return s.href ? (
          <li key={s.id}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className={base}>
              <Icon className="h-5 w-5" />
            </a>
          </li>
        ) : null;
      })}
      {company.email && (
        <li>
          <a
            href={`mailto:${company.email}?subject=${encodeURIComponent("Event enquiry")}`}
            aria-label={`Email us at ${company.email}`}
            title="Email us"
            className={base}
          >
            <GmailIcon className="h-5 w-5" />
          </a>
        </li>
      )}
    </ul>
  );
}
