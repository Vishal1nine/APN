import { company } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 text-center sm:px-8">
      <p className="font-serif text-2xl">{company.name}</p>
      <p className="mt-2 text-xs uppercase tracking-[0.35em] text-white/40">{company.tagline}</p>
      <p className="mt-6 text-xs text-white/40">&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
    </footer>
  );
}
