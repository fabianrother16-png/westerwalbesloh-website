"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconArrowRight } from "@/components/icons/UiIcons";

export type AreaIndexItem = {
  id: string;
  title: string;
  claim: string;
  image: { src: string; alt: string };
  products: { href: string; name: string; description: string }[];
};

function AreaPanel({ area }: { area: AreaIndexItem }) {
  return (
    <div key={area.id} className="swap-in">
      <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-brand-sand lg:aspect-[5/4]">
        <Image src={area.image.src} alt={area.image.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      </div>
      <ul className="mt-2 divide-y divide-brand-border">
        {area.products.map((product) => (
          <li key={product.href}>
            <Link href={product.href} className="group flex items-start justify-between gap-6 py-5">
              <span>
                <span className="block text-xl font-semibold text-brand-ink group-hover:text-brand-accent">{product.name}</span>
                <span className="mt-1 block text-base leading-relaxed text-brand-ink-soft">{product.description}</span>
              </span>
              <IconArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-brand-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Produkte als Inhaltsverzeichnis: links die vier Orte am Haus in großer Schrift, rechts Foto und Produkte
 * des gewählten Ortes. Auf dem Handy klappt der Inhalt direkt unter dem gewählten Ort auf.
 */
export function AreaIndex({ areas }: { areas: AreaIndexItem[] }) {
  const [activeId, setActiveId] = useState(areas[0]?.id);
  const active = areas.find((area) => area.id === activeId) ?? areas[0]!;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
      <div className="border-t border-brand-ink">
        {areas.map((area, index) => {
          const isActive = area.id === active.id;
          return (
            <div key={area.id} className="border-b border-brand-border">
              <button
                type="button"
                onClick={() => setActiveId(area.id)}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActiveId(area.id);
                }}
                aria-expanded={isActive}
                className="group flex w-full items-baseline gap-5 py-6 text-left sm:py-7"
              >
                <span className={`w-8 shrink-0 text-base tabular-nums ${isActive ? "text-brand-accent" : "text-brand-gray"}`}>
                  0{index + 1}
                </span>
                <span className="flex-1">
                  <span
                    className={`block text-3xl font-medium tracking-[-0.03em] transition-colors sm:text-5xl ${
                      isActive ? "text-brand-ink" : "text-brand-ink/35 group-hover:text-brand-ink/70"
                    }`}
                  >
                    {area.title}
                  </span>
                  <span className={`mt-2 block text-base text-brand-ink-soft sm:text-lg ${isActive ? "" : "hidden sm:block sm:opacity-0"}`}>
                    {area.claim}
                  </span>
                </span>
              </button>
              {isActive && (
                <div className="pb-8 lg:hidden">
                  <AreaPanel area={area} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-32">
          <AreaPanel key={active.id} area={active} />
        </div>
      </div>
    </div>
  );
}
