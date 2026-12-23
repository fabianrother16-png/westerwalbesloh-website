// HTML-Seitenübersicht (SEO-Runde 23.12.2026): alle Seiten auf einer Seite. Bewusst NICHT sichtbar
// verlinkt (Wunsch von Fabian Rother), nur über sitemap.xml und llms.txt auffindbar.
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { LegalSection } from "@/components/legal/LegalSection";
import { buildMetadata } from "@/lib/metadata";
import { products } from "@/data/products";
import { services } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  title: "Seitenübersicht",
  description: "Alle Seiten der Westerwalbesloh GmbH Rollladenbau auf einen Blick: Produkte, Leistungen, Ratgeber, Über uns und Kontakt.",
  path: "/seitenuebersicht",
});

const linkClass = "font-medium text-brand-primary underline";

function Liste({ title, pages }: { title: string; pages: { href: string; label: string }[] }) {
  return (
    <LegalSection title={title}>
      <ul className="list-disc space-y-1 pl-5">
        {pages.map((p) => (
          <li key={p.href}><Link href={p.href} className={linkClass}>{p.label}</Link></li>
        ))}
      </ul>
    </LegalSection>
  );
}

export default function SeitenuebersichtPage() {
  return (
    <>
      <PageHero eyebrow="Übersicht" title="Alle Seiten" />
      <Section background="surface">
        <div className="max-w-2xl">
          <Liste
            title="Allgemein"
            pages={[
              { href: "/", label: "Startseite" },
              { href: "/ueber-uns", label: "Über uns" },
              { href: "/auf-einen-blick", label: "Auf einen Blick: Fakten zum Betrieb" },
              { href: "/ratgeber", label: "Ratgeber" },
              { href: "/kontakt", label: "Kontakt" },
            ]}
          />
          <Liste title="Produkte" pages={[{ href: "/produkte", label: "Alle Produkte" }, ...products.map((p) => ({ href: `/produkte/${p.slug}`, label: p.name }))]} />
          <Liste title="Leistungen" pages={[{ href: "/leistungen", label: "Alle Leistungen" }, ...services.map((s) => ({ href: `/leistungen/${s.slug}`, label: s.name }))]} />
          <Liste
            title="Rechtliches"
            pages={[
              { href: "/impressum", label: "Impressum" },
              { href: "/datenschutz", label: "Datenschutz" },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
