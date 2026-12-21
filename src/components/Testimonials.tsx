import { testimonials } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Kind words" title="What our clients say" />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <figure className="h-full rounded-2xl border border-line bg-card p-8">
                <span className="text-brand font-serif text-6xl leading-none">&ldquo;</span>
                <blockquote className="mt-2 leading-relaxed text-white/75">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-medium">{t.name}</span>
                  <span className="text-white/50">, {t.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
