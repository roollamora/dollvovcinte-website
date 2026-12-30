/**
 * PLACEHOLDER PRODUCT CATALOGUE
 * -----------------------------------------------------------------------------
 * Every product, price and composition below is invented sample data.
 * Replace this file with the real DVCT line sheet before launch. Fibre
 * percentages must come from the supplier's lab report / mill certificate
 * (EU Textile Regulation 1007/2011) — never estimate them.
 *
 * Photos: put files into `public/images/products/` and set `src` on each image
 * (e.g. `src: "/images/products/mantel-zagros-1.jpg"`). Images without `src`
 * render the neutral SVG placeholder. See README → "Produkte & Fotos ersetzen".
 */

export type Category =
  | "maentel-jacken"
  | "kleider"
  | "hemden-blusen"
  | "hosen-roecke"
  | "strick";

export type Size = "XS" | "S" | "M" | "L" | "XL";

export type Fibre =
  | "Schurwolle"
  | "Kaschmir"
  | "Seide"
  | "Baumwolle"
  | "Leinen"
  | "Viskose"
  | "Elasthan"
  | "Polyester";

/** Silhouette used by the SVG placeholder until a real photo exists. */
export type Motif =
  | "coat"
  | "dress"
  | "shirt"
  | "trousers"
  | "knit"
  | "jacket"
  | "skirt"
  | "kaftan";

export type ProductImage = {
  /** Path under /public, e.g. "/images/products/mantel-zagros-1.jpg". */
  src?: string;
  alt: string;
  view: "front" | "back" | "detail";
};

export type FibreShare = { fibre: Fibre; percent: number };

export type Composition = {
  /** e.g. "Oberstoff", "Futter", "Wattierung" */
  part: string;
  fibres: FibreShare[];
};

export type Colour = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  /** Short editorial line shown under the name. */
  tagline: string;
  description: string;
  category: Category;
  /** Gross price in euro cents, incl. 19 % VAT. */
  price: number;
  colour: Colour;
  sizes: { size: Size; available: boolean }[];
  composition: Composition[];
  care: string[];
  motif: Motif;
  images: ProductImage[];
  details: string[];
  /** Article number as on invoice / packing list. */
  sku: string;
  isNew?: boolean;
};

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "maentel-jacken", label: "Mäntel & Jacken" },
  { id: "kleider", label: "Kleider" },
  { id: "hemden-blusen", label: "Hemden & Blusen" },
  { id: "hosen-roecke", label: "Hosen & Röcke" },
  { id: "strick", label: "Strick" },
];

export const SIZES: Size[] = ["XS", "S", "M", "L", "XL"];

export const ORIGIN = "Hergestellt im Iran";
export const LABEL = "dollvovcinte";
export const LABEL_SHORT = "DVCT";

const allSizes = (soldOut: Size[] = []) =>
  SIZES.map((size) => ({ size, available: !soldOut.includes(size) }));

/**
 * Placeholder image set. Once photos exist, replace a call such as
 * `images("Mantel Zagros")` with an explicit list:
 *   [{ src: "/images/products/mantel-zagros-1.jpg", alt: "…", view: "front" }, …]
 */
const images = (name: string, hasBack = true): ProductImage[] => [
  { alt: `${name}, Vorderansicht`, view: "front" },
  ...(hasBack ? [{ alt: `${name}, Rückansicht`, view: "back" as const }] : []),
  { alt: `${name}, Detail des Stoffs`, view: "detail" },
];

