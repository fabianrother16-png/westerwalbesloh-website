import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Showroom } from "@/components/interactive/demo/Showroom";
import { Heading } from "./Sections";

export function ShowroomBlock() {
  return (
    <section id="showroom" className="scroll-mt-24 bg-brand-sand py-16 sm:py-24">
      <Container>
        <Heading
          kicker="Zum Ausprobieren"
          title="Sehen, was Sonnenschutz bei Ihnen macht."
          text="Lamellen drehen, Markise ausfahren, Rollladen schließen: Jedes Produkt als kleine Simulation."
        />
        <Reveal className="mt-12">
          <Showroom />
        </Reveal>
      </Container>
    </section>
  );
}
