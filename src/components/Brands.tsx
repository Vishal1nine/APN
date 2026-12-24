import Image from "next/image";
import { brands } from "@/lib/data";

// Slow scrolling ribbon of client brands. The list is repeated once so the loop is seamless.
export function Brands() {
  const loop = [...brands, ...brands];
  return (
    <section aria-label="Brands we have worked with" className="border-y border-line bg-surface py-14">
      <p className="text-brand mb-8 text-center text-sm font-medium uppercase tracking-[0.3em]">Brands we have worked with</p>
      <div
        className="marquee overflow-hidden"
        style={{ maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
      >
        <ul className="marquee-track flex w-max items-center gap-14 pr-14">
          {loop.map((b, i) => (
            <li key={i} aria-hidden={i >= brands.length} className="shrink-0">
              {b.logo ? (
                <Image src={b.logo} alt={b.name} width={140} height={48} className="h-10 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
              ) : (
                <span className="whitespace-nowrap font-serif text-2xl text-white/55 transition hover:text-white sm:text-3xl">{b.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
