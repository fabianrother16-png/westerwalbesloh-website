"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ProductIcon, ServiceIcon } from "@/components/icons/ProductIcons";
import { IconArrowRight, IconChevronDown } from "@/components/icons/UiIcons";
import type { ProductIconKey, ServiceIconKey } from "@/types";

export type MegaMenuEntry = {
  href: string;
  label: string;
  description: string;
  image?: { src: string; alt: string };
  productIcon?: ProductIconKey;
  serviceIcon?: ServiceIconKey;
};

/** Sent when a menu opens, so that any other open menu closes. */
const MENU_OPENED = "megamenu:opened";
const SCROLL_KEYS = ["PageUp", "PageDown", "Home", "End"];

/**
 * Header dropdown. The mouse opens it on hover. With the keyboard it only opens through its arrow button (Enter,
 * Space or arrow down), so tabbing through the header goes past it instead of opening it. Product entries show a photo; the photos are only
 * requested once the menu is opened for the first time, so they never slow down the page itself.
 */
export function MegaMenu({
  label,
  overviewHref,
  entries,
  promo,
  wide = false,
  columns,
}: {
  label: string;
  overviewHref: string;
  entries: MegaMenuEntry[];
  promo?: { href: string; title: string; text: string };
  wide?: boolean;
  /** Narrow menu laid out as image cards in this many columns (like the wide product menu). */
  columns?: 2;
}) {
  const cards = wide || Boolean(columns);
  const [armed, setArmed] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const show = () => {
    setArmed(true);
    setOpen(true);
    window.dispatchEvent(new CustomEvent(MENU_OPENED, { detail: panelId }));
  };
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      const root = rootRef.current;
      const focusInside = root?.contains(document.activeElement) ?? false;
      if (event.key === "Escape") {
        if (panelRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
        setOpen(false);
      } else if (SCROLL_KEYS.includes(event.key)) {
        setOpen(false);
      } else if (!focusInside && !["Shift", "Control", "Alt", "Meta"].includes(event.key)) {
        // The mouse merely rests on the menu while the page is used with the keyboard.
        setOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onOtherMenu(event: Event) {
      if ((event as CustomEvent<string>).detail !== panelId) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener(MENU_OPENED, onOtherMenu);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener(MENU_OPENED, onOtherMenu);
    };
  }, [open, panelId]);

  /** Arrow down and up walk through the entries of the open menu. */
  const moveFocus = (step: 1 | -1) => {
    const links = [...(panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [])];
    const index = links.indexOf(document.activeElement as HTMLElement) + step;
    if (index < 0) buttonRef.current?.focus();
    else links[Math.min(index, links.length - 1)]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={`flex h-full items-center ${wide ? "" : "relative"}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") show();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") close();
      }}
      onBlur={(event) => {
        // Focus moved on to another part of the page. A null target means the window lost focus or the mouse was used.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <Link
        href={overviewHref}
        onClick={close}
        className="py-2 text-sm font-medium text-brand-ink-soft transition-colors hover:text-brand-primary"
      >
        {label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`Menü ${label} ${open ? "schließen" : "öffnen"}`}
        // With the mouse the menu is already open from hovering, so only keyboard and touch toggle it.
        onClick={(event) => {
          const mouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
          if (open && !mouse) close();
          else show();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown") return;
          event.preventDefault();
          if (open) moveFocus(1);
          else show();
        }}
        className="-mr-1.5 flex h-8 w-6 items-center focus-visible:-outline-offset-1 focus-visible:shadow-none! justify-center rounded text-brand-ink-soft transition-colors hover:text-brand-primary"
      >
        <IconChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          moveFocus(event.key === "ArrowDown" ? 1 : -1);
        }}
        className={`absolute top-full z-50 transition-all duration-150 ${open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"} ${
          wide ? "inset-x-0" : columns ? "left-1/2 w-[40rem] -translate-x-1/2" : "left-1/2 w-[30rem] -translate-x-1/2"
        }`}
      >
        <div className={wide ? "mx-auto max-w-(--container-content) px-5 sm:px-8" : ""}>
          <div className="rounded-3xl border border-brand-border bg-white p-3 shadow-2xl shadow-brand-ink/10">
            <div className={`grid gap-1.5 ${wide ? "grid-cols-4" : columns ? "grid-cols-2" : "grid-cols-1"}`}>
              {entries.map((entry) => (
                <Link
                  key={entry.href}
                  href={entry.href}
                  onClick={close}
                  className={`group/item flex rounded-2xl p-2.5 transition-colors hover:bg-brand-sand ${cards ? "flex-col" : "items-start gap-3.5"}`}
                >
                  {entry.image ? (
                    <span className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl bg-brand-sand">
                      {armed && (
                        <Image
                          src={entry.image.src}
                          alt=""
                          fill
                          sizes={columns ? "320px" : "260px"}
                          className="object-cover transition-transform duration-500 group-hover/item:scale-105"
                        />
                      )}
                    </span>
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent-soft/40 text-brand-primary">
                      {entry.serviceIcon && <ServiceIcon icon={entry.serviceIcon} className="h-5 w-5" />}
                      {entry.productIcon && <ProductIcon icon={entry.productIcon} className="h-5 w-5" />}
                    </span>
                  )}
                  <span className={cards ? "mt-2.5 px-1" : ""}>
                    <span className={`flex items-center gap-2 font-bold text-brand-ink group-hover/item:text-brand-primary ${columns ? "text-base" : "text-sm"}`}>
                      {cards && entry.productIcon && <ProductIcon icon={entry.productIcon} className="h-4 w-4 text-brand-accent" />}
                      {cards && entry.serviceIcon && <ServiceIcon icon={entry.serviceIcon} className="h-4 w-4 text-brand-accent" />}
                      {entry.label}
                    </span>
                    <span className={`mt-0.5 line-clamp-2 leading-relaxed text-brand-ink-soft ${columns ? "text-sm" : "text-xs"}`}>{entry.description}</span>
                  </span>
                </Link>
              ))}
              {promo && (
                <Link
                  href={promo.href}
                  onClick={close}
                  className="flex flex-col justify-between rounded-2xl bg-brand-primary-dark p-4 text-white transition-colors hover:bg-brand-primary"
                >
                  <span>
                    <span className="block text-sm font-bold">{promo.title}</span>
                    <span className="mt-1.5 block text-xs leading-relaxed text-white/75">{promo.text}</span>
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent-soft">
                    Jetzt ausprobieren <IconArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              )}
            </div>
            <Link
              href={overviewHref}
              onClick={close}
              className="mt-2 flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-brand-accent hover:bg-brand-sand"
            >
              Alle {label} im Überblick
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
