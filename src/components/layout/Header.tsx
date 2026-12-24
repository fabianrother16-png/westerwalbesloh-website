import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons/UiIcons";
import { company } from "@/data/company";
import { businessColumns, productColumns, serviceColumns } from "@/lib/navigation";
import { MegaMenu, NavLink } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-border/80 bg-white/85 backdrop-blur-xl supports-backdrop-filter:bg-white/75">
      <div className="mx-auto flex h-18 max-w-(--container-content) items-center justify-between gap-6 px-5 sm:h-20 sm:px-8">
        <Link href="/" className="shrink-0" aria-label="Westerwalbesloh – zur Startseite">
          <Logo className="h-13 w-auto sm:h-15" priority />
        </Link>

        <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Hauptmenü">
          <MegaMenu
            label="Produkte"
            overviewHref="/produkte"
            overviewLabel="Alle Produkte nach Bereichen"
            columns={productColumns}
            wide
            feature={{
              href: "/#finder",
              eyebrow: "In einer Minute",
              title: "Welcher Sonnenschutz passt zu Ihnen?",
              text: "Fünf kurze Fragen, eine klare Empfehlung. Danach beraten wir Sie gern vor Ort.",
              image: "/images/home/montage-garten.jpg",
              cta: "Finder starten",
            }}
          />
          <MegaMenu
            label="Service"
            overviewHref="/leistungen"
            overviewLabel="Alle Leistungen im Überblick"
            columns={serviceColumns}
            feature={{
              href: "/leistungen/reparatur-modernisierung#reparatur-check",
              eyebrow: "Rollladen klemmt?",
              title: "Reparatur-Check in 30 Sekunden",
              text: "Sagen Sie uns, was nicht geht. Wir sagen, ob sich die Reparatur lohnt.",
              image: "/images/leistungen/reparatur-modernisierung/rollladen-halb.jpg",
              cta: "Check starten",
            }}
          />
          <MegaMenu
            label="Gewerbe"
            overviewHref="/leistungen#gewerbe"
            overviewLabel="Leistungen für Gewerbe & öffentliche Träger"
            columns={businessColumns}
            feature={{
              href: "/leistungen/objektbau-projekte",
              eyebrow: "Referenz",
              title: "Schulen, Sporthallen, Verwaltung",
              text: "Großanlagen planen, montieren und warten, mit festen Ansprechpartnern.",
              image: "/images/projekte/montage-hochhaus.jpg",
              cta: "Projekte ansehen",
            }}
          />
          <NavLink href="/ratgeber">Ratgeber</NavLink>
          <NavLink href="/ueber-uns">Über uns</NavLink>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-brand-ink tabular-nums transition-colors hover:text-brand-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent-soft/50 text-brand-primary">
              <IconPhone className="h-4 w-4" />
            </span>
            {company.phoneDisplay}
          </a>
          <Button href="/kontakt">Beratung anfragen</Button>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
