import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight, IconPhone } from "@/components/icons/UiIcons";
import { company, story } from "@/data/company";
import { team } from "@/data/team";
import { productAreas, productBySlug, productLabel } from "@/data/catalog";
import { AreaIndex, type AreaIndexItem } from "./AreaIndex";

/** Section title in the new style: large, light, left-aligned, with a short line of context above. */
export function Heading({
  kicker,
  title,
  text,
  light = false,
}: {
  kicker: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`text-base font-medium ${light ? "text-brand-accent-soft" : "text-brand-accent"}`}>{kicker}</p>
      <h2
        className={`mt-3 text-[2.1rem] leading-[1.05] font-medium tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem] ${
          light ? "text-white" : "text-brand-ink"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed sm:text-xl ${light ? "text-white/75" : "text-brand-ink-soft"}`}>{text}</p>
      )}
    </div>
  );
}

const areaItems: AreaIndexItem[] = productAreas.map((area) => ({
  id: area.id,
  title: area.title,
  claim: area.claim,
  image: area.image,
  products: area.slugs.map((slug) => {
    const product = productBySlug(slug);
    return { href: `/produkte/${slug}`, name: productLabel(product), description: product.shortDescription };
  }),
}));

export function ProductIndexSection() {
  return (
    <section id="produkte" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading
            kicker="Unsere Produkte"
            title="Wo brauchen Sie Schatten?"
            text="Wählen Sie den Ort am Haus. Wir zeigen Ihnen, was dort passt."
          />
          <Link href="/produkte" className="flex items-center gap-1.5 text-lg font-semibold text-brand-accent hover:underline">
            Alle Produkte vergleichen <IconArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <div className="mt-12">
          <AreaIndex areas={areaItems} />
        </div>
      </Container>
    </section>
  );
}

