"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconArrowRight, IconChevronDown } from "@/components/icons/UiIcons";

export type ProductMenuArea = {
  id: string;
  number: string;
  title: string;
  claim: string;
  products: {
    href: string;
    name: string;
    description: string;
    image: string;
    types: { href: string; label: string }[];
  }[];
};

/**
 * Product dropdown in two steps: on the left the four areas, on the right the products of the chosen area,
 * each with a photo, one sentence and its types. Large type, no chips, so it stays easy to read.
 */
export function ProductMenu({ areas }: { areas: ProductMenuArea[] }) {
  const [armed, setArmed] = useState(false);
  const [suppressed, setSuppressed] = useState(false);
  const [activeId, setActiveId] = useState(areas[0]?.id);
  const active = areas.find((area) => area.id === activeId) ?? areas[0]!;

  const close = () => {
    setSuppressed(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  return (
    <div className="group flex h-full items-center" onPointerEnter={() => setArmed(true)} onFocus={() => setArmed(true)}>
      <Link
        href="/produkte"
        onClick={close}
        onPointerEnter={() => setSuppressed(false)}
        onFocus={() => setSuppressed(false)}
        className="nav-link flex items-center gap-1 py-2 text-[0.95rem] font-medium text-brand-ink transition-colors hover:text-brand-accent"
      >
        Produkte
        <IconChevronDown className="h-3.5 w-3.5 text-brand-ink-soft transition-transform duration-200 group-hover:rotate-180" />
      </Link>

      <div
        className={`invisible absolute inset-x-0 top-full z-50 translate-y-1 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
          suppressed ? "!invisible !opacity-0" : ""
        }`}
      >
        <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
          <div className="mt-2 grid grid-cols-[17rem_1fr] overflow-hidden rounded-[1.75rem] border border-brand-border bg-white shadow-2xl shadow-brand-ink/15">
            <div className="flex flex-col border-r border-brand-border bg-brand-sand p-3">
              <p className="px-3 pt-2 pb-3 text-sm font-semibold text-brand-ink-soft">Bereiche</p>
              {areas.map((area) => {
                const isActive = area.id === active.id;
                return (
                  <Link
                    key={area.id}
                    href={`/produkte#${area.id}`}
                    onClick={close}
                    onPointerEnter={() => setActiveId(area.id)}
                    onFocus={() => setActiveId(area.id)}
                    className={`flex items-center justify-between gap-3 rounded-2xl px-3 py-3 transition-colors ${
                      isActive ? "bg-white text-brand-ink shadow-sm" : "text-brand-ink-soft hover:text-brand-ink"
                    }`}
                  >
                    <span>
                      <span className="flex items-baseline gap-2 text-base font-bold">
                        <span className={`font-mono text-sm ${isActive ? "text-brand-accent" : ""}`}>{area.number}</span>
                        {area.title}
                      </span>
                    </span>
                    <IconArrowRight className={`h-4 w-4 transition-opacity ${isActive ? "text-brand-accent opacity-100" : "opacity-0"}`} />
                  </Link>
                );
              })}
              <Link
                href="/#finder"
                onClick={close}
                className="mt-auto rounded-2xl border border-brand-border bg-white px-4 py-3.5 text-sm text-brand-ink-soft transition-colors hover:border-brand-accent"
              >
                <span className="block font-bold text-brand-ink">Unsicher, was passt?</span>
                <span className="mt-0.5 flex items-center gap-1 text-brand-accent">
                  Zum Sonnenschutz-Finder <IconArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="p-6">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-lg font-bold text-brand-ink">{active.claim}</p>
                <Link href={`/produkte#${active.id}`} onClick={close} className="shrink-0 text-sm font-semibold text-brand-accent hover:underline">
                  Bereich ansehen
                </Link>
              </div>
              <div key={active.id} className="swap-in mt-5 grid grid-cols-3 gap-5">
                {active.products.map((product) => (
                  <div key={product.href} className={active.products.length === 1 ? "col-span-2" : ""}>
                    <Link href={product.href} onClick={close} className="group/item block">
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-brand-sand">
                        {armed && (
                          <Image
                            src={product.image}
                            alt=""
                            fill
                            sizes="300px"
                            className="object-cover transition-transform duration-500 group-hover/item:scale-105"
                          />
                        )}
                      </span>
                      <span className="mt-3 flex items-center gap-1.5 text-lg font-bold text-brand-ink group-hover/item:text-brand-accent">
                        {product.name}
                        <IconArrowRight className="h-4 w-4 transition-transform group-hover/item:translate-x-0.5" />
                      </span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-brand-ink-soft">{product.description}</span>
                    </Link>
                    {product.types.length > 0 && (
                      <ul className={`mt-3 gap-x-6 gap-y-1.5 border-t border-brand-border pt-3 ${active.products.length === 1 ? "grid grid-cols-2" : "grid"}`}>
                        {product.types.map((type) => (
                          <li key={type.label}>
                            <Link href={type.href} onClick={close} className="text-[0.95rem] text-brand-ink hover:text-brand-accent">
                              {type.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
