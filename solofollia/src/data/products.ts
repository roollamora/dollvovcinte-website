/**
 * Placeholder catalogue for dollvovcinte (DVCT).
 *
 * Replace the entries below with the real collection. Prices are gross amounts
 * in euro cents, including 19 % German VAT. `images` lists files placed in
 * `public/images/products/` (e.g. "alborz-1.jpg"); while it is empty, a neutral
 * placeholder is rendered instead.
 *
 * Fibre names must follow Regulation (EU) No 1007/2011 (Annex I) and the
 * percentages of every part must add up to 100.
 */

export type CategorySlug = "maentel" | "kleider" | "hemden-blusen" | "hosen" | "strick" | "roecke";

export type Silhouette = "coat" | "dress" | "shirt" | "trousers" | "knit" | "skirt";

export interface FibrePart {
  /** e.g. "Oberstoff", "Futter" – omit for single-part garments */
  part?: string;
  fibres: { name: string; percent: number }[];
}

export interface Product {
  slug: string;
  name: string;
  /** short descriptor shown under the name, e.g. "Langer Mantel aus Schurwolle" */
  type: string;
  category: CategorySlug;
  silhouette: Silhouette;
  priceCents: number;
  colour: { name: string; hex: string };
  sizes: string[];
  soldOutSizes?: string[];
  composition: FibrePart[];
  care: string[];
  description: string;
  details: string[];
  madeIn: string;
  images: string[];
  isNew?: boolean;
  /** ISO date, used for "Neuheiten" sorting */
  addedAt: string;
}

export const categories: { slug: CategorySlug; label: string }[] = [
  { slug: "maentel", label: "Mäntel" },
  { slug: "kleider", label: "Kleider" },
  { slug: "hemden-blusen", label: "Hemden & Blusen" },
  { slug: "hosen", label: "Hosen" },
  { slug: "strick", label: "Strick" },
  { slug: "roecke", label: "Röcke" },
];

export const sizeOrder = ["XS", "S", "M", "L", "XL"];

const ALL_SIZES = [...sizeOrder];

const CARE_WOOL = [
  "Nur chemische Reinigung",
  "Nicht bleichen",
  "Nicht im Trockner trocknen",
  "Bügeln bei niedriger Temperatur (max. 110 °C)",
];

const CARE_SILK = [
  "Handwäsche kalt (max. 30 °C)",
  "Nicht bleichen",
  "Nicht im Trockner trocknen",
  "Bügeln bei niedriger Temperatur, auf links",
];

const CARE_COTTON_LINEN = [
  "Maschinenwäsche 30 °C, Schonwaschgang",
  "Nicht bleichen",
  "Nicht im Trockner trocknen",
  "Bügeln bei mittlerer Temperatur (max. 150 °C)",
];

