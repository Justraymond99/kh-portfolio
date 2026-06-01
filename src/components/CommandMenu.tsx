"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "hero", label: "Awaken", glyph: "✦" },
  { id: "about", label: "Story", glyph: "❖" },
  { id: "experience", label: "Journey", glyph: "✧" },
  { id: "projects", label: "Worlds", glyph: "✦" },
  { id: "contact", label: "Connect", glyph: "♦" },
];

export default function CommandMenu() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle menu"
        className="kh-gold-border fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl text-gold-300 md:hidden"
      >
        <span className="text-lg">{open ? "✕" : "☰"}</span>
      </button>

      {/* Command menu — styled like KH battle command box */}
      <nav
        className={`fixed left-4 top-1/2 z-40 -translate-y-1/2 transition-all duration-300 md:left-6 ${
          open
            ? "translate-x-0 opacity-100"
            : "max-md:-translate-x-[140%] max-md:opacity-0"
        }`}
      >
        <div className="relative w-52 overflow-hidden rounded-2xl border border-gold-400/40 bg-gradient-to-b from-night-700/90 to-night-900/95 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur">
          {/* top header bar */}
          <div className="flex items-center gap-2 border-b border-gold-400/30 bg-gradient-to-r from-kh-blue/30 to-transparent px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-gold-400 shadow-[0_0_8px_var(--color-gold-400)]" />
            <span className="font-display text-xs uppercase tracking-[0.25em] text-gold-300">
              Command
            </span>
          </div>

          <ul className="py-2">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => go(l.id)}
                  data-active={active === l.id}
                  className="command-item flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gold-100/80"
                >
                  <span className="text-gold-400">{l.glyph}</span>
                  <span className="font-display tracking-wide">{l.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
