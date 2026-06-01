import { about } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:pl-64">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading eyebrow="Page 01" title={about.heading} />
        </Reveal>

        <div className="grid items-start gap-10 md:grid-cols-5">
          {/* story */}
          <Reveal className="md:col-span-3" delay={100}>
            <div className="kh-panel rounded-2xl p-7">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mb-4 text-base leading-relaxed text-gold-100/80 last:mb-0"
                >
                  {p}
                </p>
              ))}

              <div className="mt-7 border-t border-gold-400/20 pt-6">
                <p className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-kh-cyan">
                  Abilities Equipped
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {about.abilities.map((a) => (
                    <span
                      key={a}
                      className="rounded-lg border border-gold-400/30 bg-night-700/50 px-3 py-1.5 text-sm text-gold-100/90 transition hover:border-kh-cyan/60 hover:text-white"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* stats */}
          <Reveal className="md:col-span-2" delay={200}>
            <div className="flex flex-col gap-4">
              {about.stats.map((s) => (
                <div
                  key={s.label}
                  className="kh-gold-border flex items-center justify-between rounded-xl px-5 py-4"
                >
                  <div>
                    <p className="font-display text-xs uppercase tracking-[0.2em] text-gold-300">
                      {s.label}
                    </p>
                    <p className="text-xs text-gold-100/50">{s.note}</p>
                  </div>
                  <p className="font-display text-3xl font-bold text-gradient-gold">
                    {s.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
