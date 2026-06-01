import { experience, education, profile } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28 md:pl-64">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <SectionHeading eyebrow="Page 02" title="The Journey" />
        </Reveal>

        <div className="relative">
          {/* vertical keyblade line */}
          <span
            aria-hidden
            className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-gold-400/80 via-kh-cyan/40 to-transparent md:left-4"
          />

          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 120}>
              <div className="relative mb-10 pl-12 md:pl-16">
                {/* node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-gold-400/60 bg-night-800 text-gold-300 shadow-[0_0_18px_-4px_var(--color-gold-400)] md:left-1"
                >
                  ✦
                </span>

                <div className="kh-panel rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-bold text-gold-100">
                      {job.role}
                    </h3>
                    <span className="font-display text-xs uppercase tracking-[0.2em] text-kh-cyan">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gold-300/90">
                    {job.company} · {job.location}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-gold-100/75"
                      >
                        <span className="mt-1 text-gold-400" aria-hidden>
                          ◆
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}

          {/* education node */}
          <Reveal delay={experience.length * 120}>
            <div className="relative pl-12 md:pl-16">
              <span
                aria-hidden
                className="absolute left-0 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-kh-cyan/60 bg-night-800 text-kh-cyan shadow-[0_0_18px_-4px_var(--color-kh-cyan)] md:left-1"
              >
                ❖
              </span>
              <div className="kh-gold-border flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-gold-100">
                    {education.degree}
                  </h3>
                  <p className="text-sm text-gold-300/90">
                    {education.school} · {education.location}
                  </p>
                </div>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-gold-400/60 bg-gradient-to-b from-gold-400/20 to-night-800/40 px-5 py-2.5 font-display text-xs uppercase tracking-[0.2em] text-gold-100 transition hover:from-gold-400/40 hover:shadow-[0_0_25px_-6px_var(--color-gold-400)]"
                >
                  View Résumé ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
