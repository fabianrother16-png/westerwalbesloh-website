export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p
          className={`mb-3 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${align === "center" ? "justify-center" : ""} ${
            light ? "text-brand-accent-soft" : "text-brand-accent"
          }`}
        >
          <span className={`h-px w-6 ${light ? "bg-brand-accent-soft" : "bg-brand-accent"}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl font-bold tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          light ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-brand-ink-soft"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
