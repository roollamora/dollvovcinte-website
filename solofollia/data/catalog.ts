/**
 * Placeholder catalogue and the single image-swap point.
 * Replace files in /public/images, then update IMAGES paths here.
 */

export const IMAGES = {
  duoJetty: "/images/01-duo-cream-and-grey-jetty.jpg",
  herringboneCloseup: "/images/02-herringbone-scarf-closeup.jpg",
  croppedJacketRiver: "/images/03-brown-cropped-jacket-river.jpg",
  olivePortrait: "/images/04-brown-jacket-olive-skirt-portrait.jpg",
  oliveJetty: "/images/05-brown-jacket-olive-skirt-jetty.jpg",
  oliveMotion: "/images/06-olive-pleated-skirt-motion.jpg",
  greyJacket: "/images/07-grey-jacket-red-leather-skirt.jpg",
  croppedSweater: "/images/08-grey-cropped-sweater-scarf.jpg",
  herringbonePortrait: "/images/09-herringbone-scarf-cap-river.jpg",
  shawlRaised: "/images/10-herringbone-shawl-arms-raised.jpg",
} as const;

export type Category =
  | "Mäntel"
  | "Jacken"
  | "Strick"
  | "Röcke"
  | "Hosen"
  | "Schals";

export type Colour =
  | "Grau"
  | "Creme"
  | "Braun"
  | "Olive"
  | "Bordeaux"
  | "Schwarz"
  | "Rot";

export type Size = "34" | "36" | "38" | "40" | "42" | "Einheitsgröße";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  category: Category;
  colour: Colour;
  colourHex: string;
  priceCents: number;
  fabric: string;
  silhouette: string;
  composition: string;
  care: string[];
  sizes: Size[];
  soldOut: Size[];
  images: ProductImage[];
  description: string;
};

export const CATEGORIES: Category[] = [
  "Mäntel",
  "Jacken",
  "Strick",
  "Röcke",
  "Hosen",
  "Schals",
];

export const SIZES: Size[] = ["34", "36", "38", "40", "42", "Einheitsgröße"];

export const COLOURS: Colour[] = [
  "Grau",
  "Creme",
  "Braun",
  "Olive",
  "Bordeaux",
  "Schwarz",
  "Rot",
];

