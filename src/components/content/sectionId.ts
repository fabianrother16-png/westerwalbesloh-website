import type { ContentSection } from "@/types";

/** Anchor id for a content section, derived from its short navigation label. */
export function sectionId(section: ContentSection) {
  const label = section.navLabel ?? section.eyebrow ?? section.title;
  return label
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

