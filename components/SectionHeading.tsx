export default function SectionHeading({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-primary">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-semibold md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 max-w-xl text-base-content/70">{subtitle}</p>}
      <div className="double-rule mt-4 w-24" />
    </div>
  );
}
