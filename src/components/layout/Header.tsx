import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons/UiIcons";
import { company } from "@/data/company";
import { productPanelItems } from "@/lib/navigation";
import { ProductPanel } from "./ProductPanel";
import { NavLink } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

/**
 * Kopfleiste (Konzept 3): fünf klare Wege, nur "Produkte" klappt auf. Reparatur und Gewerbe sind direkte
 * Ziele, weil Besucher dort mit einem festen Anliegen hinwollen.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-border bg-white">
      <div className="mx-auto flex h-18 max-w-(--container-content) items-center justify-between gap-6 px-5 sm:h-22 sm:px-8">
        <Link href="/" className="shrink-0" aria-label="Westerwalbesloh – zur Startseite">
          <Logo className="h-13 w-auto sm:h-15" priority />
        </Link>

        <nav className="hidden h-full items-center gap-8 lg:flex" aria-label="Hauptmenü">
          <ProductPanel items={productPanelItems} />
          <NavLink href="/leistungen/reparatur-modernisierung">Reparatur</NavLink>
          <NavLink href="/leistungen/objektbau-projekte">Gewerbe</NavLink>
          <NavLink href="/ratgeber">Ratgeber</NavLink>
          <NavLink href="/ueber-uns">Über uns</NavLink>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-base font-semibold text-brand-ink tabular-nums transition-colors hover:text-brand-accent"
          >
            <IconPhone className="h-4.5 w-4.5 text-brand-accent" />
            {company.phoneDisplay}
          </a>
          <Button href="/kontakt">Beratung anfragen</Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
