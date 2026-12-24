"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = { src: string; alt: string; label: string; place: string };

const DURATION = 5500;

/** Real project photos, one after another. Tapping a line jumps to that photo. */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), DURATION);
    return () => window.clearTimeout(timer);
  }, [active, slides.length]);

  const current = slides[active] ?? slides[0]!;

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-brand-ink shadow-2xl shadow-brand-ink/20 sm:aspect-[4/3] lg:aspect-[5/6]">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className={`object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
              index === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-ink/80 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white sm:inset-x-6 sm:bottom-6">
          <p key={current.label} className="swap-in">
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Eigenes Projekt</span>
            <span className="mt-1 block text-lg font-bold sm:text-xl">{current.label}</span>
            <span className="block text-sm text-white/85">{current.place}</span>
          </p>
          <span className="font-mono text-sm text-white/80 tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${slides.length}, minmax(0, 1fr))` }}>
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Foto ${index + 1}: ${slide.label}`}
            aria-current={index === active}
            className="group py-2"
          >
            <span className="block h-[3px] overflow-hidden rounded-full bg-brand-border">
              <span
                key={index === active ? `on-${active}` : "off"}
                className={`block h-full rounded-full bg-brand-accent ${index === active ? "hero-progress" : index < active ? "w-full" : "w-0"}`}
                style={index === active ? { animationDuration: `${DURATION}ms` } : undefined}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
