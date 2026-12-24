import { productAreas, productBySlug, productLabel, productTypes, serviceBySlug } from "@/data/catalog";
import type { MenuColumn } from "@/components/layout/MegaMenu";
import type { ProductMenuArea } from "@/components/layout/ProductMenu";
import type { ProductPanelItem } from "@/components/layout/ProductPanel";

/** Produkte: vier Bereiche nach dem Ort am Haus, jedes Produkt mit seinen Arten als Unterpunkte. */
export const productColumns: MenuColumn[] = productAreas.map((area) => ({
  number: area.number,
  title: area.title,
  href: `/produkte#${area.id}`,
  links: area.slugs.map((slug) => {
    const product = productBySlug(slug);
    return {
      href: `/produkte/${slug}`,
      label: productLabel(product),
      types: productTypes(product, 4),
    };
  }),
}));

/** Produktmenü in zwei Stufen: Bereich links, Produkte mit Foto rechts. */
export const productMenuAreas: ProductMenuArea[] = productAreas.map((area) => ({
  id: area.id,
  number: area.number,
  title: area.title,
  claim: area.claim,
  products: area.slugs.map((slug) => {
    const product = productBySlug(slug);
    return {
      href: `/produkte/${slug}`,
      name: productLabel(product),
      description: product.shortDescription,
      image: product.cardImage.src,
      types: productTypes(product, area.slugs.length === 1 ? 8 : 4),
    };
  }),
}));

/** Service für Privatkunden: neu planen oder reparieren. */
export const serviceColumns: MenuColumn[] = [
  {
    title: "Neue Anlage",
    links: [
      {
        href: "/leistungen/beratung-aufmass-montage",
        label: "Beratung, Aufmaß & Montage",
        description: serviceBySlug("beratung-aufmass-montage").shortDescription,
      },
      { href: "/ratgeber", label: "Ratgeber & Sonnenstand-Rechner", description: "Welcher Schutz für welche Himmelsrichtung?" },
    ],
  },
  {
    title: "Bestehende Anlage",
    links: [
      {
        href: "/leistungen/reparatur-modernisierung",
        label: "Reparatur & Modernisierung",
        description: serviceBySlug("reparatur-modernisierung").shortDescription,
      },
      {
        href: "/produkte/steuerung-antriebe",
        label: "Motor & Funk nachrüsten",
        description: "Aus Gurt oder Kurbel wird ein Tastendruck.",
      },
    ],
  },
];

/** Gewerbe und öffentliche Träger bekommen einen eigenen Menüpunkt. */
export const businessColumns: MenuColumn[] = [
  {
    title: "Planen & bauen",
    links: [
      {
        href: "/leistungen/objektbau-projekte",
        label: "Objektbau & Projekte",
        description: serviceBySlug("objektbau-projekte").shortDescription,
      },
    ],
  },
  {
    title: "Betreiben",
    links: [
      {
        href: "/leistungen/wartung",
        label: "Wartung & Prüfung",
        description: serviceBySlug("wartung").shortDescription,
      },
    ],
  },
];

export type MobileGroup = { title: string; href: string; links: { href: string; label: string }[] };

export const mobileGroups: MobileGroup[] = [
  ...productAreas.map((area) => ({
    title: area.title,
    href: `/produkte#${area.id}`,
    links: area.slugs.map((slug) => ({ href: `/produkte/${slug}`, label: productLabel(productBySlug(slug)) })),
  })),
];

export const mobileServiceLinks = [
  { href: "/leistungen/beratung-aufmass-montage", label: "Beratung, Aufmaß & Montage" },
  { href: "/leistungen/reparatur-modernisierung", label: "Reparatur & Modernisierung" },
];

export const mobileBusinessLinks = [
  { href: "/leistungen/objektbau-projekte", label: "Objektbau & Projekte" },
  { href: "/leistungen/wartung", label: "Wartung & Prüfung" },
];

/** Produktmenü (Konzept 3): alle Produkte als Fotokacheln, mit dem Bereich als kleiner Zeile darüber. */
export const productPanelItems: ProductPanelItem[] = productAreas.flatMap((area) =>
  area.slugs.map((slug) => {
    const product = productBySlug(slug);
    return {
      href: `/produkte/${slug}`,
      name: productLabel(product),
      area: area.title,
      description: product.shortDescription,
      image: product.cardImage.src,
    };
  }),
);