export const products: Product[] = [
  {
    slug: "mantel-no-01",
    name: "Mantel No. 01",
    category: "Mäntel",
    colour: "Creme",
    colourHex: "#E4D8C4",
    priceCents: 129000,
    fabric: "Gewalkte Wolle",
    silhouette: "Weite Schulter, kurzer Saum",
    composition: "80 % Wolle, 20 % Polyamid",
    care: ["Nicht waschen", "Schonend chemisch reinigen", "Nicht im Trockner trocknen"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["34"],
    images: [
      {
        src: IMAGES.duoJetty,
        alt: "Cremefarbener weiter Mantel mit weitem Ärmel, getragen im Freien",
      },
      {
        src: IMAGES.olivePortrait,
        alt: "Nahaufnahme von Wolle und Schnitt an Schulter und Revers",
      },
    ],
    description:
      "Ein kurzer Mantel aus gewalkter Wolle. Der Stoff fällt weich, die Kante bleibt klar.",
  },
  {
    slug: "jacke-no-02",
    name: "Jacke No. 02",
    category: "Jacken",
    colour: "Braun",
    colourHex: "#6B4A32",
    priceCents: 89000,
    fabric: "Bouclé-Wolle",
    silhouette: "Kurz geschnitten, hoher Kragen",
    composition: "70 % Wolle, 30 % Polyester",
    care: ["Nicht waschen", "Schonend chemisch reinigen", "Kühl bügeln"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.croppedJacketRiver,
        alt: "Kurze braune Bouclé-Jacke mit hohem Kragen",
      },
      {
        src: IMAGES.oliveJetty,
        alt: "Jacke in Bewegung, Stoffstruktur sichtbar",
      },
    ],
    description:
      "Kurze Jacke aus Bouclé. Der Kragen steht, der Körper bleibt nah am Schnitt.",
  },
  {
    slug: "jacke-no-03",
    name: "Jacke No. 03",
    category: "Jacken",
    colour: "Braun",
    colourHex: "#5C4030",
    priceCents: 78000,
    fabric: "Gemusterte Wolle",
    silhouette: "Kastenform, kurzer Reißverschluss",
    composition: "65 % Wolle, 35 % Polyester",
    care: ["Nicht waschen", "Schonend chemisch reinigen"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["42"],
    images: [
      {
        src: IMAGES.olivePortrait,
        alt: "Kurze braun gemusterte Jacke über einem schmalen Oberteil",
      },
      {
        src: IMAGES.oliveMotion,
        alt: "Jacke und Rock in Bewegung, Faltenwurf sichtbar",
      },
    ],
    description:
      "Kastenjacke mit kleinem Muster. Leicht im Griff, klar in der Linie.",
  },
  {
    slug: "rock-no-04",
    name: "Rock No. 04",
    category: "Röcke",
    colour: "Olive",
    colourHex: "#6F7348",
    priceCents: 54000,
    fabric: "Plissierte Baumwolle",
    silhouette: "Midi, weicher Faltenwurf",
    composition: "100 % Baumwolle",
    care: ["Schonwäsche 30 °C", "Nicht bleichen", "Hängend trocknen", "Warm bügeln"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.oliveMotion,
        alt: "Olivfarbener plissierter Midirock in Bewegung",
      },
      {
        src: IMAGES.oliveJetty,
        alt: "Olivrock im Stand, Falten fallen gerade",
      },
    ],
    description:
      "Midi-Rock mit weichen Falten. Der Stoff bewegt sich, ohne Volumen zu verlieren.",
  },
  {
    slug: "schal-no-05",
    name: "Schal No. 05",
    category: "Schals",
    colour: "Bordeaux",
    colourHex: "#7A3E45",
    priceCents: 32000,
    fabric: "Fischgrat-Wolle",
    silhouette: "Breit, mit Fransen",
    composition: "100 % Wolle",
    care: ["Handwäsche kalt", "Nicht wringen", "Liegend trocknen"],
    sizes: ["Einheitsgröße"],
    soldOut: [],
    images: [
      {
        src: IMAGES.herringboneCloseup,
        alt: "Nahaufnahme eines Fischgrat-Schals in Bordeaux und Creme",
      },
      {
        src: IMAGES.herringbonePortrait,
        alt: "Fischgrat-Schal um den Hals gelegt",
      },
      {
        src: IMAGES.shawlRaised,
        alt: "Schal mit Fransen, weit über die Schulter gelegt",
      },
    ],
    description:
      "Breiter Schal in Fischgrat. Die Bindung ist dicht, der Fall bleibt weich.",
  },
  {
    slug: "pullover-no-06",
    name: "Pullover No. 06",
    category: "Strick",
    colour: "Grau",
    colourHex: "#8A8680",
    priceCents: 41000,
    fabric: "Grobstrick aus Wolle",
    silhouette: "Kurz, weiter Ärmel",
    composition: "90 % Wolle, 10 % Kaschmir",
    care: ["Handwäsche kalt", "Liegend trocknen", "Nicht wringen"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["40"],
    images: [
      {
        src: IMAGES.croppedSweater,
        alt: "Grauer kurzer Grobstrickpullover mit weitem Ärmel",
      },
      {
        src: IMAGES.duoJetty,
        alt: "Grauer Strick mit freiem Bauch, Silhouette im Freien",
      },
    ],
    description:
      "Kurzer Pullover in Grobstrick. Der Ärmel ist weit, die Länge sitzt knapp.",
  },
  {
    slug: "hose-no-07",
    name: "Hose No. 07",
    category: "Hosen",
    colour: "Creme",
    colourHex: "#E8DCC8",
    priceCents: 49000,
    fabric: "Gewaschene Baumwolle",
    silhouette: "Weites Bein, hohe Taille",
    composition: "100 % Baumwolle",
    care: ["Schonwäsche 30 °C", "Nicht bleichen", "Warm bügeln"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.duoJetty,
        alt: "Cremefarbene weite Hose mit hoher Taille",
      },
      {
        src: IMAGES.croppedSweater,
        alt: "Weiches Bein in dunklem Grau, Schnitt nah am Körper",
      },
    ],
    description:
      "Weite Hose aus gewaschener Baumwolle. Die Taille sitzt hoch, das Bein fällt gerade.",
  },
  {
    slug: "rock-no-08",
    name: "Rock No. 08",
    category: "Röcke",
    colour: "Rot",
    colourHex: "#A33A3A",
    priceCents: 62000,
    fabric: "Glattes Lederimitat",
    silhouette: "Kurz, mit Gürtel",
    composition: "Oberstoff: 100 % Polyurethan. Futter: 100 % Polyester",
    care: ["Nicht waschen", "Feucht abwischen", "Nicht bügeln"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: ["36"],
    images: [
      {
        src: IMAGES.greyJacket,
        alt: "Kurzer roter Rock mit breitem Gürtel",
      },
      {
        src: IMAGES.olivePortrait,
        alt: "Weiter Rock in Olive als Kontrast zur kurzen Form",
      },
    ],
    description:
      "Kurzer Rock mit festem Griff. Der Gürtel schließt die Taille, der Saum bleibt klar.",
  },
  {
    slug: "jacke-no-09",
    name: "Jacke No. 09",
    category: "Jacken",
    colour: "Grau",
    colourHex: "#C5C2BC",
    priceCents: 86000,
    fabric: "Leichter Baumwolltwill",
    silhouette: "Gerade, kurzer Reißverschluss",
    composition: "100 % Baumwolle",
    care: ["Schonwäsche 30 °C", "Nicht bleichen", "Warm bügeln"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.greyJacket,
        alt: "Hellgraue kurze Jacke mit Reißverschluss",
      },
      {
        src: IMAGES.croppedSweater,
        alt: "Graue Strickstruktur als Stoffvergleich",
      },
    ],
    description:
      "Kurze Jacke aus leichtem Twill. Die Schulter ist weich, der Reißverschluss liegt flach.",
  },
  {
    slug: "hose-no-10",
    name: "Hose No. 10",
    category: "Hosen",
    colour: "Schwarz",
    colourHex: "#2C2A28",
    priceCents: 51000,
    fabric: "Fester Baumwollstoff",
    silhouette: "Weites Bein, tiefer Bund",
    composition: "98 % Baumwolle, 2 % Elasthan",
    care: ["Schonwäsche 30 °C", "Nicht bleichen", "Hängend trocknen"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.duoJetty,
        alt: "Schwarze weite Hose mit tiefem Bund",
      },
      {
        src: IMAGES.croppedSweater,
        alt: "Dunkle weite Hose unter kurzem Strick",
      },
    ],
    description:
      "Weite Hose in Schwarz. Der Bund sitzt tief, das Bein bleibt ruhig im Fall.",
  },
  {
    slug: "schal-no-11",
    name: "Schal No. 11",
    category: "Schals",
    colour: "Grau",
    colourHex: "#4A4844",
    priceCents: 28000,
    fabric: "Hahnentritt-Wolle",
    silhouette: "Schmal, mit Fransen",
    composition: "100 % Wolle",
    care: ["Handwäsche kalt", "Liegend trocknen"],
    sizes: ["Einheitsgröße"],
    soldOut: [],
    images: [
      {
        src: IMAGES.croppedSweater,
        alt: "Schmaler Hahnentritt-Schal in Grau und Schwarz",
      },
      {
        src: IMAGES.herringboneCloseup,
        alt: "Wollbindung in Nahaufnahme",
      },
    ],
    description:
      "Schmaler Schal in Hahnentritt. Leicht genug zum Legen, dicht genug für Wind.",
  },
  {
    slug: "pullover-no-12",
    name: "Pullover No. 12",
    category: "Strick",
    colour: "Grau",
    colourHex: "#5E5C58",
    priceCents: 46000,
    fabric: "Feiner Wollstrick",
    silhouette: "Rollkragen, kurzer Schnitt",
    composition: "100 % Wolle",
    care: ["Handwäsche kalt", "Liegend trocknen", "Nicht im Trockner trocknen"],
    sizes: ["34", "36", "38", "40", "42"],
    soldOut: [],
    images: [
      {
        src: IMAGES.duoJetty,
        alt: "Grauer Rollkragenpullover, kurz geschnitten",
      },
      {
        src: IMAGES.croppedSweater,
        alt: "Strickoberfläche in Grau, nah am Körper",
      },
    ],
    description:
      "Rollkragen in feinem Strick. Der Saum endet über der Taille.",
  },
];

export function formatPrice(cents: number): string {
  const euros = cents / 100;
  return `${euros.toLocaleString("de-DE", {
    minimumFractionDigits: euros % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })} €`;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .concat(products.filter((item) => item.slug !== product.slug && item.category !== product.category))
    .slice(0, limit);
}
