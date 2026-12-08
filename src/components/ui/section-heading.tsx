type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow ? (
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.035em]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-lg leading-relaxed text-stone">{description}</p>
      ) : null}
    </div>
  );
}
