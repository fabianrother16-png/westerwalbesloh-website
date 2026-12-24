import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { IconPhone } from "@/components/icons/UiIcons";
import { company } from "@/data/company";

/** Eigene Projektfotos und Bilder aus dem Betrieb, keine KI-Bilder (siehe docs/bildnachweise.md). */
const strip = [
  { src: "/images/produkte/raffstore/projekt-holzfassade.jpg", label: "Raffstore an einer Holzfassade" },
  { src: "/images/produkte/markisen/projekt-giebelhaus.jpg", label: "Senkrechtmarkise am Giebelhaus" },
  { src: "/images/home/team-treppe.jpg", label: "Unser Montageteam" },
  { src: "/images/produkte/raffstore/projekt-erker.jpg", label: "Raffstore am Erker" },
  { src: "/images/produkte/markisen/projekt-terrasse-grau.jpg", label: "Gelenkarmmarkise über der Terrasse" },
  { src: "/images/projekte/screens-haus.jpg", label: "Textilscreens am Wohnhaus" },
  { src: "/images/home/montage-garten.jpg", label: "Montage beim Kunden" },
  { src: "/images/produkte/markisen/projekt-senkrechtmarkisen.jpg", label: "Senkrechtmarkisen vor großen Fenstern" },
];

/**
 * Startseite, Konzept 3: große, ruhige Schrift auf Weiß, darunter ein langsam laufender Filmstreifen
 * mit echten Projekten. Kein Hintergrundbild, nichts liegt über Text.
 */
export function StartHero() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="pt-10 pb-10 sm:pt-16 sm:pb-14 lg:pt-20">
        <p className="text-base text-brand-ink-soft">
          Westerwalbesloh GmbH Rollladenbau · Gütersloh · seit {company.founded}
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h1 className="text-[2.7rem] leading-[1] font-medium tracking-[-0.045em] text-brand-ink sm:text-7xl lg:text-[5.6rem]">
            Sonnenschutz nach Maß <span className="text-brand-accent">aus Gütersloh.</span>
          </h1>
          <div>
            <p className="text-lg leading-relaxed text-brand-ink-soft sm:text-xl">
              Rollläden, Raffstores, Markisen und Insektenschutz. Wir beraten bei Ihnen vor Ort, messen genau auf und
              montieren mit unserem eigenen Team, in Gütersloh, Bielefeld und ganz OWL.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="/kontakt" size="lg">
                Kostenlose Beratung vor Ort
              </Button>
              <a
                href={company.phoneHref}
                className="inline-flex items-center gap-2 px-2 py-3 text-lg font-semibold text-brand-ink tabular-nums hover:text-brand-accent"
              >
                <IconPhone className="h-5 w-5 text-brand-accent" />
                {company.phoneDisplay}
              </a>
            </div>
            <a
              href={company.social.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-base text-brand-ink-soft hover:text-brand-ink"
            >
              <span className="text-[#f5a623]" aria-hidden="true">★★★★★</span>
              {company.reviews.rating.toLocaleString("de-DE")} von 5 bei Google
            </a>
          </div>
        </div>
      </Container>

      <div className="filmstrip group pb-12 sm:pb-16" aria-label="Eigene Projekte von Westerwalbesloh">
        <ul className="filmstrip-track flex w-max gap-4 sm:gap-5">
          {[...strip, ...strip].map((item, index) => (
            <li
              key={`${item.src}-${index}`}
              aria-hidden={index >= strip.length ? true : undefined}
              className="relative h-[19rem] w-[14.5rem] shrink-0 overflow-hidden rounded-md bg-brand-sand sm:h-[27rem] sm:w-[20rem]"
            >
              <Image
                src={item.src}
                alt={index < strip.length ? item.label : ""}
                fill
                sizes="(min-width: 640px) 320px, 232px"
                loading={index < 4 ? "eager" : "lazy"}
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pt-10 pb-4 text-base font-medium text-white">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
