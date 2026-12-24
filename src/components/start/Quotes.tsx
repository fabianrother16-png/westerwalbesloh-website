"use client";

import { useState } from "react";
import { IconArrowRight } from "@/components/icons/UiIcons";
import type { Testimonial } from "@/types";

/** Eine Bewertung groß, mit Vor- und Zurück. Wortlaut unverändert aus Google. */
export function Quotes({ items, googleHref, rating }: { items: Testimonial[]; googleHref: string; rating: string }) {
  const [index, setIndex] = useState(0);
  const item = items[index] ?? items[0]!;
  const go = (step: number) => setIndex((current) => (current + step + items.length) % items.length);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
      <div>
        <p className="text-base font-medium text-brand-accent">Bewertungen</p>
        <p className="mt-3 text-6xl font-medium tracking-[-0.04em] text-brand-ink tabular-nums sm:text-7xl">{rating}</p>
        <p className="mt-2 text-lg text-brand-ink-soft">
          <span className="text-[#f5a623]" aria-hidden="true">★★★★★ </span>
          Durchschnitt bei Google
        </p>
        <a href={googleHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-lg font-semibold text-brand-accent hover:underline">
          Alle Bewertungen <IconArrowRight className="h-5 w-5" />
        </a>
      </div>
      <figure>
        <blockquote key={index} className="swap-in text-2xl leading-snug font-medium tracking-[-0.02em] text-brand-ink sm:text-4xl sm:leading-tight">
          „{item.text}“
        </blockquote>
        <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-brand-border pt-6">
          <span>
            <span className="block text-lg font-semibold text-brand-ink">{item.author}</span>
            <span className="block text-base text-brand-ink-soft">{item.context}</span>
          </span>
          <span className="flex items-center gap-3">
            <span className="text-base text-brand-ink-soft tabular-nums">
              {index + 1} / {items.length}
            </span>
            <button type="button" onClick={() => go(-1)} aria-label="Vorherige Bewertung" className="flex h-12 w-12 items-center justify-center rounded-md border border-brand-border text-brand-ink hover:border-brand-ink">
              <IconArrowRight className="h-5 w-5 rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Nächste Bewertung" className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-ink text-white hover:bg-brand-primary">
              <IconArrowRight className="h-5 w-5" />
            </button>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
