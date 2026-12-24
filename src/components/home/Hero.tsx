import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight, IconStar } from "@/components/icons/UiIcons";
import { CountUp } from "@/components/ui/CountUp";
import { LiveSun } from "@/components/home/LiveSun";
import { company } from "@/data/company";
import { productAreas } from "@/data/catalog";

const SLATS = 9;

/** Four direct ways in, so nobody has to search the menu first. */
const entries = [
  ...productAreas.slice(0, 3).map((area) => ({ href: `/produkte#${area.id}`, number: area.number, title: area.title, text: area.claim })),
  {
    href: "/leistungen/reparatur-modernisierung",
    number: "04",
    title: "Reparatur",
    text: "Rollladen klemmt, Motor streikt, Gurt gerissen",
  },
];

export function Hero() {
  const yearsExperience = new Date().getFullYear() - company.founded;

  return (
    <section className="relative isolate overflow-hidden bg-brand-ink text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/home/hero-winterabend.jpg"
          alt="Terrasse an einem Winterabend mit Markise, Raffstore und Rollladen, daneben ein beleuchteter Tannenbaum"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="hero-winter hero-zoom object-cover object-[2%_center] md:object-[72%_center]"
        />
        {/* Regular photo: hidden and not loaded until the winter break is over (see globals.css). */}
        <Image
          src="/images/home/hero.jpg"
          alt="Moderne Terrasse mit großer Markise und senkrechter Seitenbeschattung"
          fill
          sizes="100vw"
          className="hero-regular hero-zoom object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/95 via-brand-ink/65 to-brand-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/30 to-transparent" />
        <div className="slats absolute inset-0 opacity-60" />
        <div className="slat-reveal" aria-hidden="true">
          {Array.from({ length: SLATS }, (_, index) => (
            <span key={index} style={{ animationDelay: `${80 + index * 55}ms` }} />
          ))}
        </div>
      </div>

      {/* Live sun card on large screens, on the photo side of the hero. */}
      <div className="absolute top-24 right-[max(2rem,calc((100vw_-_var(--container-content))/2_+_2rem))] z-10 hidden xl:block">
        <LiveSun latitude={company.geo.latitude} longitude={company.geo.longitude} />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-4.5rem)] w-full max-w-(--container-content) flex-col justify-end px-5 pt-24 pb-8 sm:min-h-[calc(100svh-5rem)] sm:px-8 sm:pb-10">
        <Reveal>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/70">
            <span className="flex items-center gap-2">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-brand-accent-soft text-brand-accent-soft" />
              Rollladenbau & Sonnenschutz seit {company.founded}
            </span>
            <span className="hidden h-3 w-px bg-white/30 sm:block" />
            <span className="flex items-center gap-1.5">
              <IconStar className="h-3.5 w-3.5 text-brand-accent-soft" />
              {company.reviews.rating.toLocaleString("de-DE")} bei Google
            </span>
          </p>
        </Reveal>

        <h1 className="mt-6 max-w-[52rem] text-[2.05rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          <span className="word-rise block" style={{ animationDelay: "500ms" }}>
            Sonnenschutz nach Maß
          </span>
          <span className="word-rise block text-brand-accent-soft" style={{ animationDelay: "620ms" }}>
            für Gütersloh und OWL.
          </span>
        </h1>

        <Reveal delay={200}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Rollläden, Raffstores, Markisen und mehr. Geplant, montiert und gewartet vom Familienbetrieb in dritter
            Generation, mit eigenem Team und kostenloser Beratung bei Ihnen vor Ort.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/kontakt" size="lg">
              Kostenlose Beratung anfragen
            </Button>
            <Button href="#finder" size="lg" variant="ghost">
              Passenden Schutz finden
            </Button>
          </div>
        </Reveal>

        {/* Ways in: three product areas and repairs. */}
        <Reveal delay={360}>
          <nav aria-label="Schnelleinstieg" className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/15 lg:grid-cols-4">
            {entries.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                className="group flex flex-col justify-between gap-6 bg-brand-ink/55 p-4 backdrop-blur-md transition-colors hover:bg-brand-primary/80 sm:p-5"
              >
                <span className="flex items-center justify-between text-[0.7rem] font-semibold tracking-[0.16em] text-white/60">
                  <span className="font-mono">{entry.number}</span>
                  <IconArrowRight className="h-4 w-4 -rotate-45 text-white/60 transition-transform group-hover:rotate-0 group-hover:text-white" />
                </span>
                <span>
                  <span className="block text-base font-bold sm:text-lg">{entry.title}</span>
                  <span className="mt-1 hidden text-sm leading-snug text-white/65 sm:block">{entry.text}</span>
                </span>
              </Link>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={440}>
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
            {[
              { value: <CountUp end={yearsExperience} suffix="+" />, label: "Jahre Erfahrung" },
              { value: <CountUp end={company.reviews.rating} decimals={1} suffix="★" />, label: "Google-Bewertung" },
              { value: "3.", label: "Generation" },
              { value: "Somfy", label: "Expert-Fachbetrieb" },
            ].map((item) => (
              <div key={item.label} className="border-l border-white/20 pl-4">
                <dt className="text-2xl font-bold tabular-nums sm:text-3xl">{item.value}</dt>
                <dd className="mt-0.5 text-xs text-white/65 sm:text-sm">{item.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
