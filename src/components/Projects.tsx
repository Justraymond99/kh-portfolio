import { projects, type Project } from "@/app/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const rarityStyle: Record<Project["rarity"], string> = {
  Keyblade: "from-gold-400/70 to-gold-500/30 text-night-900",
  Drive: "from-kh-violet/70 to-kh-blue/30 text-white",
  Summon: "from-kh-cyan/70 to-kh-blue/30 text-night-900",
};

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28 md:pl-64">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow="Page 02" title="Worlds Visited" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold-400/25 bg-gradient-to-b from-night-700/70 to-night-900/80 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold-400/70 hover:shadow-[0_25px_60px_-20px_rgba(245,209,105,0.35)]">
                {/* shimmer sweep on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`rounded-md bg-gradient-to-r ${rarityStyle[p.rarity]} px-2.5 py-1 font-display text-[0.65rem] uppercase tracking-[0.15em]`}
                  >
                    {p.rarity}
                  </span>
                  <span className="font-display text-xs uppercase tracking-[0.2em] text-gold-300/70">
                    {p.role}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold tracking-tight text-gold-100 transition group-hover:text-white">
                  {p.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-gold-100/70">
                  {p.blurb}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-kh-cyan/25 px-2 py-0.5 text-xs text-kh-cyan/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {p.href && (
                  <a
                    href={p.href}
                    className="mt-6 inline-flex items-center gap-2 font-display text-sm uppercase tracking-[0.2em] text-gold-300 transition group-hover:gap-3 group-hover:text-gold-100"
                  >
                    Open World <span aria-hidden>→</span>
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
