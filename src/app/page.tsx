import { WinterBanner } from "@/components/winter/WinterBanner";
import { StartHero } from "@/components/start/StartHero";
import { Partners } from "@/components/home/Partners";
import {
  ContactEnd,
  FactsBand,
  FamilySection,
  GewerbeBand,
  ProductIndexSection,
  StepsSection,
  TwoPaths,
  VisitSection,
} from "@/components/start/Sections";
import { ShowroomBlock } from "@/components/start/ShowroomBlock";
import { Quotes } from "@/components/start/Quotes";
import { FinderSection } from "@/components/home/FinderSection";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schema";
import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";

/*
 * Konzept 3 (24.12.2026, "ganz neues Konzept"): Schrift und echte Projekte statt Bildhintergrund, Produkte als
 * Verzeichnis nach dem Ort am Haus, große Fotoflächen für Neu oder Reparatur, Betrieb und Team sichtbar.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />
      <WinterBanner />
      <StartHero />
      <FactsBand />
      <ProductIndexSection />
      <TwoPaths />
      <StepsSection />
      <FamilySection />
      <section className="bg-white pb-16 sm:pb-24">
        <Container>
          <div className="border-t border-brand-border pt-14 sm:pt-20">
            <Quotes
              items={testimonials}
              googleHref={company.social.googleProfile}
              rating={company.reviews.rating.toLocaleString("de-DE")}
            />
          </div>
        </Container>
      </section>
      <GewerbeBand />
      <ShowroomBlock />
      <FinderSection />
      <VisitSection />
      <Partners />
      <ContactEnd />
    </>
  );
}
