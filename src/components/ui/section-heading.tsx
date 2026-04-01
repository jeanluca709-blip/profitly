export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">{eyebrow}</p> : null}
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
        {description ? <p className="max-w-2xl text-sm leading-6 text-zinc-400 md:text-base">{description}</p> : null}
      </div>
    </div>
  );
}
