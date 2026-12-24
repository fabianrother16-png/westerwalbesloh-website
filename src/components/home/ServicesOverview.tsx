import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/icons/UiIcons";
import { serviceBySlug, serviceGroups } from "@/data/catalog";

/** Leistungen grouped by who they are for: private homes and business / public buildings. */
export function ServicesOverview({ background = "surface" }: { background?: "sand" | "surface" }) {
  return (
    <div className={background === "surface" ? "bg-white" : "bg-brand-sand"}>
      {serviceGroups.map((group, groupIndex) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-20 py-16 sm:py-24 ${groupIndex === 1 ? "bg-brand-ink text-white" : ""}`}
        >
          <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className={`font-mono text-sm tracking-[0.2em] ${groupIndex === 1 ? "text-brand-accent-soft" : "text-brand-accent"}`}>
                0{groupIndex + 1}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{group.title}</h2>
              <p className={`mt-3 text-lg ${groupIndex === 1 ? "text-white/80" : "text-brand-ink-soft"}`}>{group.text}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {group.slugs.map((slug, index) => {
                const service = serviceBySlug(slug);
                const image = service.cardImage ?? service.heroImage;
                return (
                  <Reveal key={slug} delay={index * 70}>
                    <Link
                      href={`/leistungen/${slug}`}
                      className={`group flex h-full flex-col overflow-hidden rounded-[1.75rem] border transition-all duration-300 hover:-translate-y-1 ${
                        groupIndex === 1
                          ? "border-white/15 bg-white/5 hover:border-white/40"
                          : "border-brand-border bg-white hover:border-brand-accent hover:shadow-xl hover:shadow-brand-ink/10"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="text-xl font-bold">{service.name}</h3>
                        <p className={`mt-2 flex-1 text-base leading-relaxed ${groupIndex === 1 ? "text-white/80" : "text-brand-ink-soft"}`}>
                          {service.shortDescription}
                        </p>
                        <span
                          className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${
                            groupIndex === 1 ? "text-brand-accent-soft" : "text-brand-accent"
                          }`}
                        >
                          Mehr erfahren
                          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
