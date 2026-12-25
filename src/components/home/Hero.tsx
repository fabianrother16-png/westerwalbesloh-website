import { Fragment } from "react";
import { getImageProps } from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconStar } from "@/components/icons/UiIcons";
import { CountUp } from "@/components/ui/CountUp";
import { LiveSun } from "@/components/home/LiveSun";
import { company } from "@/data/company";

const headline = "Sonnenschutz für Ihr Zuhause im Raum Gütersloh und OWL";

const { props: phonePhoto } = getImageProps({
  src: "/images/home/start/neubau-markise-handy.jpg",
  alt: "",
  width: 1500,
  height: 1467,
  loading: "eager",
  fetchPriority: "high",
});

export function Hero() {
  const yearsExperience = new Date().getFullYear() - company.founded;

  return (
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden bg-brand-primary-dark text-white sm:min-h-[calc(100svh-5.5rem)]">
      {/* Photo without text on top of the main motif: above the text on phones, on the right on larger screens. */}
      <div className="hero-photo absolute inset-x-0 top-0 h-[24rem] overflow-hidden sm:bottom-0 sm:left-[36%] sm:h-auto">
        <picture>
          <source media="(min-width: 640px)" srcSet="/images/home/start/neubau-markise.jpg" />
          <img
            {...phonePhoto}
            alt="Neubau mit ausgefahrener Markise und Raffstore, montiert von Westerwalbesloh"
            className="hero-zoom h-full w-full object-cover object-[70%_40%] sm:object-[50%_75%]"
          />
        </picture>
      </div>

      {/* Live sun card on large screens, on the photo side of the hero. */}
      <div className="absolute top-1/2 right-[max(2rem,calc((100vw_-_var(--container-content))/2_+_2rem))] z-10 hidden -translate-y-1/2 xl:block">
        <LiveSun latitude={company.geo.latitude} longitude={company.geo.longitude} />
      </div>

      <div className="relative mx-auto w-full max-w-(--container-content) px-5 pt-60 pb-12 sm:pt-28 sm:px-8 sm:pb-24">
        <Reveal>
          <Badge tone="dark">
            <IconStar className="h-3.5 w-3.5 text-brand-accent-soft" />
            {company.reviews.label}
          </Badge>
        </Reveal>
        {/* Word-by-word entrance in pure CSS, so the headline doesn't wait for JavaScript. */}
        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {headline.split(" ").map((word, index) => (
            <Fragment key={index}>
              {index > 0 && " "}
              <span className="word-rise" style={{ animationDelay: `${150 + index * 70}ms` }}>
                {word}
              </span>
            </Fragment>
          ))}
        </h1>
        <Reveal delay={160}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Als Familienbetrieb mit über 60 Jahren Erfahrung bieten wir Ihnen individuelle
            Sonnenschutzlösungen, persönliche Beratung und fachgerechte Montage – zuverlässig,
            ehrlich und genau auf Ihre Wünsche abgestimmt.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/kontakt" size="lg">
              Kostenloses Angebot anfordern
            </Button>
            <Button href="#finder" size="lg" variant="ghost">
              Sonnenschutz-Finder starten
            </Button>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-8 border-t border-white/20 pt-8 sm:grid-cols-4">
            <div>
              <dt className="text-3xl font-bold">
                <CountUp end={yearsExperience} suffix="+" />
              </dt>
              <dd className="mt-1 text-sm text-white/80">Jahre Erfahrung</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold">
                <CountUp end={company.reviews.rating} decimals={1} suffix="★" />
              </dt>
              <dd className="mt-1 text-sm text-white/80">Google-Bewertung</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold">3.</dt>
              <dd className="mt-1 text-sm text-white/80">Generation</dd>
            </div>
            <div>
              <dt className="text-3xl font-bold">Somfy</dt>
              <dd className="mt-1 text-sm text-white/80">Expert-Fachbetrieb</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
