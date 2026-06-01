"use client";

import { useMemo } from "react";

type Star = {
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
};

function seeded(n: number) {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

export default function Starfield({ count = 90 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: count }, (_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 100);
      const r3 = seeded(i + 200);
      const r4 = seeded(i + 300);
      return {
        left: `${(r1 * 100).toFixed(2)}%`,
        top: `${(r2 * 100).toFixed(2)}%`,
        size: 1 + Math.round(r3 * 2),
        delay: `${(r4 * 5).toFixed(2)}s`,
        duration: `${(3 + r3 * 4).toFixed(2)}s`,
        opacity: Number((0.3 + r4 * 0.7).toFixed(3)),
      };
    });
  }, [count]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* deep space gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#122150_0%,_#050a1c_45%,_#02030a_100%)]" />
      {/* drifting nebula blobs */}
      <div className="absolute -left-40 top-10 h-[36rem] w-[36rem] rounded-full bg-kh-blue/15 blur-[120px] animate-float-slow" />
      <div className="absolute right-[-10rem] top-1/3 h-[30rem] w-[30rem] rounded-full bg-kh-violet/15 blur-[120px] animate-float-slow [animation-delay:2s]" />
      <div className="absolute bottom-[-8rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-[120px] animate-float-slow [animation-delay:4s]" />
      {/* stars */}
      <div className="absolute inset-0 animate-drift">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              animationDelay: s.delay,
              animationDuration: s.duration,
              boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