export function FactsBand() {
  const facts = [
    { value: String(company.founded), label: "gegründet an der Elsässer Straße in Gütersloh" },
    { value: "3.", label: "Generation im Familienbetrieb" },
    { value: company.reviews.rating.toLocaleString("de-DE"), label: "von 5 Sternen bei Google" },
    { value: "0 €", label: "für Beratung und Termin vor Ort" },
  ];
  return (
    <section className="bg-brand-primary text-white">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:py-16 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.value} className="border-l border-white/25 pl-5">
            <p className="text-5xl font-medium tracking-[-0.04em] tabular-nums sm:text-6xl">{fact.value}</p>
            <p className="mt-3 max-w-[14rem] text-base leading-snug text-white/80 sm:text-lg">{fact.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

const paths = [
  {
    kicker: "Neue Anlage",
    title: "Neu planen",
    text: "Für Neubau, Sanierung oder das erste Mal Sonnenschutz: Wir kommen vorbei, beraten ehrlich und messen genau auf.",
    href: "/leistungen/beratung-aufmass-montage",
    cta: "So läuft es ab",
    image: "/images/produkte/raffstore/montagearten-eigenes-foto.jpg",
    alt: "Raffstore an einem Erker aus Klinker, montiert von Westerwalbesloh",
  },
  {
    kicker: "Bestehende Anlage",
    title: "Reparieren & nachrüsten",
    text: "Gurt gerissen, Motor still, Lamellen schief? Wir reparieren alle gängigen Marken und rüsten auf Motor und Funk um.",
    href: "/leistungen/reparatur-modernisierung",
    cta: "Zur Reparatur",
    image: "/images/projekte/montage-leiter.jpg",
    alt: "Monteur von Westerwalbesloh auf der Leiter an einer Fassade",
  },
];

export function TwoPaths() {
  return (
    <section className="bg-white">
      <div className="grid md:grid-cols-2">
        {paths.map((path) => (
          <Link key={path.href} href={path.href} className="group relative block min-h-[30rem] overflow-hidden sm:min-h-[38rem]">
            <Image
              src={path.image}
              alt={path.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/60 to-brand-ink/0" />
            <span className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-12">
              <span className="block text-base font-medium text-brand-accent-soft">{path.kicker}</span>
              <span className="mt-2 block text-4xl font-medium tracking-[-0.035em] sm:text-5xl">{path.title}</span>
              <span className="mt-4 block max-w-md text-lg leading-relaxed text-white/85">{path.text}</span>
              <span className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-base font-semibold text-brand-ink transition-colors group-hover:bg-brand-accent-soft">
                {path.cta} <IconArrowRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function StepsSection() {
  return (
    <section className="bg-brand-sand py-16 sm:py-24">
      <Container>
        <Heading
          kicker="So arbeiten wir"
          title="Vom ersten Anruf bis zur fertigen Anlage."
          text="Alles aus einer Hand: Sie haben einen Ansprechpartner, von der Beratung bis zum Service Jahre später."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-md bg-brand-border sm:grid-cols-2 lg:grid-cols-5">
          {company.process.map((step) => (
            <li key={step.step} className="bg-white p-6 sm:p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-base font-semibold text-white tabular-nums">
                {step.step}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-brand-ink">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-brand-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function FamilySection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-brand-sand">
            <Image
              src="/images/home/team-treppe.jpg"
              alt="Das Montageteam von Westerwalbesloh bei einem Kunden im Treppenhaus"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Heading kicker="Familienbetrieb seit 1959" title="Drei Generationen. Eine Adresse in Gütersloh." />
          <p className="mt-6 text-lg leading-relaxed text-brand-ink-soft">{story[0]}</p>
          <ul className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-5">
            {team.map((person) => (
              <li key={person.name}>
                <div className="relative aspect-square overflow-hidden rounded-md bg-brand-sand">
                  {person.photo && <Image src={person.photo} alt={person.name} fill sizes="120px" className="object-cover" />}
                </div>
                <p className="mt-2 text-sm leading-tight font-semibold text-brand-ink">{person.name}</p>
                <p className="text-sm leading-tight text-brand-ink-soft">{person.role}</p>
              </li>
            ))}
          </ul>
          <Link href="/ueber-uns" className="mt-10 inline-flex items-center gap-1.5 text-lg font-semibold text-brand-accent hover:underline">
            Unsere Geschichte <IconArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function VisitSection() {
  return (
    <section className="relative overflow-hidden bg-brand-ink">
      <div className="relative h-[34rem] sm:h-[40rem]">
        <Image
          src="/images/home/start/balkon-markise.jpg"
          alt="Neubau mit ausgefahrener Markise über dem Balkon, montiert von Westerwalbesloh"
          fill
          sizes="100vw"
          className="object-cover object-[20%_center] sm:object-center"
        />
      </div>
      <Container className="absolute inset-x-0 bottom-0 pb-8 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:pb-0">
        <div className="ml-auto max-w-md rounded-md bg-white p-7 sm:p-9">
          <Image
            src="/images/home/firmensitz.jpg"
            alt="Firmensitz von Westerwalbesloh an der Elsässer Straße in Gütersloh"
            width={2352}
            height={1555}
            sizes="380px"
            className="mb-5 hidden aspect-[5/2] w-full rounded-md object-cover object-[center_40%] sm:block"
          />
          <p className="text-base font-medium text-brand-accent">Hier sitzen wir</p>
          <p className="mt-2 text-3xl font-medium tracking-[-0.03em] text-brand-ink">Werkstatt und Büro in Gütersloh</p>
          <p className="mt-4 text-lg leading-relaxed text-brand-ink-soft">
            {company.street}
            <br />
            {company.zip} {company.city}
          </p>
          <p className="mt-3 text-base leading-relaxed text-brand-ink-soft">
            Seit 1959 an derselben Adresse. Beraten wird meist bei Ihnen vor Ort, mit Mustern und Stoffproben im Gepäck.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={company.social.googleProfile} external>
              Route planen
            </Button>
            <Button href={company.phoneHref} variant="secondary">
              <IconPhone className="h-4 w-4" />
              {company.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function GewerbeBand() {
  const refs = ["Schule in Schloß Holte-Stukenbrock", "Sporthalle mit Textilscreens", "Schenke im Bahnhof Gütersloh", "Raffstore-Service für Hausverwaltungen"];
  return (
    <section className="bg-brand-ink text-white">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[20rem] lg:order-2 lg:min-h-full">
          <Image
            src="/images/leistungen/objektbau-projekte/hero-buerogebaeude.jpg"
            alt="Bürogebäude mit Raffstores, Firmenwagen von Westerwalbesloh davor"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-5 py-16 sm:px-12 sm:py-24 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))]">
          <Heading
            light
            kicker="Gewerbe & öffentliche Träger"
            title="Große Anlagen, feste Ansprechpartner."
            text="Wir planen, montieren und warten Sonnenschutz für Schulen, Hallen, Büros und Wohnanlagen, mit Wartungsvertrag und sauberer Dokumentation."
          />
          <ul className="mt-10 grid gap-3 border-t border-white/15 pt-8 sm:grid-cols-2">
            {refs.map((ref) => (
              <li key={ref} className="flex items-start gap-3 text-lg text-white/85">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent-soft" aria-hidden="true" />
                {ref}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/leistungen/objektbau-projekte" variant="light" size="lg">
              Objektbau & Projekte
            </Button>
            <Button href="/leistungen/wartung" variant="ghost" size="lg">
              Wartung & Prüfung
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactEnd() {
  return (
    <section className="bg-white py-16 sm:py-28">
      <Container>
        <div className="border-t border-brand-ink pt-12 sm:pt-16">
          <p className="text-base font-medium text-brand-accent">Kontakt</p>
          <h2 className="mt-3 max-w-4xl text-[2.4rem] leading-[1.02] font-medium tracking-[-0.04em] text-brand-ink sm:text-6xl lg:text-7xl">
            Erzählen Sie uns, was Sie vorhaben.
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <a href={company.phoneHref} className="group block border-t border-brand-border pt-5">
              <span className="block text-base text-brand-ink-soft">Anrufen</span>
              <span className="mt-1 block text-2xl font-semibold text-brand-ink tabular-nums group-hover:text-brand-accent sm:text-3xl">
                {company.phoneDisplay}
              </span>
            </a>
            <Link href="/kontakt" className="group block border-t border-brand-border pt-5">
              <span className="block text-base text-brand-ink-soft">Schreiben</span>
              <span className="mt-1 flex items-center gap-2 text-2xl font-semibold text-brand-ink group-hover:text-brand-accent sm:text-3xl">
                Anfrage senden <IconArrowRight className="h-6 w-6" />
              </span>
            </Link>
            <div className="border-t border-brand-border pt-5">
              <span className="block text-base text-brand-ink-soft">Einzugsgebiet</span>
              <span className="mt-1 block text-2xl font-semibold text-brand-ink sm:text-3xl">Gütersloh & ganz OWL</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
