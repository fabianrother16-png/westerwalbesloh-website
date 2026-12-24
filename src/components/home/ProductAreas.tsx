import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight } from "@/components/icons/UiIcons";
import { ProductIcon } from "@/components/icons/ProductIcons";
import { productAreas, productBySlug, productLabel, productTypes } from "@/data/catalog";

/** Home page: the four areas as equal cards, each with its products as a clear list. */
export function ProductAreasBento() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-(--container-content) px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-accent">Produkte</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-ink sm:text-5xl">
              Vier Bereiche. Sieben Produkte. Ein Ansprechpartner.
            </h2>
          </div>
          <Link href="/produkte" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-accent">
            Alle Produkte ansehen
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {productAreas.map((area, index) => (
            <Reveal key={area.id} delay={(index % 2) * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-brand-border bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-brand-ink/8">
                <Link href={`/produkte#${area.id}`} className="relative block aspect-[16/10] overflow-hidden bg-brand-sand">
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="font-mono text-sm text-brand-accent">{area.number}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
                    <Link href={`/produkte#${area.id}`} className="hover:text-brand-accent">
                      {area.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-brand-ink-soft">{area.claim}</p>
                  <ul className="mt-6 divide-y divide-brand-border border-t border-brand-border">
                    {area.slugs.map((slug) => {
                      const product = productBySlug(slug);
                      return (
                        <li key={slug}>
                          <Link
                            href={`/produkte/${slug}`}
                            className="group/link flex items-center justify-between gap-4 py-3.5 text-lg font-semibold text-brand-ink transition-colors hover:text-brand-accent"
                          >
                            <span className="flex items-center gap-3">
                              <ProductIcon icon={product.icon} className="h-5 w-5 text-brand-accent" />
                              {productLabel(product)}
                            </span>
                            <IconArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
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
                            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-brand-ink-soft">
                              <ProductIcon icon={product.icon} className="h-4 w-4 text-brand-accent" />
                              {product.tagline}
                            </p>
                            <h3 className="mt-3 text-2xl font-bold tracking-tight text-brand-ink">
                              <Link href={`/produkte/${slug}`} className="hover:text-brand-accent">
                                {product.name}
                              </Link>
                            </h3>
                            <p className="mt-2 text-base leading-relaxed text-brand-ink-soft">{product.shortDescription}</p>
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
