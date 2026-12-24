import { company, stats } from "@/lib/data";
import { Reveal, SectionHeading } from "./Reveal";

export function About() {
  return (
    <section id="about" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl px-5 sm:px-8 items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="text-brand text-sm font-medium uppercase tracking-[0.3em]">About us</p>
          <h2 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
            Rooted in <span className="italic">care</span>, built for impact
          </h2>
          <p className="mt-6 leading-relaxed text-white/65">
            {company.name} is a full-service event management and promotions company based in {company.city}.
            Like the lotus in our logo, every event we build starts from a simple idea and opens up, petal by petal,
            into something beautiful.
          </p>
          <p className="mt-4 leading-relaxed text-white/65">
            From invitation-only corporate and medical events to brand activations, branch branding and exhibition stalls, our team handles concept, vendors,
            production and on-ground delivery, so you get a smooth event and a result you can be proud of.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-card p-7 text-center">
                <p className="text-brand text-5xl font-semibold tracking-tight">{s.value}</p>
                <p className="mt-2 text-sm text-white/60">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export { SectionHeading };
