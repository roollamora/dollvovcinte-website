import { media } from "@/lib/media";

export type Category =
  | "Maentel"
  | "Jacken"
  | "Strick"
  | "Schals"
  | "Roecke"
  | "Hosen";

export type Colour =
  | "Schwarz"
  | "Grau"
  | "Braun"
  | "Creme"
  | "Oliv"
  | "Bordeaux";

export type Size = "34" | "36" | "38" | "40" | "42";

export type Product = {
  slug: string;
  name: string;
  priceEur: number;
  category: Category;
  colour: Colour;
  sizes: Size[];
  soldOut: Size[];
  fabric: string;
  composition: string;
  care: string[];
  description: string;
  fit: string;
  images: string[];
  imageAlts: string[];
};

export const CATEGORY_LABEL: Record<Category, string> = {
  Maentel: "Mäntel",
  Jacken: "Jacken",
  Strick: "Strick",
  Schals: "Schals",
  Roecke: "Röcke",
  Hosen: "Hosen",
};

export const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];
export const COLOURS: Colour[] = [
  "Schwarz",
  "Grau",
  "Braun",
  "Creme",
  "Oliv",
  "Bordeaux",
];
export const SIZES: Size[] = ["34", "36", "38", "40", "42"];

export const products: Product[] = [
  {
    slug: "mantel-no-01",
    name: "Mantel No. 01",
    priceEur: 1890,
    category: "Maentel",
    colour: "Braun",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["42"],
    fabric: "Gewalkte Wolle",
    composition: "80 % Schurwolle, 20 % Polyamid",
    care: [
      "Nicht waschen",
      "Chemisch reinigen",
      "Nicht im Trockner trocknen",
      "Kühl bügeln",
    ],
    description:
      "Gerader Mantel mit weitem Revers und verdeckter Knopfleiste. Der Stoff fällt schwer und hält die Form.",
    fit: "Das Model ist 176 cm groß und trägt Größe 36.",
    images: [
      "04-brown-jacket-olive-skirt-portrait.jpg",
      "05-brown-jacket-olive-skirt-jetty.jpg",
      "06-olive-pleated-skirt-motion.jpg",
    ],
    imageAlts: [
      "Mantel No. 01, Frontalansicht",
      "Mantel No. 01, ganze Figur",
      "Mantel No. 01 in Bewegung",
    ],
  },
  {
    slug: "jacke-no-02",
    name: "Jacke No. 02",
    priceEur: 1290,
    category: "Jacken",
    colour: "Braun",
    sizes: ["34", "36", "38", "40"],
    soldOut: [],
    fabric: "Bouclé aus Wolle",
    composition: "70 % Schurwolle, 30 % Alpaka",
    care: [
      "Nicht waschen",
      "Chemisch reinigen",
      "Liegend trocknen",
      "Nicht bügeln",
    ],
    description:
      "Kurze Jacke mit hohem Stehkragen. Der Bouclé ist dicht gewebt und bleibt trotzdem weich.",
    fit: "Das Model ist 178 cm groß und trägt Größe 38.",
    images: [
      "03-brown-cropped-jacket-river.jpg",
      "04-brown-jacket-olive-skirt-portrait.jpg",
      "01-duo-cream-and-grey-jetty.jpg",
    ],
    imageAlts: [
      "Jacke No. 02, weiter Ausschnitt",
      "Jacke No. 02, Kragen und Schulter",
      "Jacke No. 02 im Look",
    ],
  },
  {
    slug: "pullover-no-03",
    name: "Pullover No. 03",
    priceEur: 690,
    category: "Strick",
    colour: "Grau",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["34"],
    fabric: "Feinstrick aus Merino",
    composition: "100 % Merinowolle",
    care: [
      "Handwäsche, kalt",
      "Nicht wringen",
      "Liegend trocknen",
      "Kühl bügeln",
    ],
    description:
      "Kurz geschnittener Pullover mit weitem Ärmel. Der Merino liegt nah am Körper, ohne zu spannen.",
    fit: "Das Model ist 174 cm groß und trägt Größe 36.",
    images: [
      "08-grey-cropped-sweater-scarf.jpg",
      "01-duo-cream-and-grey-jetty.jpg",
      "07-grey-jacket-red-leather-skirt.jpg",
    ],
    imageAlts: [
      "Pullover No. 03, ganze Figur",
      "Pullover No. 03 mit Rollkragen",
      "Pullover No. 03, Stoffnahaufnahme",
    ],
  },
  {
    slug: "schal-no-04",
    name: "Schal No. 04",
    priceEur: 320,
    category: "Schals",
    colour: "Bordeaux",
    sizes: ["38"],
    soldOut: [],
    fabric: "Fischgrat aus Wolle",
    composition: "100 % Schurwolle",
    care: [
      "Nicht waschen",
      "Chemisch reinigen",
      "Liegend trocknen",
      "Nicht bügeln",
    ],
    description:
      "Breiter Schal mit Fischgrat und Fransenkante. Eine Größe, lang genug zum Wickeln.",
    fit: "Länge 210 cm, Breite 70 cm.",
    images: [
      "02-herringbone-scarf-closeup.jpg",
      "09-herringbone-scarf-cap-river.jpg",
      "08-grey-cropped-sweater-scarf.jpg",
    ],
    imageAlts: [
      "Schal No. 04, Nahaufnahme des Fischgrats",
      "Schal No. 04, getragen",
      "Schal No. 04, locker gelegt",
    ],
  },
  {
    slug: "rock-no-05",
    name: "Rock No. 05",
    priceEur: 780,
    category: "Roecke",
    colour: "Oliv",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    fabric: "Plissee aus Woll-Mix",
    composition: "65 % Schurwolle, 35 % Viskose",
    care: [
      "Nicht waschen",
      "Chemisch reinigen",
      "Hängend trocknen",
      "Dampf, kein Bügeleisen auf die Falten",
    ],
    description:
      "Faltenrock in Midi-Länge. Die Plissees sind fest gepresst und öffnen sich in der Bewegung.",
    fit: "Das Model ist 176 cm groß und trägt Größe 36.",
    images: [
      "06-olive-pleated-skirt-motion.jpg",
      "05-brown-jacket-olive-skirt-jetty.jpg",
      "04-brown-jacket-olive-skirt-portrait.jpg",
    ],
    imageAlts: [
      "Rock No. 05 in Bewegung",
      "Rock No. 05, ganze Figur",
      "Rock No. 05, Faltenwurf",
    ],
  },
  {
    slug: "hose-no-06",
    name: "Hose No. 06",
    priceEur: 640,
    category: "Hosen",
    colour: "Schwarz",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["40"],
    fabric: "Schwerer Baumwoll-Twill",
    composition: "98 % Baumwolle, 2 % Elasthan",
    care: [
      "Maschinenwäsche 30 °C",
      "Nicht bleichen",
      "Trommeltrocknen schonend",
      "Warm bügeln",
    ],
    description:
      "Weite Hose mit hohem Bund. Der Twill fällt gerade und bleibt blickdicht.",
    fit: "Das Model ist 177 cm groß und trägt Größe 36.",
    images: [
      "01-duo-cream-and-grey-jetty.jpg",
      "08-grey-cropped-sweater-scarf.jpg",
      "10-herringbone-shawl-arms-raised.jpg",
    ],
    imageAlts: [
      "Hose No. 06, ganze Figur",
      "Hose No. 06, Beinweite",
      "Hose No. 06 im Look",
    ],
  },
  {
    slug: "jacke-no-07",
    name: "Jacke No. 07",
    priceEur: 980,
    category: "Jacken",
    colour: "Grau",
    sizes: ["34", "36", "38", "40"],
    soldOut: [],
    fabric: "Gewaschener Baumwoll-Canvas",
    composition: "100 % Baumwolle",
    care: [
      "Maschinenwäsche 30 °C",
      "Nicht bleichen",
      "Hängend trocknen",
      "Warm bügeln",
    ],
    description:
      "Leichte Jacke mit Reißverschluss und überschnittener Schulter. Ungefüttert, für Übergangstage.",
    fit: "Das Model ist 175 cm groß und trägt Größe 36.",
    images: [
      "07-grey-jacket-red-leather-skirt.jpg",
      "01-duo-cream-and-grey-jetty.jpg",
      "08-grey-cropped-sweater-scarf.jpg",
    ],
    imageAlts: [
      "Jacke No. 07, Frontalansicht",
      "Jacke No. 07, Schulterlinie",
      "Jacke No. 07, Stoff",
    ],
  },
  {
    slug: "pullover-no-08",
    name: "Pullover No. 08",
    priceEur: 740,
    category: "Strick",
    colour: "Creme",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    fabric: "Grobstrick aus Wolle",
    composition: "90 % Schurwolle, 10 % Kaschmir",
    care: [
      "Handwäsche, kalt",
      "Nicht wringen",
      "Liegend trocknen",
      "Nicht aufhängen",
    ],
    description:
      "Weiter Pullover mit hohem Kragen. Der Grobstrick hält warm, ohne steif zu wirken.",
    fit: "Das Model ist 176 cm groß und trägt Größe 38.",
    images: [
      "01-duo-cream-and-grey-jetty.jpg",
      "08-grey-cropped-sweater-scarf.jpg",
      "05-brown-jacket-olive-skirt-jetty.jpg",
    ],
    imageAlts: [
      "Pullover No. 08, ganze Figur",
      "Pullover No. 08, Kragen",
      "Pullover No. 08 im Look",
    ],
  },
  {
    slug: "schal-no-09",
    name: "Schal No. 09",
    priceEur: 280,
    category: "Schals",
    colour: "Grau",
    sizes: ["38"],
    soldOut: [],
    fabric: "Karo aus Wolle",
    composition: "100 % Schurwolle",
    care: [
      "Nicht waschen",
      "Chemisch reinigen",
      "Liegend trocknen",
      "Nicht bügeln",
    ],
    description:
      "Schmalerer Schal mit kleinem Karo. Eine Größe, zum zweimal Umschlingen.",
    fit: "Länge 180 cm, Breite 40 cm.",
    images: [
      "08-grey-cropped-sweater-scarf.jpg",
      "09-herringbone-scarf-cap-river.jpg",
      "02-herringbone-scarf-closeup.jpg",
    ],
    imageAlts: [
      "Schal No. 09, getragen",
      "Schal No. 09, Nahaufnahme",
      "Schal No. 09, Gewebe",
    ],
  },
];

export function formatPrice(eur: number): string {
  return `${new Intl.NumberFormat("de-DE").format(eur)} €`;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productSrc(file: string): string {
  return media(file);
}

export function relatedProducts(slug: string, limit = 3): Product[] {
  const current = getProduct(slug);
  if (!current) return products.slice(0, limit);
  const same = products.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const rest = products.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );
  return [...same, ...rest].slice(0, limit);
}
