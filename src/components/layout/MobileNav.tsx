"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { IconClose, IconMenu, IconPhone } from "@/components/icons/UiIcons";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";
import { productPanelItems } from "@/lib/navigation";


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
  const headClass = "text-sm font-semibold uppercase tracking-[0.1em] text-brand-ink-soft";

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Menü öffnen"
        aria-expanded={open}
        className="flex h-11 w-11 items-center justify-center rounded-md border border-brand-border bg-white text-brand-ink"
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
              className="flex h-11 w-11 items-center justify-center rounded-md border border-brand-border"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-1 flex-col overflow-y-auto px-5 pt-5 pb-8">
            <nav className="flex flex-col" aria-label="Hauptmenü">
              <Link href="/produkte" onClick={close} className="flex items-baseline justify-between text-2xl font-semibold tracking-tight text-brand-ink">
                Produkte <span className="text-base font-medium text-brand-accent">Alle ansehen</span>
              </Link>
              <ul className="mt-3 grid gap-1 border-b border-brand-border pb-5">
                {productPanelItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={close} className="flex items-center gap-4 rounded-md py-2 active:bg-brand-sand">
                      <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded bg-brand-sand">
                        <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <span>
                        <span className="block text-lg font-semibold text-brand-ink">{item.name}</span>
                        <span className="block text-sm text-brand-ink-soft">{item.area}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col divide-y divide-brand-border">
                {[
                  { href: "/leistungen/reparatur-modernisierung", label: "Reparatur" },
                  { href: "/leistungen/objektbau-projekte", label: "Gewerbe & Objektbau" },
                  { href: "/leistungen", label: "Alle Leistungen" },
                  { href: "/ratgeber", label: "Ratgeber" },
                  { href: "/ueber-uns", label: "Über uns" },
                  { href: "/kontakt", label: "Kontakt" },
                ].map((link) => (
                  <Link key={link.href} href={link.href} onClick={close} className="py-4 text-xl font-semibold text-brand-ink">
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
                className="flex items-center justify-center gap-2 rounded-md border border-brand-border py-3.5 text-base font-semibold text-brand-ink"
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
