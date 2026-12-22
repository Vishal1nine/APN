import { international } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function International() {
  return (
    <section id="international" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Beyond borders" title={international.title} text={international.text} />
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
