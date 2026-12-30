/**
 * ZENTRALE BILD-KONFIGURATION – die einzige Stelle, an der Fotos eingetragen werden.
 *
 * - Dateien liegen in `public/images/…` (Pfad hier ohne `public`).
 * - `position` = CSS object-position (Fokuspunkt beim Zuschneiden), z. B. "50% 20%" hält Gesichter im Bild.
 * - Fehlt ein Eintrag (oder ist `src` null), rendert <Visual> einen gestalteten Platzhalter.
 * - Neue Fotos: Datei ablegen, Eintrag in `shoot` anlegen, in `siteImages` bzw. `productPhotos` referenzieren.
 */

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, Standard "50% 50%" */
  position?: string;
}

export interface SiteImage {
  src: string | null;
  alt: string;
  width?: number;
  height?: number;
  position?: string;
}

const DIR = "/images/photoshoot";

/** DVCT-Fotoshooting, Winter am Fluss (Rohdaten von Roulla, Bild 10 rechts/unten beschnitten). */
const shoot = {
  duo: { src: `${DIR}/01-duo-cream-and-grey-jetty.jpg`, width: 861, height: 1024 },
  scarfClose: { src: `${DIR}/02-herringbone-scarf-closeup.jpg`, width: 1024, height: 768 },
  jacketRiver: { src: `${DIR}/03-brown-cropped-jacket-river.jpg`, width: 1024, height: 767 },
  jacketSkirtPortrait: { src: `${DIR}/04-brown-jacket-olive-skirt-portrait.jpg`, width: 768, height: 1024 },
  jacketSkirtJetty: { src: `${DIR}/05-brown-jacket-olive-skirt-jetty.jpg`, width: 768, height: 1024 },
  skirtMotion: { src: `${DIR}/06-olive-pleated-skirt-motion.jpg`, width: 768, height: 1024 },
  leather: { src: `${DIR}/07-grey-jacket-red-leather-skirt.jpg`, width: 768, height: 1024 },
  greySweater: { src: `${DIR}/08-grey-cropped-sweater-scarf.jpg`, width: 768, height: 1024 },
  scarfCap: { src: `${DIR}/09-herringbone-scarf-cap-river.jpg`, width: 1024, height: 768 },
  shawl: { src: `${DIR}/10-herringbone-shawl-arms-raised.jpg`, width: 736, height: 906 },
} as const;

type ShotKey = keyof typeof shoot;

function photo(key: ShotKey, alt: string, position = "50% 50%"): Photo {
  return { ...shoot[key], alt, position };
}

export const siteImages = {
  hero: photo(
    "duo",
    "Zwei Models auf einem Holzsteg am Fluss: links ein grauer, kurzer Wollpullover mit schwarzer weiter Hose, rechts ein cremefarbenes Wolloberteil mit hohem Kragen und passender Hose",
    "55% 25%",
  ),
  material: photo(
    "skirtMotion",
    "Olivgrüner Plisseerock aus Seide in Bewegung, kombiniert mit einer braunen Kurzjacke aus Wolle, auf einem Steg am Fluss",
    "40% 35%",
  ),
  fabric: photo("scarfClose", "Nahaufnahme des bordeaux-rosa Schals mit Fischgratmuster, hoch um den Hals gelegt", "40% 60%"),
  lookbookWide: photo(
    "scarfCap",
    "Bordeaux-rosa Fischgratschal, mit beiden Händen bis zum Kinn hochgezogen, im Hintergrund Fluss und Brücke",
    "30% 40%",
  ),
  lookbookTall: photo(
    "jacketSkirtJetty",
    "Braune Kurzjacke aus Wolle mit Leopardenmuster und olivgrüner Plisseerock, ganze Figur auf einem Holzsteg",
    "45% 40%",
  ),
  lookbookLeather: photo(
    "leather",
    "Hellgraue Lederjacke offen über schwarzem Top, dazu roter Lederrock mit breitem Gürtel",
    "50% 30%",
  ),
  categoryJackets: photo(
    "jacketRiver",
    "Braune, kurz geschnittene Wolljacke mit hochgestelltem Kragen vor einem winterlichen Fluss",
    "62% 40%",
  ),
  categoryTops: photo("greySweater", "Grauer, kurzer Wollpullover mit Stehkragen und Reißverschluss", "50% 30%"),
  categoryAccessories: photo(
    "shawl",
    "Bordeaux-rosa Fischgrattuch mit langen Fransen, über Schulter und Arm drapiert",
    "50% 40%",
  ),
} satisfies Record<string, SiteImage>;
