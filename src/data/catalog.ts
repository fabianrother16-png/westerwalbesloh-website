import { products } from "@/data/products";
import { services } from "@/data/services";
import type { Product, Service } from "@/types";
import { sectionId } from "@/components/content/sectionId";

/**
 * Neue Gliederung (Neugestaltung 24.12.2026): Die sieben Produkte sind nach dem Ort am Haus gebündelt,
 * die Leistungen nach Zielgruppe (Zuhause / Gewerbe). Inhalte der einzelnen Seiten bleiben unverändert.
 */
export type ProductArea = {
  id: string;
  number: string;
  title: string;
  claim: string;
  text: string;
  image: { src: string; alt: string };
  slugs: string[];
};

export const productAreas: ProductArea[] = [
  {
    id: "fenster",
    number: "01",
    title: "Am Fenster",
    claim: "Schatten, Sichtschutz und Sicherheit von außen",
    text: "Rollläden, Raffstores und Insektenschutz sitzen außen vor dem Glas. So bleibt die Wärme draußen, bevor sie ins Haus kommt.",
    image: { src: "/images/produkte/raffstore/projekt-holzfassade.jpg", alt: "Raffstore an einer Holzfassade, montiert von Westerwalbesloh" },
    slugs: ["raffstore", "rollladen", "insektentschutz"],
  },
  {
    id: "terrasse",
    number: "02",
    title: "Auf der Terrasse",
    claim: "Schatten für draußen, genau dort, wo Sie sitzen",
    text: "Markisen für Terrasse, Balkon und Fassade sowie Sonnenschirme für Garten und Gastronomie, in Maß und Stoff passend zum Haus.",
    image: { src: "/images/produkte/markisen/projekt-giebelhaus.jpg", alt: "Senkrechte Markise an der Terrasse eines Giebelhauses, montiert von Westerwalbesloh" },
    slugs: ["markisen", "sonnenschirme"],
  },
  {
    id: "innen",
    number: "03",
    title: "Im Raum",
    claim: "Licht lenken, Blicke abhalten, Räume gestalten",
    text: "Plissees, Rollos, Jalousien und Vorhänge für Wohnräume, Büros und Dachfenster, millimetergenau gefertigt.",
    image: { src: "/images/produkte/sonnenschutz/hero-wohnzimmer-plissee.jpg", alt: "Wohnzimmer mit Plissees an Fenstern und Dachfenstern" },
    slugs: ["sonnenschutz"],
  },
  {
    id: "steuerung",
    number: "04",
    title: "Steuern & automatisieren",
    claim: "Ein Tastendruck, eine App oder ganz von selbst",
    text: "Motoren, Funk, Sensoren und Smart Home von Somfy und WAREMA, auch zum Nachrüsten an bestehenden Anlagen.",
    image: { src: "/images/produkte/steuerung-antriebe/funk.jpg", alt: "Markise auf der Terrasse wird per Funk-Handsender gesteuert" },
    slugs: ["steuerung-antriebe"],
  },
];

export type ServiceGroup = {
  id: string;
  title: string;
  text: string;
  slugs: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "zuhause",
    title: "Für Ihr Zuhause",
    text: "Neue Anlage planen oder die vorhandene wieder in Gang bringen.",
    slugs: ["beratung-aufmass-montage", "reparatur-modernisierung"],
  },
  {
    id: "gewerbe",
    title: "Für Gewerbe & öffentliche Träger",
    text: "Große Anlagen, Wartung und Dokumentation aus einer Hand.",
    slugs: ["objektbau-projekte", "wartung"],
  },
];

export function productBySlug(slug: string): Product {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unbekanntes Produkt: ${slug}`);
  return product;
}

export function serviceBySlug(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unbekannte Leistung: ${slug}`);
  return service;
}

export function areaOfProduct(slug: string) {
  return productAreas.find((area) => area.slugs.includes(slug));
}

/** Short names for the menu, where the full product name is too long. */
const shortNames: Record<string, string> = {
  sonnenschutz: "Innen-Sonnenschutz",
  "steuerung-antriebe": "Steuerungen & Antriebe",
};

export function productLabel(product: Product) {
  return shortNames[product.slug] ?? product.name;
}

/**
 * The first "variants" section of a product lists its types (e.g. the kinds of awning). They become the
 * sub-tiles in the menu and on the overview page, each linking to that section of the product page.
 */
export function productTypes(product: Product, limit = 6) {
  const section = product.sections.find((item) => item.type === "variants");
  if (!section || section.type !== "variants") return [];
  return section.items.slice(0, limit).map((item) => ({
    label: item.title,
    href: `/produkte/${product.slug}#${sectionId(section)}`,
  }));
}
