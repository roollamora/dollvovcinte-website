/**
 * PLATZHALTER-PRODUKTDATEN — die einzige Datei, die für echte Produkte ersetzt werden muss.
 *
 * - Preise: Bruttopreise in EUR-Cent inkl. 19 % MwSt.
 * - Faserangaben: amtliche Fasernamen nach Anhang I der Verordnung (EU) Nr. 1007/2011,
 *   absteigend nach Gewichtsanteil. Werte hier sind erfunden und müssen durch Laborwerte
 *   bzw. Herstellerangaben ersetzt werden.
 * - Fotos: Pfade relativ zu `public/` (z. B. "/images/products/safran-mantel/1.jpg").
 *   Leeres Array => gestalteter Platzhalter wird angezeigt.
 */

export type Category = "maentel" | "kleider" | "hemden" | "hosen" | "strick" | "accessoires";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "One Size";

export interface FibreShare {
  /** Amtlicher Fasername, z. B. "Seide", "Wolle", "Leinen (Flachs)" */
  fibre: string;
  percent: number;
}

export interface Composition {
  /** z. B. "Oberstoff", "Futter", "Stickerei" (Art. 11 VO 1007/2011) */
  part: string;
  fibres: FibreShare[];
}

export interface Colour {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  category: Category;
  priceCents: number;
  colour: Colour;
  sizes: Size[];
  /** Größen, die aktuell nicht lieferbar sind */
  soldOut?: Size[];
  composition: Composition[];
  care: string[];
  /** Kurzer Einleitungssatz */
  tagline: string;
  description: string;
  /** Handwerks-Geschichte für die Produktseite */
  craft: string;
  details: string[];
  madeIn: string;
  isNew?: boolean;
  featured?: boolean;
  photos: string[];
}

export const categories: { id: Category; label: string }[] = [
  { id: "maentel", label: "Mäntel & Jacken" },
  { id: "kleider", label: "Kleider" },
  { id: "hemden", label: "Hemden & Blusen" },
  { id: "hosen", label: "Hosen" },
  { id: "strick", label: "Strick" },
  { id: "accessoires", label: "Accessoires" },
];

