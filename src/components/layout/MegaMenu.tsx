"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { IconArrowRight, IconChevronDown } from "@/components/icons/UiIcons";

export type MenuLink = { href: string; label: string; description?: string };

export type MenuColumn = {
  number?: string;
  title: string;
  href?: string;
  links: (MenuLink & { types?: MenuLink[] })[];
};

/**
 * Header dropdown, opened on hover or keyboard focus. Links are grouped in columns (e.g. "Am Fenster"),
 * each product shows its types as small chips. The feature photo is only requested once the menu opens.
 */
export function MegaMenu({
  label,
  overviewHref,
  overviewLabel,
  columns,
  feature,
  wide = false,
}: {
  label: string;
  overviewHref: string;
  overviewLabel: string;
  columns: MenuColumn[];
  feature?: { href: string; eyebrow: string; title: string; text: string; image: string; cta: string };
  wide?: boolean;
}) {
  const [armed, setArmed] = useState(false);
  const [suppressed, setSuppressed] = useState(false);

  const close = () => {
    setSuppressed(true);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  return (
    <div
      className={`group flex h-full items-center ${wide ? "" : "relative"}`}
      onPointerEnter={() => setArmed(true)}
      onFocus={() => setArmed(true)}
    >
      <Link
        href={overviewHref}
        onClick={close}
        onPointerEnter={() => setSuppressed(false)}
        onFocus={() => setSuppressed(false)}
        className="nav-link flex items-center gap-1 py-2 text-[0.9rem] font-medium text-brand-ink transition-colors hover:text-brand-accent"
      >
        {label}
        <IconChevronDown className="h-3.5 w-3.5 text-brand-ink-soft transition-transform duration-200 group-hover:rotate-180" />
      </Link>

      <div
        className={`invisible absolute top-full z-50 translate-y-1 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${
          wide ? "inset-x-0" : "left-1/2 w-[44rem] -translate-x-1/2"
        } ${suppressed ? "!invisible !opacity-0" : ""}`}
      >
        <div className={wide ? "mx-auto max-w-(--container-content) px-5 sm:px-8" : ""}>
          <div className="mt-2 overflow-hidden rounded-[1.75rem] border border-brand-border bg-white shadow-2xl shadow-brand-ink/15">
            <div className={`grid gap-px bg-brand-border ${feature ? (wide ? "grid-cols-[repeat(4,1fr)_1.25fr]" : "grid-cols-[1fr_1fr_1.1fr]") : wide ? "grid-cols-4" : "grid-cols-2"}`}>
              {columns.map((column) => (
                <div key={column.title} className="bg-white p-5">
                  <p className="flex items-baseline gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-ink-soft">
                    {column.number && <span className="font-mono text-brand-accent">{column.number}</span>}
                    {column.title}
                  </p>
                  <ul className="mt-4 space-y-4">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={close} className="group/item block">
                          <span className="flex items-center gap-1.5 text-[0.95rem] font-semibold text-brand-ink group-hover/item:text-brand-accent">
                            {link.label}
                            <IconArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                          </span>
                          {link.description && (
                            <span className="mt-0.5 block text-xs leading-relaxed text-brand-ink-soft">{link.description}</span>
                          )}
                        </Link>
                        {link.types && link.types.length > 0 && (
                          <span className="mt-2 flex flex-wrap gap-1">
                            {link.types.map((type) => (
                              <Link
                                key={type.href + type.label}
                                href={type.href}
                                onClick={close}
                                className="rounded-full border border-brand-border px-2 py-0.5 text-[0.7rem] text-brand-ink-soft transition-colors hover:border-brand-accent hover:text-brand-accent"
                              >
                                {type.label}
                              </Link>
                            ))}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {feature && (
                <Link href={feature.href} onClick={close} className="group/feature relative flex min-h-64 flex-col justify-end overflow-hidden bg-brand-ink p-5 text-white">
                  {armed && (
                    <Image
                      src={feature.image}
                      alt=""
                      fill
                      sizes="320px"
                      className="object-cover opacity-60 transition-transform duration-700 group-hover/feature:scale-105"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/40 to-transparent" />
                  <span className="relative">
                    <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-accent-soft">{feature.eyebrow}</span>
                    <span className="mt-2 block text-lg leading-snug font-bold">{feature.title}</span>
                    <span className="mt-1.5 block text-xs leading-relaxed text-white/75">{feature.text}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                      {feature.cta} <IconArrowRight className="h-4 w-4 transition-transform group-hover/feature:translate-x-1" />
                    </span>
                  </span>
                </Link>
              )}
            </div>
            <Link
              href={overviewHref}
              onClick={close}
              className="flex items-center justify-between border-t border-brand-border px-5 py-3 text-sm font-semibold text-brand-accent hover:bg-brand-sand"
            >
              {overviewLabel}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="nav-link py-2 text-[0.9rem] font-medium text-brand-ink transition-colors hover:text-brand-accent">
      {children}
    </Link>
  );
}
