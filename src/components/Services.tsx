import { services } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHeading
        eyebrow="What we do"
        title="Everything your event needs"
        text="One team for planning, production and on-ground delivery."
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card p-8 transition duration-500 hover:-translate-y-1 hover:border-teal/50">
              <div className="bg-brand absolute inset-x-0 top-0 h-px opacity-0 transition group-hover:opacity-100" />
              <span className="bg-brand block h-0.5 w-10 rounded-full" />
              <h3 className="mt-5 font-serif text-3xl sm:text-4xl">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-white/65">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
