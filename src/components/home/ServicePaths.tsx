import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight, IconCheck } from "@/components/icons/UiIcons";
import { serviceBySlug } from "@/data/catalog";

const paths = [
  {
    slug: "beratung-aufmass-montage",
    eyebrow: "Neue Anlage",
    title: "Neu planen",
    points: ["Kostenlose Beratung vor Ort", "Exaktes Aufmaß", "Montage durch das eigene Team"],
    cta: "Ablauf ansehen",
  },
  {
    slug: "reparatur-modernisierung",
    eyebrow: "Bestehende Anlage",
    title: "Reparieren & nachrüsten",
    points: ["Gurt, Motor, Lamellen, Tuch", "Motor und Funk nachrüsten", "Ehrlich: nur, wenn es sich lohnt"],
    cta: "Reparatur anfragen",
  },
];

/** Home page: the two ways private customers come to us, then a dark band for business customers. */
export function ServicePaths() {
  return (
    <section className="bg-brand-sand py-20 sm:py-28">
      <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-accent">Service</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-ink sm:text-5xl">Neu bauen oder reparieren?</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-ink-soft">
            Beides machen wir selbst, mit festangestellten Monteuren aus Gütersloh.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {paths.map((path, index) => {
            const service = serviceBySlug(path.slug);
            const image = service.cardImage ?? service.heroImage;
            return (
              <Reveal key={path.slug} delay={index * 80}>
                <Link
                  href={`/leistungen/${path.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-accent hover:shadow-xl hover:shadow-brand-ink/10"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-ink backdrop-blur">
                      {path.eyebrow}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">{path.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-ink-soft">{service.shortDescription}</p>
                    <ul className="mt-5 space-y-2">
                      {path.points.map((point) => (
                        <li key={point} className="flex items-center gap-2.5 text-sm text-brand-ink">
                          <IconCheck className="h-4 w-4 text-brand-accent" strokeWidth={2.5} />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent">
                      {path.cta}
                      <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Business customers: own band, own wording. */}
        <Reveal className="mt-4">
          <div className="grid-lines relative overflow-hidden rounded-[1.75rem] bg-brand-ink p-6 text-white sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-accent-soft">
                  Für Gewerbe & öffentliche Träger
                </p>
                <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                  Schulen, Hallen, Verwaltung: planen, montieren, warten.
                </h3>
                <p className="mt-3 text-white/70">
                  Großanlagen aus einer Hand, mit Wartung und Dokumentation der Betreiberpflichten.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
                {["objektbau-projekte", "wartung"].map((slug) => (
                  <Link
                    key={slug}
                    href={`/leistungen/${slug}`}
                    className="group inline-flex items-center justify-between gap-6 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm font-semibold transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    {slug === "wartung" ? "Wartung & Prüfung" : "Objektbau & Projekte"}
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
