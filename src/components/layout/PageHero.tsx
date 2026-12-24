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
    <section className="bg-white">
      <div className="mx-auto max-w-(--container-content) px-5 pt-10 pb-10 sm:px-8 sm:pt-16 sm:pb-12">
        <Reveal>
          {eyebrow && (
            <p className="text-base font-medium text-brand-accent">
              {eyebrowHref ? (
                <Link href={eyebrowHref} className="hover:underline">
                  {eyebrow}
                </Link>
              ) : (
                eyebrow
              )}
            </p>
          )}
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
            <h1 className="text-[2.4rem] leading-[1.02] font-medium tracking-[-0.04em] text-brand-ink sm:text-6xl lg:text-[4.4rem]">
              {title}
            </h1>
            <div>
              {description && <p className="text-lg leading-relaxed text-brand-ink-soft sm:text-xl">{description}</p>}
              {children && <div className="mt-7">{children}</div>}
            </div>
          </div>
        </Reveal>
      </div>
      {image && (
        <div className="mx-auto max-w-[96rem] sm:px-8">
          <div
            className={`relative overflow-hidden bg-brand-sand sm:rounded-md ${
              imageShape === "portrait" ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[3/2] sm:aspect-[21/9]"
            }`}
          >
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
          </div>
        </div>
      )}
      {highlights && highlights.length > 0 && (
        <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-brand-border py-8 sm:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.value} className="border-l border-brand-border pl-4">
                <dt className="text-xl leading-tight font-semibold text-brand-ink">{item.value}</dt>
                <dd className="mt-1 text-base leading-snug text-brand-ink-soft">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {!highlights?.length && <div className="h-10 sm:h-16" />}
    </section>
  );
}
