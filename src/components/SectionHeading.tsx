export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-3 font-display text-xs uppercase tracking-[0.35em] text-kh-cyan">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-gradient-gold sm:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3">
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400/70" />
        <span className="text-gold-400">✦</span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400/70" />
      </div>
    </div>
  );
}
