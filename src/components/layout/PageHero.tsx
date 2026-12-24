import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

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
  imageShape = "portrait",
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
  /** Landscape photos (e.g. the team) keep their width on large screens. */
  imageShape?: "portrait" | "landscape";
}) {
  return (
    <section className="relative overflow-hidden border-b border-brand-border bg-white">
      <div className="slats-dark pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-50 lg:block" aria-hidden="true" />
      <div
        className={`relative mx-auto grid max-w-(--container-content) gap-10 px-5 py-12 sm:px-8 sm:py-16 ${
          image ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14" : ""
        }`}
      >
        <Reveal>
          {eyebrow && (
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-accent">
              <span className="h-px w-6 bg-brand-accent" aria-hidden="true" />
              {eyebrowHref ? (
                <Link href={eyebrowHref} className="hover:underline">
                  {eyebrow}
                </Link>
              ) : (
                eyebrow
              )}
            </p>
          )}
          <h1 className="mt-4 max-w-3xl text-[2.25rem] leading-[1.05] font-bold tracking-[-0.03em] text-brand-ink sm:text-6xl">
            {title}
          </h1>
          {description && <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-ink-soft sm:text-xl">{description}</p>}
          {children && <div className="mt-8">{children}</div>}
          {highlights && highlights.length > 0 && (
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-brand-border pt-6 sm:grid-cols-4">
              {highlights.map((item) => (
                <div key={item.value}>
                  <dt className="text-lg leading-tight font-bold text-brand-ink">{item.value}</dt>
                  <dd className="mt-1 text-sm leading-snug text-brand-ink-soft">{item.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
        {image && (
          <Reveal delay={120}>
            <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-brand-sand shadow-2xl shadow-brand-ink/15 ${imageShape === "portrait" ? "lg:aspect-square" : "lg:aspect-[3/2]"}`}>
              <Image
                src={image}
                alt={imageAlt ?? ""}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vw, 100vw"
                unoptimized={imageUnoptimized}
                className={`hero-zoom object-cover ${imagePosition}`}
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
