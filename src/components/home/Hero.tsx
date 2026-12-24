import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight, IconStar } from "@/components/icons/UiIcons";
import { HeroSlides, type HeroSlide } from "@/components/home/HeroSlides";
import { company } from "@/data/company";

/** Only real projects of Westerwalbesloh in the hero, no illustrations. */
const slides: HeroSlide[] = [
  {
    src: "/images/produkte/raffstore/projekt-erker.jpg",
    alt: "Raffstores rund um einen Erker an einem Klinkerhaus",
    label: "Raffstore",
    place: "Über Eck am Erker eines Klinkerhauses",
  },
  {
    src: "/images/produkte/markisen/projekt-terrasse-grau.jpg",
    alt: "Graue Gelenkarmmarkise über einer Terrasse mit Gartenmöbeln",
    label: "Gelenkarmmarkise",
    place: "Schatten für die Terrasse im Garten",
  },
  {
    src: "/images/produkte/raffstore/projekt-holzfassade.jpg",
    alt: "Raffstore mit dunklen Lamellen an einer Holzfassade",
    label: "Raffstore",
    place: "Dunkle Lamellen vor einer Holzfassade",
  },
  {
    src: "/images/produkte/markisen/projekt-senkrechtmarkisen.jpg",
    alt: "Senkrechtmarkisen vor den Fenstern eines Giebelhauses",
    label: "Senkrechtmarkisen",
    place: "Sonnenschutz vor den Fenstern im Obergeschoss",
  },
];

const entries = [
  { href: "/produkte#fenster", title: "Am Fenster", text: "Rollladen, Raffstore, Insektenschutz" },
  { href: "/produkte#terrasse", title: "Auf der Terrasse", text: "Markisen und Sonnenschirme" },
  { href: "/produkte#innen", title: "Im Raum", text: "Plissee, Rollo, Jalousie" },
  { href: "/leistungen/reparatur-modernisierung", title: "Reparatur", text: "Gurt, Motor, Lamellen, Tuch" },
];

export function Hero() {
  const yearsExperience = new Date().getFullYear() - company.founded;

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="slats-dark pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-60 lg:block" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-(--container-content) gap-10 px-5 pt-10 pb-14 sm:px-8 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pt-16 lg:pb-20">
        <div>
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-brand-ink-soft">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-sand px-3 py-1.5 text-brand-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                Familienbetrieb seit {company.founded}
              </span>
              <a
                href={company.social.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-brand-ink"
              >
                <IconStar className="h-4 w-4 text-brand-accent" />
                {company.reviews.rating.toLocaleString("de-DE")} von 5 bei Google
              </a>
            </p>
          </Reveal>

          <h1 className="mt-6 text-[2.05rem] leading-[1.06] font-bold tracking-[-0.03em] text-brand-ink sm:text-6xl lg:text-[3.6rem]">
            <span className="word-rise block" style={{ animationDelay: "120ms" }}>
              Sonnenschutz nach Maß
            </span>
            <span className="word-rise block text-brand-accent" style={{ animationDelay: "240ms" }}>
              für Gütersloh und OWL.
            </span>
          </h1>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-ink-soft sm:text-xl">
              Rollläden, Raffstores, Markisen und mehr. Geplant, montiert und gewartet von unserem eigenen Team, mit
              kostenloser Beratung bei Ihnen vor Ort.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/kontakt" size="lg">
                Kostenlose Beratung anfragen
              </Button>
              <Button href={company.phoneHref} size="lg" variant="secondary" className="hidden sm:inline-flex">
                {company.phoneDisplay} anrufen
              </Button>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-brand-border pt-6 sm:max-w-lg">
              <div>
                <dt className="text-2xl font-bold text-brand-ink tabular-nums sm:text-3xl">{yearsExperience}+</dt>
                <dd className="mt-0.5 text-sm text-brand-ink-soft">Jahre Erfahrung</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-brand-ink sm:text-3xl">3.</dt>
                <dd className="mt-0.5 text-sm text-brand-ink-soft">Generation</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-brand-ink sm:text-3xl">Somfy</dt>
                <dd className="mt-0.5 text-sm text-brand-ink-soft">Expert-Fachbetrieb</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <HeroSlides slides={slides} />
        </Reveal>
      </div>

      {/* Four clear ways in. */}
      <div className="relative border-t border-brand-border bg-brand-sand">
        <nav
          aria-label="Schnelleinstieg"
          className="mx-auto grid max-w-(--container-content) divide-y divide-brand-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {entries.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="group flex items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-white sm:px-8 lg:py-7"
            >
              <span>
                <span className="block text-lg font-bold text-brand-ink">{entry.title}</span>
                <span className="mt-0.5 block text-base text-brand-ink-soft">{entry.text}</span>
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-border bg-white text-brand-ink transition-colors group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white">
                <IconArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
