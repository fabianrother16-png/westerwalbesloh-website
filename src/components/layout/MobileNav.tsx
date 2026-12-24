"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { IconClose, IconMenu, IconPhone } from "@/components/icons/UiIcons";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";
import { mobileBusinessLinks, mobileGroups, mobileServiceLinks } from "@/lib/navigation";


export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Portale dürfen erst nach der Hydration ins DOM geschrieben werden;
    // dieses einmalige Client-Flag ist die anerkannte Ausnahme von der Regel.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const itemClass = "flex items-center justify-between py-2.5 text-[0.95rem] text-brand-ink-soft active:text-brand-accent";
  const headClass = "text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-brand-ink-soft";

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Menü öffnen"
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-white text-brand-ink"
      >
        <IconMenu className="h-5 w-5" />
      </button>

      {mounted && open && createPortal(
        <div className="menu-sheet fixed inset-0 z-50 flex flex-col bg-white">
          <div className="flex h-18 shrink-0 items-center justify-between border-b border-brand-border px-5">
            <span className={headClass}>Menü</span>
            <button
              onClick={close}
              aria-label="Menü schließen"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-5 pb-8">
            <nav className="flex flex-col" aria-label="Hauptmenü">
              <Link href="/produkte" onClick={close} className="flex items-baseline justify-between text-2xl font-bold tracking-tight text-brand-ink">
                Produkte <span className="text-sm font-medium text-brand-accent">Alle ansehen</span>
              </Link>
              <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4 border-b border-brand-border pb-6">
                {mobileGroups.map((group, index) => (
                  <div key={group.title}>
                    <Link href={group.href} onClick={close} className={headClass}>
                      <span className="mr-1.5 font-mono text-brand-accent">0{index + 1}</span>
                      {group.title}
                    </Link>
                    <ul className="mt-1">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} onClick={close} className={itemClass}>
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-x-5 border-b border-brand-border py-6">
                <div>
                  <Link href="/leistungen" onClick={close} className="text-lg font-bold text-brand-ink">Service</Link>
                  <ul className="mt-1">
                    {mobileServiceLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={close} className={itemClass}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Link href="/leistungen#gewerbe" onClick={close} className="text-lg font-bold text-brand-ink">Gewerbe</Link>
                  <ul className="mt-1">
                    {mobileBusinessLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={close} className={itemClass}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col divide-y divide-brand-border">
                {[
                  { href: "/ratgeber", label: "Ratgeber & Sonnenstand-Rechner" },
                  { href: "/ueber-uns", label: "Über uns" },
                  { href: "/kontakt", label: "Kontakt" },
                ].map((link) => (
                  <Link key={link.href} href={link.href} onClick={close} className="py-4 text-lg font-bold text-brand-ink">
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Button href="/kontakt" onClick={close} size="lg">
                Kostenlose Beratung anfragen
              </Button>
              <a
                href={company.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-brand-border py-3.5 text-base font-semibold text-brand-ink"
              >
                <IconPhone className="h-4 w-4 text-brand-accent" />
                {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