const STANDARD_SIZES: Size[] = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  {
    slug: "safran-wickelmantel",
    sku: "DVCT-AW26-001",
    name: "Wickelmantel Zafaran",
    category: "maentel",
    priceCents: 148000,
    colour: { name: "Safran", hex: "#C08A2E" },
    sizes: STANDARD_SIZES,
    soldOut: ["XS"],
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Wolle", percent: 90 }, { fibre: "Kaschmir", percent: 10 }] },
      { part: "Futter", fibres: [{ fibre: "Viskose", percent: 100 }] },
    ],
    care: ["Nicht waschen", "Professionelle Trockenreinigung", "Nicht im Trockner trocknen", "Bügeln bei niedriger Temperatur"],
    tagline: "Ein weicher Wickelmantel in der Farbe getrockneter Safranfäden.",
    description:
      "Großzügig geschnittener Mantel mit breitem Schalkragen und Bindegürtel. Der doppelt gewebte Wollstoff fällt schwer und ruhig.",
    craft:
      "Die Kanten werden von Hand pikiert, die Bindegürtel einzeln gelegt und abgesteppt. Jeder Mantel durchläuft im Atelier rund zwei Arbeitstage.",
    details: ["Lockere, überschnittene Passform", "Paspelierte Innentaschen", "Hornknopf am Innenverschluss", "Länge ca. 118 cm (Gr. M)"],
    madeIn: "Iran",
    isNew: true,
    featured: true,
    photos: [],
  },
  {
    slug: "granatapfel-seidenkleid",
    sku: "DVCT-AW26-002",
    name: "Seidenkleid Anar",
    category: "kleider",
    priceCents: 89000,
    colour: { name: "Granatapfel", hex: "#7E2630" },
    sizes: STANDARD_SIZES,
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] },
      { part: "Futter", fibres: [{ fibre: "Seide", percent: 100 }] },
    ],
    care: ["Handwäsche kalt", "Nicht bleichen", "Liegend trocknen", "Bügeln bei niedriger Temperatur"],
    tagline: "Fließende Seide in tiefem Granatapfelrot.",
    description:
      "Schmal geschnittenes Midikleid aus Seidencrêpe mit Stehkragen und verdeckter Knopfleiste. Die Ärmel enden in einer leicht geweiteten Manschette.",
    craft:
      "Die Knopfleiste wird mit 24 stoffbezogenen Knöpfen von Hand geschlossen; die Säume sind rolliert und von Hand genäht.",
    details: ["Gerade, fließende Passform", "Verdeckte Knopfleiste", "Seitliche Nahttaschen", "Länge ca. 124 cm (Gr. S)"],
    madeIn: "Iran",
    featured: true,
    photos: [],
  },
  {
    slug: "leinenhemd-kavir",
    sku: "DVCT-AW26-003",
    name: "Leinenhemd Kavir",
    category: "hemden",
    priceCents: 39000,
    colour: { name: "Sand", hex: "#D9C7A4" },
    sizes: STANDARD_SIZES,
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Leinen (Flachs)", percent: 100 }] }],
    care: ["Maschinenwäsche 30 °C", "Nicht bleichen", "Nicht im Trockner trocknen", "Bügeln bei mittlerer Temperatur"],
    tagline: "Leinen in der Farbe der Salzwüste.",
    description: "Kastiges Hemd mit Kentkragen, verlängerter Rückenpartie und Perlmuttknöpfen.",
    craft: "Die Kappnähte werden doppelt abgesteppt, damit das Hemd über viele Jahre seine Form behält.",
    details: ["Kastige Passform", "Perlmuttknöpfe", "Brusttasche mit Biese"],
    madeIn: "Iran",
    isNew: true,
    featured: true,
    photos: [],
  },
  {
    slug: "seidenbluse-firuze",
    sku: "DVCT-AW26-004",
    name: "Seidenbluse Firuze",
    category: "hemden",
    priceCents: 54000,
    colour: { name: "Türkis-Petrol", hex: "#1F5755" },
    sizes: STANDARD_SIZES,
    soldOut: ["XL"],
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] }],
    care: ["Handwäsche kalt", "Nicht bleichen", "Liegend trocknen", "Bügeln bei niedriger Temperatur"],
    tagline: "Satinierte Seide mit dem Glanz alter Türkisfliesen.",
    description: "Weite Bluse mit Schluppe und tiefen Ärmelfalten, die beim Gehen sanft schwingen.",
    craft: "Die Schluppe wird auf links genäht, gewendet und von Hand gebügelt – ohne sichtbare Steppnaht.",
    details: ["Weite Passform", "Abnehmbare Schluppe", "Manschetten mit zwei Knöpfen"],
    madeIn: "Iran",
    featured: true,
    photos: [],
  },
  {
    slug: "bundfaltenhose-shiraz",
    sku: "DVCT-AW26-005",
    name: "Bundfaltenhose Shiraz",
    category: "hosen",
    priceCents: 46000,
    colour: { name: "Tabak", hex: "#6B4A33" },
    sizes: STANDARD_SIZES,
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Wolle", percent: 98 }, { fibre: "Elasthan", percent: 2 }] },
      { part: "Bundfutter", fibres: [{ fibre: "Baumwolle", percent: 100 }] },
    ],
    care: ["Nicht waschen", "Professionelle Trockenreinigung", "Bügeln bei mittlerer Temperatur"],
    tagline: "Doppelte Bundfalten, weites Bein, ruhiger Fall.",
    description: "Hoch geschnittene Hose aus Wollflanell mit zwei Bundfalten und gerader, weiter Beinlinie.",
    craft: "Bund und Taschen sind mit Baumwolle verstärkt; der Saum ist offen gelassen, um die Länge individuell anzupassen.",
    details: ["Hohe Taille", "Seitentaschen, Paspeltaschen hinten", "Offener Saum zum Anpassen"],
    madeIn: "Iran",
    photos: [],
  },
  {
    slug: "strickpullover-alborz",
    sku: "DVCT-AW26-006",
    name: "Strickpullover Alborz",
    category: "strick",
    priceCents: 62000,
    colour: { name: "Elfenbein", hex: "#EDE3CF" },
    sizes: ["S", "M", "L", "XL"],
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Kaschmir", percent: 70 }, { fibre: "Seide", percent: 30 }] }],
    care: ["Handwäsche kalt", "Nicht bleichen", "Liegend trocknen", "Nicht bügeln"],
    tagline: "Kaschmir und Seide, gestrickt wie der Schnee auf dem Alborz.",
    description: "Lässiger Rundhalspullover mit tief angesetzten Schultern und einem feinen Rippenmuster an den Bündchen.",
    craft: "Die Teile werden einzeln gestrickt und von Hand zusammengekettelt – Masche für Masche.",
    details: ["Lockere Passform", "Von Hand gekettelte Nähte", "Feinstrick, 12 gg"],
    madeIn: "Iran",
    isNew: true,
    photos: [],
  },
  {
    slug: "tunikakleid-yazd",
    sku: "DVCT-AW26-007",
    name: "Tunikakleid Yazd",
    category: "kleider",
    priceCents: 72000,
    colour: { name: "Lehm", hex: "#B07A55" },
    sizes: STANDARD_SIZES,
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Baumwolle", percent: 60 }, { fibre: "Seide", percent: 40 }] },
      { part: "Stickerei", fibres: [{ fibre: "Seide", percent: 100 }] },
    ],
    care: ["Handwäsche kalt", "Nicht bleichen", "Liegend trocknen", "Bügeln bei niedriger Temperatur, links"],
    tagline: "Gerade Linie, gestickte Kante, die Farbe sonnengebrannter Lehmmauern.",
    description: "Knöchellanges Tunikakleid mit Seitenschlitzen und einer Stickerei entlang des Halsausschnitts.",
    craft: "Die Stickerei am Ausschnitt wird von Hand mit Seidengarn ausgeführt – ein Motiv, angelehnt an alte Fliesenbordüren.",
    details: ["Gerade Passform", "Seitenschlitze", "Handstickerei am Ausschnitt"],
    madeIn: "Iran",
    featured: true,
    photos: [],
  },
  {
    slug: "steppjacke-gilan",
    sku: "DVCT-AW26-008",
    name: "Steppjacke Gilan",
    category: "maentel",
    priceCents: 98000,
    colour: { name: "Tiefes Petrol", hex: "#1B3F42" },
    sizes: STANDARD_SIZES,
    composition: [
      { part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] },
      { part: "Wattierung", fibres: [{ fibre: "Wolle", percent: 100 }] },
      { part: "Futter", fibres: [{ fibre: "Baumwolle", percent: 100 }] },
    ],
    care: ["Nicht waschen", "Professionelle Trockenreinigung", "Nicht bügeln"],
    tagline: "Leicht wattierte Seide mit geometrischer Steppung.",
    description: "Kragenlose Jacke mit Steppmuster in Achtecken, Bindeverschluss und Kantenpaspel in Safran.",
    craft: "Das achteckige Steppmuster wird von Hand übertragen und Reihe für Reihe abgesteppt.",
    details: ["Gerade Passform", "Bindeverschluss", "Paspel in Kontrastfarbe"],
    madeIn: "Iran",
    isNew: true,
    photos: [],
  },
  {
    slug: "seidencarre-golestan",
    sku: "DVCT-AW26-009",
    name: "Seidencarré Golestan",
    category: "accessoires",
    priceCents: 28000,
    colour: { name: "Safran / Petrol", hex: "#B88A3A" },
    sizes: ["One Size"],
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Seide", percent: 100 }] }],
    care: ["Professionelle Trockenreinigung", "Nicht bleichen", "Bügeln bei niedriger Temperatur"],
    tagline: "Ein Garten aus Linien, gedruckt auf Seidentwill.",
    description: "Carré 90 × 90 cm mit einem geometrischen Gartenmotiv und von Hand rollierten Kanten.",
    craft: "Die Kanten werden von Hand rolliert – sichtbar an der leicht unregelmäßigen, weichen Wölbung.",
    details: ["90 × 90 cm", "Seidentwill", "Handrollierte Kanten"],
    madeIn: "Iran",
    photos: [],
  },
  {
    slug: "wollschal-dena",
    sku: "DVCT-AW26-010",
    name: "Wollschal Dena",
    category: "accessoires",
    priceCents: 32000,
    colour: { name: "Granatapfel", hex: "#8A2F35" },
    sizes: ["One Size"],
    composition: [{ part: "Oberstoff", fibres: [{ fibre: "Wolle", percent: 80 }, { fibre: "Kaschmir", percent: 20 }] }],
    care: ["Handwäsche kalt", "Liegend trocknen", "Nicht bügeln"],
    tagline: "Gewebt auf dem Handwebstuhl, mit Fransen in voller Länge.",
    description: "Großer Schal mit Fischgratbindung, 70 × 200 cm, Fransen von Hand geknotet.",
    craft: "Gewebt auf einem traditionellen Handwebstuhl; die Fransen werden am Ende einzeln geknotet.",
    details: ["70 × 200 cm", "Fischgratbindung", "Handgeknotete Fransen"],
    madeIn: "Iran",
    photos: [],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function categoryLabel(id: Category): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}