export const products: Product[] = [
  {
    slug: "mantel-alborz",
    name: "Alborz",
    type: "Langer Mantel aus Schurwolle und Kaschmir",
    category: "maentel",
    silhouette: "coat",
    priceCents: 129000,
    colour: { name: "Kamel", hex: "#b89a74" },
    sizes: ALL_SIZES,
    soldOutSizes: ["XS"],
    composition: [
      { part: "Oberstoff", fibres: [{ name: "Schurwolle", percent: 80 }, { name: "Kaschmir", percent: 20 }] },
      { part: "Futter", fibres: [{ name: "Cupro", percent: 100 }] },
    ],
    care: CARE_WOOL,
    description:
      "Ein ruhiger, knöchellanger Mantel mit tief angesetzten Schultern und verdeckter Knopfleiste. Das dichte Doubleface-Tuch wird in Teheran gewebt und von Hand eingefasst.",
    details: ["Verdeckte Knopfleiste", "Eingesetzte Seitentaschen", "Rückenschlitz", "Lockere Passform"],
    madeIn: "Iran",
    images: [],
    isNew: true,
    addedAt: "2026-11-20",
  },
  {
    slug: "kleid-shirin",
    name: "Shirin",
    type: "Säulenkleid aus Seidencrêpe",
    category: "kleider",
    silhouette: "dress",
    priceCents: 89000,
    colour: { name: "Elfenbein", hex: "#ece4d4" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Seide", percent: 100 }] }],
    care: CARE_SILK,
    description:
      "Schmal fallendes Kleid mit Bateau-Ausschnitt und langen Ärmeln. Der schwere Crêpe aus Seide bewegt sich ruhig und liegt kühl auf der Haut.",
    details: ["Bateau-Ausschnitt", "Verdeckter Reißverschluss im Rücken", "Bodenlang", "Gerade Passform"],
    madeIn: "Iran",
    images: [],
    isNew: true,
    addedAt: "2026-11-18",
  },
  {
    slug: "hemd-tabriz",
    name: "Tabriz",
    type: "Weites Hemd aus Baumwollpopeline",
    category: "hemden-blusen",
    silhouette: "shirt",
    priceCents: 39000,
    colour: { name: "Weiß", hex: "#f3f1ec" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Baumwolle", percent: 100 }] }],
    care: CARE_COTTON_LINEN,
    description:
      "Ein großzügig geschnittenes Hemd mit verlängertem Rücken und Stehkragen. Die dichte Popeline wird nach jedem Waschen weicher.",
    details: ["Stehkragen", "Perlmuttknöpfe", "Verlängerter Rücken", "Oversized"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-10-02",
  },
  {
    slug: "hose-kavir",
    name: "Kavir",
    type: "Bundfaltenhose aus Wollgabardine",
    category: "hosen",
    silhouette: "trousers",
    priceCents: 49000,
    colour: { name: "Sand", hex: "#cfc0a5" },
    sizes: ALL_SIZES,
    soldOutSizes: ["XL"],
    composition: [{ fibres: [{ name: "Schurwolle", percent: 100 }] }],
    care: CARE_WOOL,
    description:
      "Hoch geschnittene Hose mit doppelten Bundfalten und weitem, geradem Bein. Benannt nach der großen Salzwüste, in deren Farbton sie gefärbt ist.",
    details: ["Hoher Bund", "Doppelte Bundfalten", "Gerades, weites Bein", "Paspeltaschen hinten"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-09-15",
  },
  {
    slug: "pullover-zagros",
    name: "Zagros",
    type: "Rundhalspullover aus Kaschmir",
    category: "strick",
    silhouette: "knit",
    priceCents: 69000,
    colour: { name: "Haferflocke", hex: "#d9cdb8" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Kaschmir", percent: 100 }] }],
    care: [
      "Handwäsche kalt (max. 30 °C)",
      "Nicht bleichen",
      "Liegend trocknen",
      "Nicht im Trockner trocknen",
    ],
    description:
      "Locker gestrickter Pullover aus mongolischem Kaschmir, in einer kleinen Strickerei in Mashhad gefertigt. Weich, leicht und ohne sichtbare Nähte an den Schultern.",
    details: ["Rundhalsausschnitt", "Fully-fashioned gestrickt", "Gerippte Bündchen", "Entspannte Passform"],
    madeIn: "Iran",
    images: [],
    isNew: true,
    addedAt: "2026-11-25",
  },
  {
    slug: "rock-golestan",
    name: "Golestan",
    type: "Midirock aus Leinen und Seide",
    category: "roecke",
    silhouette: "skirt",
    priceCents: 42000,
    colour: { name: "Oliv", hex: "#8a8566" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Leinen", percent: 70 }, { name: "Seide", percent: 30 }] }],
    care: CARE_SILK,
    description:
      "Leicht ausgestellter Midirock mit breitem, flachem Bund. Die matte Leinen-Seide-Mischung fällt weich und knittert nur wenig.",
    details: ["Flacher Bund", "Seitlicher Reißverschluss", "Wadenlang", "A-Linie"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-08-28",
  },
  {
    slug: "bluse-yazd",
    name: "Yazd",
    type: "Bluse aus Seidenhabotai",
    category: "hemden-blusen",
    silhouette: "shirt",
    priceCents: 52000,
    colour: { name: "Tabak", hex: "#8b6a4f" },
    sizes: ALL_SIZES,
    soldOutSizes: ["S"],
    composition: [{ fibres: [{ name: "Seide", percent: 100 }] }],
    care: CARE_SILK,
    description:
      "Fließende Bluse mit tiefem V und gebundenem Kragen. Die Farbe erinnert an die Lehmmauern der Wüstenstadt Yazd.",
    details: ["Bindekragen", "Verdeckte Knopfleiste", "Lange Ärmel mit Manschetten", "Lockere Passform"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-10-20",
  },
  {
    slug: "mantel-dena",
    name: "Dena",
    type: "Kurzer Mantel aus Wollbouclé",
    category: "maentel",
    silhouette: "coat",
    priceCents: 98000,
    colour: { name: "Schiefer", hex: "#5f6061" },
    sizes: ALL_SIZES,
    composition: [
      { part: "Oberstoff", fibres: [{ name: "Wolle", percent: 75 }, { name: "Polyamid", percent: 25 }] },
      { part: "Futter", fibres: [{ name: "Viskose", percent: 100 }] },
    ],
    care: CARE_WOOL,
    description:
      "Hüftlanger, kastiger Mantel aus strukturiertem Bouclé mit kragenlosem Ausschnitt. Ein ruhiges Stück für die Übergangszeit.",
    details: ["Kragenlos", "Druckknöpfe verdeckt", "Aufgesetzte Taschen", "Kastenform"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-09-30",
  },
  {
    slug: "strickjacke-sahand",
    name: "Sahand",
    type: "Strickjacke aus Merinowolle",
    category: "strick",
    silhouette: "knit",
    priceCents: 46000,
    colour: { name: "Schwarz", hex: "#22201d" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Schurwolle", percent: 100 }] }],
    care: [
      "Handwäsche kalt (max. 30 °C)",
      "Nicht bleichen",
      "Liegend trocknen",
      "Bügeln bei niedriger Temperatur",
    ],
    description:
      "Lange Strickjacke mit V-Ausschnitt und Hornknöpfen, fein gestrickt aus extrafeiner Merinowolle.",
    details: ["V-Ausschnitt", "Hornknöpfe", "Zwei Taschen", "Hüftlang"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-10-11",
  },
  {
    slug: "kleid-laleh",
    name: "Laleh",
    type: "Hemdblusenkleid aus Baumwolle und Seide",
    category: "kleider",
    silhouette: "dress",
    priceCents: 64000,
    colour: { name: "Sand", hex: "#cfc0a5" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Baumwolle", percent: 60 }, { name: "Seide", percent: 40 }] }],
    care: CARE_SILK,
    description:
      "Langes Hemdblusenkleid mit Gürtel aus Eigenstoff. Die Baumwoll-Seide-Mischung hat einen sanften, trockenen Glanz.",
    details: ["Durchgehende Knopfleiste", "Gürtel aus Eigenstoff", "Seitentaschen", "Wadenlang"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-09-05",
  },
  {
    slug: "hose-kashan",
    name: "Kashan",
    type: "Weite Hose aus Leinen",
    category: "hosen",
    silhouette: "trousers",
    priceCents: 36000,
    colour: { name: "Ecru", hex: "#e6dccb" },
    sizes: ALL_SIZES,
    composition: [{ fibres: [{ name: "Leinen", percent: 100 }] }],
    care: CARE_COTTON_LINEN,
    description:
      "Weite Hose mit elastischem Rückenbund und Kordelzug. Das schwere, stückgefärbte Leinen wird mit der Zeit weicher.",
    details: ["Elastischer Rückenbund", "Kordelzug", "Seitentaschen", "Weites Bein"],
    madeIn: "Iran",
    images: [],
    addedAt: "2026-07-14",
  },
  {
    slug: "rock-anahita",
    name: "Anahita",
    type: "Wickelrock aus Wollkrepp",
    category: "roecke",
    silhouette: "skirt",
    priceCents: 48000,
    colour: { name: "Schwarz", hex: "#22201d" },
    sizes: ALL_SIZES,
    soldOutSizes: ["M"],
    composition: [
      { part: "Oberstoff", fibres: [{ name: "Wolle", percent: 96 }, { name: "Elasthan", percent: 4 }] },
      { part: "Futter", fibres: [{ name: "Cupro", percent: 100 }] },
    ],
    care: CARE_WOOL,
    description:
      "Langer Wickelrock mit asymmetrischem Saum und innenliegender Bindung. Klar, schlicht und das ganze Jahr tragbar.",
    details: ["Wickeloptik", "Innenliegende Bindung", "Asymmetrischer Saum", "Knöchellang"],
    madeIn: "Iran",
    images: [],
    isNew: true,
    addedAt: "2026-12-01",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(slug: CategorySlug): string {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}

/** Largest fibre of the main part – used for the fibre filter. */
export function mainFibre(p: Product): string {
  const fibres = p.composition[0].fibres;
  return [...fibres].sort((a, b) => b.percent - a.percent)[0].name;
}
