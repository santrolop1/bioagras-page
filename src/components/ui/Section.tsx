type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  labelledBy?: string;
};

export function Section({ id, className = "", children, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

type HeadingProps = {
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
};

export function SectionHeading({ id, title, intro, className = "", tone = "dark" }: HeadingProps) {
  const titleColor = tone === "dark" ? "text-ink" : "text-white";
  const introColor = tone === "dark" ? "text-slate-copy" : "text-mint";
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2
        id={id}
        className={`font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] text-balance sm:text-4xl lg:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </h2>
      {intro ? (
        <p className={`mt-4 text-lg leading-relaxed text-pretty ${introColor}`}>{intro}</p>
      ) : null}
    </div>
  );
}
