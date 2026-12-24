import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/start/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { SonnenschutzFinder, type FinderProduct } from "@/components/finder/SonnenschutzFinder";
import { products } from "@/data/products";

const finderProducts: FinderProduct[] = products.map((product) => ({
  slug: product.slug,
  name: product.name,
  shortDescription: product.shortDescription,
  icon: product.icon,
  formLabel: product.formLabel,
  image: { src: product.cardImage.src, alt: product.cardImage.alt },
}));

export function FinderSection() {
  return (
    <section id="finder" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <Heading
          kicker="Sonnenschutz-Finder"
          title="Fünf Fragen, eine klare Empfehlung."
          text="Sie wissen noch nicht, was zu Ihrem Fenster oder Ihrer Terrasse passt? Klicken Sie sich durch, wir zeigen Ihnen die passenden Produkte."
        />
        <Reveal className="mt-12">
          <SonnenschutzFinder products={finderProducts} />
        </Reveal>
      </Container>
    </section>
  );
}
