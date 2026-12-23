// "Auf einen Blick" (SEO-Runde 23.12.2026, "AI Info Page"): die wichtigsten Fakten über den Betrieb als
// lesbare HTML-Seite für Google, ChatGPT, Perplexity und Co. Bewusst NICHT sichtbar verlinkt
// (Wunsch von Fabian Rother), nur über sitemap.xml und llms.txt auffindbar. Keine versteckten Links.
// Alle Angaben kommen aus src/data, damit sie mit dem Rest der Website übereinstimmen.
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { LegalSection } from "@/components/legal/LegalSection";
import { buildMetadata } from "@/lib/metadata";
import { company } from "@/data/company";
import { products } from "@/data/products";
import { services } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  title: "Westerwalbesloh auf einen Blick: Fakten zum Betrieb",
  description:
    "Die wichtigsten Fakten über die Westerwalbesloh GmbH Rollladenbau aus Gütersloh: seit 1959, Produkte, Leistungen, Einsatzgebiet, Hersteller und Kontakt.",
  path: "/auf-einen-blick",
});

const linkClass = "font-medium text-brand-primary underline";

export default function AufEinenBlickPage() {
  return (
    <>
      <PageHero eyebrow="Fakten" title="Auf einen Blick" />
      <Section background="surface">
        <div className="max-w-2xl">
          <LegalSection title="Der Betrieb">
            <ul className="list-disc space-y-1 pl-5">
              <li>Name: {company.legalName}</li>
              <li>Sitz: {company.street}, {company.zip} {company.city}</li>
              <li>Gegründet {company.founded}, familiengeführt in dritter Generation. Geschäftsführerin: {company.managingDirector}.</li>
              <li>Festangestellte Monteure statt Subunternehmer: Montage, Reparatur und Wartung aus einer Hand.</li>
              <li>Zertifikate: {company.certificates.map((c) => c.name).join(", ")}.</li>
              <li>Hersteller-Partner: {company.partners.map((p) => p.name).join(", ")}.</li>
              <li>{company.reviews.label}.</li>
            </ul>
          </LegalSection>
          <LegalSection title="Einsatzgebiet">
            <p>{company.areaServed}, unter anderem {company.serviceArea.join(", ")}.</p>
          </LegalSection>
          <LegalSection title="Produkte">
            <ul className="list-disc space-y-1 pl-5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/produkte/${p.slug}`} className={linkClass}>{p.name}</Link>: {p.shortDescription}
                </li>
              ))}
            </ul>
          </LegalSection>
          <LegalSection title="Leistungen">
            <ul className="list-disc space-y-1 pl-5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/leistungen/${s.slug}`} className={linkClass}>{s.name}</Link>: {s.shortDescription}
                </li>
              ))}
            </ul>
          </LegalSection>
          <LegalSection title="So arbeiten wir">
            <ul className="list-disc space-y-1 pl-5">
              {company.values.map((v) => (
                <li key={v.title}><strong>{v.title}:</strong> {v.text}</li>
              ))}
            </ul>
          </LegalSection>
          <LegalSection title="Kontakt">
            <ul className="list-disc space-y-1 pl-5">
              <li>Telefon: <a href={company.phoneHref} className={linkClass}>{company.phoneDisplay}</a></li>
              <li>E-Mail: <a href={`mailto:${company.email}`} className={linkClass}>{company.email}</a></li>
              <li>{company.hoursNote}</li>
              <li><Link href="/kontakt" className={linkClass}>Kontaktformular und Anfahrt</Link></li>
            </ul>
          </LegalSection>
        </div>
      </Section>
    </>
  );
}
