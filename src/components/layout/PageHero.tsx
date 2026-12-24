import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

// Pages without a photo of their own (legal pages, 404) get a subdued company photo instead of a flat colour.
const fallbackImage = "/images/projekte/firmenwagen-objekt.jpg";

export function PageHero({
  eyebrow,
  eyebrowHref,
  title,
  description,
  children,
  image,
  imageAlt,
  imagePosition = "object-center",
  imageUnoptimized = false,
  highlights,
}: {
  eyebrow?: string;
  /** Makes the eyebrow a link back to the overview it belongs to. */
  eyebrowHref?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  image?: string | null;
  imageAlt?: string;
  imagePosition?: string;
  /** Originaldatei ohne Neukomprimierung ausliefern. */
  imageUnoptimized?: boolean;
  /** Key facts shown as glass tiles below the text. */
  highlights?: { value: string; label: string }[];
}) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-brand-ink text-white ${
        image ? "min-h-[30rem] sm:min-h-[38rem]" : ""
      }`}
    >
      {image ? (
        <>
          <Image
            src={image}
            alt={imageAlt ?? ""}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            unoptimized={imageUnoptimized}
            className={`hero-zoom object-cover ${imagePosition}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/90 via-brand-ink/55 to-brand-ink/0" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/10 to-transparent" />
          <div className="slats absolute inset-0 opacity-50" />
        </>
      ) : (
        <>
          <Image src={fallbackImage} alt="" fill sizes="100vw" className="object-cover object-[center_35%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/95 via-brand-ink/85 to-brand-ink/55" />
        </>
      )}
      <div className="relative mx-auto w-full max-w-(--container-content) px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          {eyebrow && (
            <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-accent-soft">
              <span className="h-px w-6 bg-brand-accent-soft" aria-hidden="true" />
              {eyebrowHref ? (
                <Link href={eyebrowHref} className="hover:text-white">
                  {eyebrow}
                </Link>
              ) : (
                eyebrow
              )}
            </p>
          )}
          <h1 className="mt-4 max-w-3xl text-[2.05rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl">{title}</h1>
          {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
        {highlights && highlights.length > 0 && (
          <Reveal delay={150}>
            <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
              {highlights.map((item) => (
                <div key={item.value} className="border-l border-white/25 py-1 pl-4">
                  <dt className="text-lg font-bold leading-tight text-white sm:text-xl">{item.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">{item.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
