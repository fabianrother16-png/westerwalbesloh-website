import { WinterBanner } from "@/components/winter/WinterBanner";
import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { ProductAreasBento } from "@/components/home/ProductAreas";
import { ShowroomSection } from "@/components/home/ShowroomSection";
import { ServicePaths } from "@/components/home/ServicePaths";
import { FinderSection } from "@/components/home/FinderSection";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { AboutIntro } from "@/components/home/AboutIntro";
import { InsightsGallery } from "@/components/home/InsightsGallery";
import { Testimonials } from "@/components/home/Testimonials";
import { InstagramReels } from "@/components/home/InstagramReels";
import { ServiceArea } from "@/components/home/ServiceArea";
import { CtaBanner } from "@/components/home/CtaBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schema";

/*
 * Neugestaltung 24.12.2026: Einstieg über vier Wege (Fenster, Terrasse, Raum, Reparatur), dann Produkte nach
 * Bereichen, Ausprobieren, Neu oder Reparatur (plus Gewerbe), Finder, Ablauf, Familienbetrieb, Belege, Kontakt.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />
      <WinterBanner />
      <Hero />
      <Partners />
      <ProductAreasBento />
      <ShowroomSection />
      <ServicePaths />
      <FinderSection />
      <ProcessSteps />
      <AboutIntro />
      <InsightsGallery />
      <Testimonials />
      <InstagramReels />
      <ServiceArea />
      <CtaBanner />
    </>
  );
}
