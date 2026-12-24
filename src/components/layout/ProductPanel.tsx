"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IconArrowRight, IconChevronDown } from "@/components/icons/UiIcons";

export type ProductPanelItem = {
  href: string;
  name: string;
  area: string;
  description: string;
  image: string;
};

/**
 * Produktmenü (Konzept 3): eine breite Fläche mit allen sieben Produkten als große Fotokacheln.
 * Keine zweite Ebene, keine Unterlisten – Name und ein Satz in gut lesbarer Größe.
 */
export function ProductPanel({ items }: { items: ProductPanelItem[] }) {
  const [armed, setArmed] = useState(false);
  const [suppressed, setSuppressed] = useState(false);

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
        className="nav-link flex items-center gap-1.5 py-2 text-base font-medium text-brand-ink transition-colors hover:text-brand-accent"
      >
        Produkte
        <IconChevronDown className="h-4 w-4 text-brand-ink-soft transition-transform duration-200 group-hover:rotate-180" />
      </Link>

      <div
        className={`invisible absolute inset-x-0 top-full z-50 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
          suppressed ? "!invisible !opacity-0" : ""
        }`}
      >
        <div className="border-y border-brand-border bg-white shadow-2xl shadow-brand-ink/10">
          <div className="mx-auto max-w-(--container-content) px-5 py-8 sm:px-8">
            <div className="grid grid-cols-4 gap-x-6 gap-y-8">
              {items.map((item) => (
                <Link key={item.href} href={item.href} onClick={close} className="group/item block">
                  <span className="relative block aspect-[16/9] overflow-hidden rounded-md bg-brand-sand">
                    {armed && (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-500 group-hover/item:scale-[1.04]"
                      />
                    )}
                  </span>
                  <span className="mt-3 block text-sm text-brand-ink-soft">{item.area}</span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xl font-semibold text-brand-ink group-hover/item:text-brand-accent">
                    {item.name}
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover/item:translate-x-0.5" />
                  </span>
                  <span className="mt-1 block text-base leading-relaxed text-brand-ink-soft">{item.description}</span>
                </Link>
              ))}
              <div className="flex flex-col justify-between rounded-md bg-brand-primary p-6 text-white">
                <div>
                  <p className="text-xl font-semibold">Unsicher, was passt?</p>
                  <p className="mt-2 text-base leading-relaxed text-white/80">
                    Fünf kurze Fragen, dann sehen Sie, welcher Sonnenschutz zu Ihrem Fenster passt.
                  </p>
                </div>
                <div className="mt-6 grid gap-3">
                  <Link href="/#finder" onClick={close} className="flex items-center gap-1.5 font-semibold hover:underline">
                    Zum Sonnenschutz-Finder <IconArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/produkte" onClick={close} className="flex items-center gap-1.5 text-white/80 hover:text-white">
                    Alle Produkte im Vergleich <IconArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
