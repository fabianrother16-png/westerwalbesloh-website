import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProductAreasDetail } from "@/components/home/ProductAreas";
import { productAreas } from "@/data/catalog";
import Link from "next/link";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ComparisonMatrix } from "@/components/interactive/ComparisonMatrix";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Sonnenschutz Produkte in Gütersloh | Westerwalbesloh",
  absoluteTitle: true,
  description:
    "Rollläden, Raffstores, Markisen, Insektenschutz und Sonnenschirme nach Maß – vom Familienbetrieb aus Gütersloh, mit Montage in Bielefeld und ganz OWL.",
  path: "/produkte",
  image: "/images/produkte/overview-raffstore.jpg",
});

export default function ProdukteOverviewPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Startseite", path: "/" },
          { name: "Produkte", path: "/produkte" },
        ])}
      />
      <PageHero
        eyebrow="Sonnenschutz aus einer Hand"
        title="Produkte nach Bereichen"
        description="Am Fenster, auf der Terrasse, im Raum und für die Steuerung: Qualitätsprodukte namhafter Hersteller, individuell geplant und fachgerecht montiert."
        image="/images/produkte/overview-raffstore.jpg"
        imageAlt="Raffstore vor einem großen Fenster in einer dunklen Holzfassade"
      >
        <div className="flex flex-col gap-6">
          <nav aria-label="Bereiche" className="flex flex-wrap gap-2">
            {productAreas.map((area) => (
              <Link
                key={area.id}
                href={`#${area.id}`}
                className="rounded-full border border-brand-border bg-white px-4 py-2.5 text-base font-semibold text-brand-ink transition-colors hover:border-brand-accent hover:text-brand-accent"
              >
                <span className="mr-1.5 font-mono text-brand-accent">{area.number}</span>
                {area.title}
              </Link>
            ))}
          </nav>
          <div>
            <Button href="/kontakt" size="lg">
              Kostenlose Beratung anfragen
            </Button>
          </div>
        </div>
      </PageHero>
      <ProductAreasDetail />
      <Section id="vergleich" background="surface" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Produktvergleich"
          title="Welcher Sonnenschutz kann was?"
          description="Tippen Sie an, was Ihnen wichtig ist – die Übersicht zeigt sofort, welche Produkte dafür ideal sind."
        />
        <Reveal className="mt-10">
          <ComparisonMatrix />
        </Reveal>
      </Section>
      <CtaBanner />
    </>
  );
}
