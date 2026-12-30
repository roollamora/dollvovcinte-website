/**
 * Single source of truth for every non-product image on the site.
 *
 * Until Roulla's photoshoot is uploaded, every entry has no `src` and renders
 * the neutral SVG placeholder from `<Artwork>`. To use a real photo, copy it to
 * `public/images/editorial/` and set `src`, e.g. "/images/editorial/hero.jpg".
 * Product photos live in `src/data/products.ts`.
 */
import type { Motif } from "@/data/products";

export type EditorialImage = {
  src?: string;
  alt: string;
  /** Background tone of the placeholder. */
  tone: string;
  /** Silhouette drawn by the placeholder. */
  motif: Motif | "pattern";
};

export const editorialImages = {
  hero: {
    alt: "Kampagnenmotiv der Kollektion Herbst/Winter 2026",
    tone: "#5a1a20",
    motif: "coat",
  },
  journalOne: {
    alt: "Atelier in Teheran: Stoffbahnen auf dem Zuschneidetisch",
    tone: "#c7852b",
    motif: "pattern",
  },
  journalTwo: {
    alt: "Detail einer Handstickerei aus Isfahan",
    tone: "#2f4a3a",
    motif: "kaftan",
  },
  campaignWide: {
    alt: "Kampagnenmotiv: Mantel Zagros in Ochsenblut",
    tone: "#1b1a1f",
    motif: "dress",
  },
  atelier: {
    alt: "Hände an einer Nähmaschine im Atelier",
    tone: "#a57c52",
    motif: "pattern",
  },
} satisfies Record<string, EditorialImage>;
