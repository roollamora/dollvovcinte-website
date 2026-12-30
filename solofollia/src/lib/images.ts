/**
 * Single source of truth for every image on the site.
 *
 * Drop real photos into `public/images/` and reference them here (site imagery)
 * or in `src/data/products.ts` (`images` per product). Any slot left `null`
 * or empty falls back to the neutral placeholder rendered by `<Picture>`.
 */

export interface SiteImage {
  src: string;
  alt: string;
}

export const siteImages: Record<"hero" | "atelier" | "editorialLeft" | "editorialRight", SiteImage | null> = {
  // e.g. { src: "/images/editorial/hero.jpg", alt: "…" }
  hero: null,
  atelier: null,
  editorialLeft: null,
  editorialRight: null,
};

export function productImageSrc(file: string): string {
  return file.startsWith("/") ? file : `/images/products/${file}`;
}
