import Image from "next/image";
import { international, internationalPhotos } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function International() {
  return (
    <section id="international" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div>
        <SectionHeading eyebrow="Beyond borders" title={international.title} text={international.text} />
        {internationalPhotos.length > 0 && (
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {internationalPhotos.map((p) => (
              <Reveal key={p.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        )}
        <div className="grid gap-5 md:grid-cols-3">
          {international.points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-line bg-card p-8">
                <span className="text-brand font-serif text-4xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <a
            href="#contact"
            className="bg-brand glow inline-block rounded-full px-8 py-3.5 font-semibold text-black transition hover:scale-[1.03]"
          >
            Enquire about an international event
          </a>
        </Reveal>
      </div>
    </section>
  );
}
