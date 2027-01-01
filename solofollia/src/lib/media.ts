/**
 * Single image swap point.
 * Replace files in /public/photos (or change MEDIA_DIR) to restyle the shoot.
 * All pages resolve photography through `media()`.
 */
export const MEDIA_DIR = "/photos";

export function media(file: string): string {
  return `${MEDIA_DIR}/${file}`;
}

export const HERO = {
  home: "02-herringbone-scarf-closeup.jpg",
  homeAlt: "Nahaufnahme eines Fischgrat-Schals in Bordeaux und Creme",
  look: "04-brown-jacket-olive-skirt-portrait.jpg",
  lookAlt: "Look mit gemusterter Jacke und olivgrünem Faltenrock",
  crop: "03-brown-cropped-jacket-river.jpg",
  cropAlt: "Kurzjacke in Braun am Wasser, weiter Bildausschnitt",
} as const;
