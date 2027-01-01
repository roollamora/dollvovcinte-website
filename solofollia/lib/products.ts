import { images } from "./images";

export const categories = [
  "Alle",
  "Jacken",
  "Oberteile",
  "Röcke",
  "Accessoires",
] as const;

export const sizes = ["Alle", "34", "36", "38", "40", "42", "One Size"] as const;

export const colours = [
  "Alle",
  "Creme",
  "Grau",
  "Oliv",
  "Braun",
  "Bordeaux",
] as const;

export type Category = Exclude<(typeof categories)[number], "Alle">;
export type Size = Exclude<(typeof sizes)[number], "Alle">;
export type Colour = Exclude<(typeof colours)[number], "Alle">;

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  colour: Colour;
  sizes: Size[];
  soldOut: Size[];
  fibre: string;
  care: string;
  fit: string;
  model: string;
  sku: string;
  description: string;
  gallery: { src: string; alt: string }[];
};

export const products: Product[] = [
  {
    slug: "pullover-no-01",
    name: "Pullover No. 01",
    price: 490,
    category: "Oberteile",
    colour: "Creme",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["42"],
    fibre: "70 % Wolle, 30 % Kaschmir",
    care: "Handwäsche kalt. Liegend trocknen. Nicht wringen.",
    fit: "Locker, verkürzt.",
    model: "Das Modell ist 178 cm groß und trägt Größe 36.",
    sku: "DVCT-P01",
    description:
      "Schwerer Strick mit weitem Stehkragen und überschnittener Schulter. Die Fläche bleibt ruhig, der Schnitt trägt das Stück.",
    gallery: [
      { src: images.duoJetty, alt: "Pullover No. 01 in Creme, getragen am Wasser" },
      { src: images.greySweater, alt: "Pullover No. 01, Seitenansicht des Schnitts" },
    ],
  },
  {
    slug: "schal-no-02",
    name: "Schal No. 02",
    price: 290,
    category: "Accessoires",
    colour: "Bordeaux",
    sizes: ["One Size"],
    soldOut: [],
    fibre: "100 % Wolle",
    care: "Nicht waschen. Lüften. Bei Bedarf chemisch reinigen.",
    fit: "Länge 180 cm, Breite 42 cm.",
    model: "Das Modell ist 176 cm groß.",
    sku: "DVCT-S02",
    description:
      "Fischgrat in Bordeaux und Creme, mit kurzer Franse. Als Schal oder locker über der Schulter getragen.",
    gallery: [
      { src: images.scarfCloseup, alt: "Schal No. 02 in Bordeaux, Nahaufnahme des Fischgrats" },
      { src: images.scarfCap, alt: "Schal No. 02, um den Hals gelegt" },
      { src: images.shawlRaised, alt: "Schal No. 02, weit über die Schulter gelegt" },
    ],
  },
  {
    slug: "jacke-no-03",
    name: "Jacke No. 03",
    price: 1290,
    category: "Jacken",
    colour: "Braun",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["34"],
    fibre: "80 % Wolle, 20 % Polyamid",
    care: "Nicht waschen. Chemisch reinigen. Auf Formbügel lagern.",
    fit: "Verkürzt, weiter Ärmel.",
    model: "Das Modell ist 178 cm groß und trägt Größe 36.",
    sku: "DVCT-J03",
    description:
      "Kurze Jacke mit Stehkragen und verdecktem Reißverschluss. Der Stoff ist dicht und matt, die Silhouette bleibt klar.",
    gallery: [
      { src: images.brownJacketRiver, alt: "Jacke No. 03 in Braun, Frontalansicht" },
      { src: images.olivePortrait, alt: "Jacke No. 03, getragen über einem Rollkragen" },
      { src: images.oliveJetty, alt: "Jacke No. 03, Ganzkörperansicht" },
    ],
  },
  {
    slug: "rock-no-04",
    name: "Rock No. 04",
    price: 640,
    category: "Röcke",
    colour: "Oliv",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    fibre: "100 % Seide",
    care: "Nicht waschen. Chemisch reinigen. Kühl bügeln.",
    fit: "Midi, weite Falte.",
    model: "Das Modell ist 178 cm groß und trägt Größe 36.",
    sku: "DVCT-R04",
    description:
      "Plisseerock in Oliv mit festem Bund. Die Falte fällt schwer und bleibt in Bewegung lesbar.",
    gallery: [
      { src: images.oliveMotion, alt: "Rock No. 04 in Oliv, in Bewegung" },
      { src: images.olivePortrait, alt: "Rock No. 04, Frontalansicht" },
      { src: images.oliveJetty, alt: "Rock No. 04, Ganzkörperansicht am Steg" },
    ],
  },
  {
    slug: "jacke-no-05",
    name: "Jacke No. 05",
    price: 780,
    category: "Jacken",
    colour: "Grau",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["40"],
    fibre: "65 % Baumwolle, 35 % Polyester",
    care: "Schonwaschgang 30 °C. Nicht in den Trockner. Kühl bügeln.",
    fit: "Gerade, hüftlang.",
    model: "Das Modell ist 174 cm groß und trägt Größe 36.",
    sku: "DVCT-J05",
    description:
      "Leichte Jacke in hellem Grau mit Reißverschluss und klarem Revers. Ungefüttert, für Übergangstage.",
    gallery: [
      { src: images.greyJacketRed, alt: "Jacke No. 05 in Grau, Frontalansicht" },
    ],
  },
  {
    slug: "pullover-no-07",
    name: "Pullover No. 07",
    price: 460,
    category: "Oberteile",
    colour: "Grau",
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    fibre: "90 % Wolle, 10 % Kaschmir",
    care: "Handwäsche kalt. Liegend trocknen.",
    fit: "Verkürzt, weiter Arm.",
    model: "Das Modell ist 176 cm groß und trägt Größe 36.",
    sku: "DVCT-P07",
    description:
      "Kurzer Rollkragenpullover in Grau. Der Bund sitzt knapp unter der Taille, der Arm fällt weit.",
    gallery: [
      { src: images.greySweater, alt: "Pullover No. 07 in Grau, Frontalansicht" },
      { src: images.duoJetty, alt: "Pullover No. 07, getragen am Wasser" },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export const colourSwatch: Record<Colour, string> = {
  Creme: "#E7E2D8",
  Grau: "#8B8F93",
  Oliv: "#5C6644",
  Braun: "#6B4A36",
  Bordeaux: "#6E3040",
};
