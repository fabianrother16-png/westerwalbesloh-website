import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/icons/UiIcons";
import { ProductIcon } from "@/components/icons/ProductIcons";
import { productAreas, productBySlug, productLabel, productTypes } from "@/data/catalog";

/** Home page: the four areas as a bento grid, each with its products. */
export function ProductAreasBento() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand-accent">Produkte</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Vier Bereiche. Sieben Produkte. Ein Ansprechpartner.
            </h2>
          </div>
          <Link href="/produkte" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-accent">
            Alle Produkte ansehen
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {productAreas.map((area, index) => {
            const large = index === 0;
            const span = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-12"][index];
            return (
              <Reveal key={area.id} delay={index * 60} className={span}>
                <div
                  className={`group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-brand-ink text-white ${
                    large ? "min-h-[28rem] lg:min-h-[40rem]" : index === 3 ? "min-h-[20rem]" : "min-h-[19rem]"
                  }`}
                >
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes={large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
                    className="-z-10 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-brand-ink/55 to-brand-ink/5" />
                  <div className="relative p-6 sm:p-8">
                    <p className="font-mono text-xs tracking-[0.2em] text-brand-accent-soft">{area.number}</p>
                    <Link href={`/produkte#${area.id}`} className="mt-2 block">
                      <h3 className={`font-bold tracking-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{area.title}</h3>
                    </Link>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">{area.claim}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {area.slugs.map((slug) => {
                        const product = productBySlug(slug);
                        return (
                          <li key={slug}>
                            <Link
                              href={`/produkte/${slug}`}
                              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-2 pr-4 pl-3 text-sm font-semibold backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-brand-ink"
                            >
                              <ProductIcon icon={product.icon} className="h-4 w-4" />
                              {productLabel(product)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Product overview page: one block per area, every product with its types as sub-tiles. */
export function ProductAreasDetail() {
  return (
    <div className="bg-white">
      {productAreas.map((area, index) => (
        <section key={area.id} id={area.id} className={`scroll-mt-20 border-t border-brand-border py-16 sm:py-24 ${index % 2 ? "bg-brand-sand" : "bg-white"}`}>
          <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <Reveal className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-sm tracking-[0.2em] text-brand-accent">{area.number}</p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">{area.title}</h2>
                  <p className="mt-3 text-lg font-medium text-brand-ink">{area.claim}</p>
                  <p className="mt-3 leading-relaxed text-brand-ink-soft">{area.text}</p>
                </div>
              </Reveal>
              <div className="grid gap-5 lg:col-span-8">
                {area.slugs.map((slug, productIndex) => {
                  const product = productBySlug(slug);
                  const types = productTypes(product, 8);
                  return (
                    <Reveal key={slug} delay={productIndex * 70}>
                      <article className="group overflow-hidden rounded-[1.75rem] border border-brand-border bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-ink/8">
                        <div className="grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                          <Link href={`/produkte/${slug}`} className="relative block aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-72">
                            <Image
                              src={product.cardImage.src}
                              alt={product.cardImage.alt}
                              fill
                              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          </Link>
                          <div className="flex flex-col p-6 sm:p-7">
                            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-ink-soft">
                              <ProductIcon icon={product.icon} className="h-4 w-4 text-brand-accent" />
                              {product.tagline}
                            </p>
                            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-ink">
                              <Link href={`/produkte/${slug}`} className="hover:text-brand-accent">
                                {product.name}
                              </Link>
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-brand-ink-soft">{product.shortDescription}</p>
                            {types.length > 0 && (
                              <ul className="mt-5 grid grid-cols-2 gap-1.5">
                                {types.map((type) => (
                                  <li key={type.label}>
                                    <Link
                                      href={type.href}
                                      className="flex h-full items-center justify-between gap-2 rounded-xl border border-brand-border px-3 py-2 text-[0.8rem] font-medium text-brand-ink transition-colors hover:border-brand-accent hover:text-brand-accent"
                                    >
                                      {type.label}
                                      <IconArrowRight className="h-3 w-3 shrink-0 opacity-50" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                            <Link
                              href={`/produkte/${slug}`}
                              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent"
                            >
                              {product.name} ansehen
                              <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