export const products: Product[] = [
  {
    slug: "mantel-zagros",
    name: "Mantel Zagros",
    tagline: "Langer Wickelmantel aus doppelt gewebter Wolle",
    description:
      "Ein Mantel wie eine Gebirgskette: klare Schulter, tiefe Wickelfront, ein Gürtel aus demselben Tuch. In Teheran zugeschnitten und von Hand fertig genäht.",
    category: "maentel-jacken",
    price: 129000,
    colour: { name: "Ochsenblut", hex: "#5a1a20" },
    sizes: allSizes(["XS"]),
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Schurwolle", percent: 100 }] },
      { part: "Futter", fibres: [{ fibre: "Viskose", percent: 100 }] },
    ],
    care: [
      "Nicht waschen",
      "Professionelle Reinigung (P)",
      "Nicht bleichen",
      "Bügeln bei niedriger Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "coat",
    images: images("Mantel Zagros"),
    details: ["Wickelform mit Bindegürtel", "Handgenähte Revers", "Länge ca. 118 cm (Gr. M)"],
    sku: "DVCT-FW26-001",
    isNew: true,
  },
  {
    slug: "kleid-shirin",
    name: "Kleid Shirin",
    tagline: "Bodenlanges Säulenkleid aus Seidensatin",
    description:
      "Benannt nach der Heldin aus Nezamis Epos. Schräg geschnittener Seidensatin, der fließt wie Wasser, mit einem schmalen Kragen und verdeckter Knopfleiste im Rücken.",
    category: "kleider",
    price: 98000,
    colour: { name: "Safran", hex: "#c7852b" },
    sizes: allSizes(),
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] }],
    care: [
      "Nicht waschen",
      "Professionelle Reinigung (P)",
      "Nicht bleichen",
      "Bügeln bei niedriger Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "dress",
    images: images("Kleid Shirin"),
    details: ["Schrägschnitt", "Verdeckte Knopfleiste", "Länge ca. 142 cm (Gr. M)"],
    sku: "DVCT-FW26-002",
    isNew: true,
  },
  {
    slug: "hemd-tabriz",
    name: "Hemd Tabriz",
    tagline: "Übergroßes Hemd aus Baumwollpopeline",
    description:
      "Ein weites Hemd mit tief angesetzter Schulter und Perlmuttknöpfen. Die Teilungsnähte im Rücken zitieren das Raster eines Tabriz-Teppichs.",
    category: "hemden-blusen",
    price: 34000,
    colour: { name: "Ecru", hex: "#e9e0cc" },
    sizes: allSizes(),
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Baumwolle", percent: 100 }] }],
    care: [
      "Maschinenwäsche 30 °C, Schonwaschgang",
      "Nicht bleichen",
      "Bügeln bei mittlerer Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "shirt",
    images: images("Hemd Tabriz"),
    details: ["Perlmuttknöpfe", "Überschnittene Schulter", "Kentkragen"],
    sku: "DVCT-FW26-003",
  },
  {
    slug: "hose-kaveh",
    name: "Hose Kaveh",
    tagline: "Weite Bundfaltenhose mit hohem Bund",
    description:
      "Zwei tiefe Bundfalten, ein Bund, der in der Taille sitzt, und ein Bein, das beim Gehen nachschwingt. Aus einem dichten Wollgabardine.",
    category: "hosen-roecke",
    price: 52000,
    colour: { name: "Tinte", hex: "#1b1a1f" },
    sizes: allSizes(["XL"]),
    composition: [
      {
        part: "Oberstoff",
        fibres: [
          { fibre: "Schurwolle", percent: 98 },
          { fibre: "Elasthan", percent: 2 },
        ],
      },
      { part: "Taschenfutter", fibres: [{ fibre: "Baumwolle", percent: 100 }] },
    ],
    care: [
      "Nicht waschen",
      "Professionelle Reinigung (P)",
      "Nicht bleichen",
      "Bügeln bei mittlerer Temperatur",
    ],
    motif: "trousers",
    images: images("Hose Kaveh"),
    details: ["Zwei Bundfalten", "Seitliche Eingrifftaschen", "Innenbeinlänge ca. 82 cm"],
    sku: "DVCT-FW26-004",
  },
  {
    slug: "pullover-alborz",
    name: "Pullover Alborz",
    tagline: "Rippstrick mit Stehkragen aus Wolle und Kaschmir",
    description:
      "Ein schwerer, ruhiger Pullover im breiten Rippenmuster. Der hohe Kragen lässt sich falten oder stehen lassen — wie Schnee auf dem Alborz.",
    category: "strick",
    price: 69000,
    colour: { name: "Kamel", hex: "#a57c52" },
    sizes: allSizes(),
    composition: [
      {
        part: "Oberstoff",
        fibres: [
          { fibre: "Schurwolle", percent: 70 },
          { fibre: "Kaschmir", percent: 30 },
        ],
      },
    ],
    care: [
      "Handwäsche max. 30 °C",
      "Nicht bleichen",
      "Liegend trocknen",
      "Bügeln bei niedriger Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "knit",
    images: images("Pullover Alborz", false),
    details: ["Breites Rippenmuster", "Stehkragen", "Gewicht ca. 640 g"],
    sku: "DVCT-FW26-005",
    isNew: true,
  },
  {
    slug: "bluse-golnar",
    name: "Bluse Golnar",
    tagline: "Seidenbluse mit Schleifenkragen",
    description:
      "Golnar heißt Granatapfelblüte. Eine weiche Bluse aus Crêpe de Chine mit langen Bindebändern, die man schließt, offen trägt oder nach hinten wirft.",
    category: "hemden-blusen",
    price: 56000,
    colour: { name: "Granatapfel", hex: "#8e1f2c" },
    sizes: allSizes(["XS", "XL"]),
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] }],
    care: [
      "Handwäsche max. 30 °C",
      "Nicht bleichen",
      "Bügeln bei niedriger Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "shirt",
    images: images("Bluse Golnar"),
    details: ["Schleifenkragen", "Bündchen mit Knopf", "Crêpe de Chine"],
    sku: "DVCT-FW26-006",
  },
  {
    slug: "kleid-kashan",
    name: "Kleid Kashan",
    tagline: "Midikleid aus gewaschenem Leinen",
    description:
      "Ein weites, ärmelloses Kleid aus schwerem Leinen in Indigo. Seitliche Schlitze, tiefe Taschen und ein Schnitt, der sich jedem Körper anpasst.",
    category: "kleider",
    price: 64000,
    colour: { name: "Indigo", hex: "#273657" },
    sizes: allSizes(),
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Leinen", percent: 100 }] }],
    care: [
      "Maschinenwäsche 30 °C, Schonwaschgang",
      "Nicht bleichen",
      "Bügeln bei hoher Temperatur",
      "Nicht im Trockner trocknen",
    ],
    motif: "dress",
    images: images("Kleid Kashan"),
    details: ["Garment-washed", "Seitliche Schlitze", "Länge ca. 120 cm (Gr. M)"],
    sku: "DVCT-FW26-007",
  },
  {
    slug: "jacke-dena",
    name: "Jacke Dena",
    tagline: "Gesteppte Jacke mit Stehkragen",
    description:
      "Eine kurze, leichte Steppjacke mit Rautenmuster, inspiriert von den geometrischen Ziegeln persischer Kuppeln. Wendbar auf das schwarze Futter.",
    category: "maentel-jacken",
    price: 89000,
    colour: { name: "Tinte", hex: "#1b1a1f" },
    sizes: allSizes(),
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Baumwolle", percent: 100 }] },
      { part: "Futter", fibres: [{ fibre: "Seide", percent: 100 }] },
      { part: "Wattierung", fibres: [{ fibre: "Polyester", percent: 100 }] },
    ],
    care: [
      "Nicht waschen",
      "Professionelle Reinigung (P)",
      "Nicht bleichen",
      "Nicht bügeln",
    ],
    motif: "jacket",
    images: images("Jacke Dena"),
    details: ["Rautensteppung", "Wendbar", "Druckknöpfe aus Messing"],
    sku: "DVCT-FW26-008",
  },
  {
    slug: "rock-simin",
    name: "Rock Simin",
    tagline: "Plissierter Midirock",
    description:
      "Hunderte feine Falten, die bei jedem Schritt aufgehen. Ein Rock mit elastischem Innenbund, der sich ebenso zur Strickjacke wie zum Mantel trägt.",
    category: "hosen-roecke",
    price: 48000,
    colour: { name: "Creme", hex: "#efe6d3" },
    sizes: allSizes(["L"]),
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Viskose", percent: 100 }] },
      { part: "Futter", fibres: [{ fibre: "Seide", percent: 100 }] },
    ],
    care: [
      "Handwäsche max. 30 °C",
      "Nicht bleichen",
      "Nicht bügeln",
      "Nicht im Trockner trocknen",
    ],
    motif: "skirt",
    images: images("Rock Simin", false),
    details: ["Sonnenplissee", "Elastischer Innenbund", "Länge ca. 84 cm"],
    sku: "DVCT-FW26-009",
  },
  {
    slug: "kaftan-hafez",
    name: "Kaftan Hafez",
    tagline: "Bestickter Kaftan aus Leinen und Seide",
    description:
      "Ein Gewand für lange Abende. Die Stickerei am Halsausschnitt wird in einem kleinen Atelier in Isfahan von Hand gefertigt — jedes Stück ist ein wenig anders.",
    category: "kleider",
    price: 115000,
    colour: { name: "Zypresse", hex: "#2f4a3a" },
    sizes: allSizes(["XS"]),
    composition: [
      {
        part: "Oberstoff",
        fibres: [
          { fibre: "Leinen", percent: 55 },
          { fibre: "Seide", percent: 45 },
        ],
      },
      { part: "Stickgarn", fibres: [{ fibre: "Seide", percent: 100 }] },
    ],
    care: [
      "Nicht waschen",
      "Professionelle Reinigung (P)",
      "Nicht bleichen",
      "Bügeln bei mittlerer Temperatur von links",
    ],
    motif: "kaftan",
    images: images("Kaftan Hafez"),
    details: ["Handstickerei", "Seitenschlitze", "Länge ca. 140 cm (Gr. M)"],
    sku: "DVCT-FW26-010",
    isNew: true,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(id: Category) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export const ALL_COLOURS: Colour[] = Array.from(
  new Map(products.map((p) => [p.colour.name, p.colour])).values(),
);

export const ALL_FIBRES: Fibre[] = Array.from(
  new Set(products.flatMap((p) => p.composition[0].fibres.map((f) => f.fibre))),
).sort();
