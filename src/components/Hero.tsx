"use client";

import { profile } from "@/app/data";
import StainedGlass from "./StainedGlass";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24"
    >
      {/* Stained glass station of awakening */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[min(120vw,820px)] w-[min(120vw,820px)] -translate-x-1/2 -translate-y-1/2">
        {/* rotating conic aura */}
        <div className="glass-ring absolute inset-0 animate-rotate-slow rounded-full opacity-30 blur-2xl" />
        <div className="absolute inset-[8%] animate-float-slow">
          <StainedGlass />
        </div>
      </div>

      {/* soft vignette so text reads */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_30%,_rgba(2,3,10,0.75)_75%)]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-night-800/60 px-4 py-1.5 font-display text-xs uppercase tracking-[0.35em] text-gold-300 backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-kh-cyan" />
          Dive to the Heart
        </p>

        <h1 className="font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl">
          <span className="text-gradient-gold">{profile.name}</span>
        </h1>

        <p className="mt-4 font-display text-lg tracking-[0.15em] text-kh-cyan sm:text-xl">
          {profile.title}
        </p>

        <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-gold-100/75 sm:text-lg">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="group relative overflow-hidden rounded-xl border border-gold-400/60 bg-gradient-to-b from-gold-400/25 to-night-800/40 px-7 py-3 font-display text-sm uppercase tracking-[0.2em] text-gold-100 transition hover:from-gold-400/40 hover:shadow-[0_0_30px_-5px_var(--color-gold-400)]"
          >
            <span className="relative z-10">Enter the Worlds</span>
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-kh-cyan/40 bg-night-800/40 px-7 py-3 font-display text-sm uppercase tracking-[0.2em] text-kh-cyan transition hover:border-kh-cyan/80 hover:shadow-[0_0_30px_-8px_var(--color-kh-cyan)]"
          >
            Résumé
          </a>
        </div>
      </div>

      {/* scroll hint */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-300/70 transition hover:text-gold-300"
      >
        <span className="font-display text-[0.65rem] uppercase tracking-[0.3em]">
          Descend
        </span>
        <span className="animate-float-slow text-xl">⌄</span>
      </a>
    </section>
  );
}
