import { profile } from "@/app/data";
import Reveal from "./Reveal";

const socials = [
  { label: "Email", href: "mailto:raymondsekyere99@gmail.com" },
  { label: "GitHub", href: "https://github.com/justraymond99" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/raymond-sekyere-86b0b1240",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28 md:pl-64">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="kh-panel relative overflow-hidden rounded-3xl px-8 py-14 text-center">
            <div className="glass-ring absolute -right-20 -top-20 h-56 w-56 animate-rotate-slow rounded-full opacity-20 blur-2xl" />

            <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-kh-cyan">
              The Next Door
            </p>
            <h2 className="font-display text-4xl font-bold text-gradient-gold sm:text-5xl">
              Let&apos;s open it together
            </h2>
            <p className="mx-auto mt-5 max-w-md text-gold-100/75">
              Have a world that needs building? My keyblade&apos;s ready. Reach
              out and let&apos;s start the journey.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-xl border border-gold-400/50 bg-night-800/50 px-6 py-2.5 font-display text-sm uppercase tracking-[0.2em] text-gold-100 transition hover:border-gold-400 hover:text-white hover:shadow-[0_0_25px_-6px_var(--color-gold-400)]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-xs tracking-[0.2em] text-gold-100/40">
          © {new Date().getFullYear()} {profile.name} · May your heart be your
          guiding key.
        </p>
      </div>
    </section>
  );
}
