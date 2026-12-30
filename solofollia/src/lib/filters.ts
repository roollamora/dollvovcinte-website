import { CATEGORIES, SIZES, type Category, type Fibre, type Product, type Size } from "@/data/products";

export const PRICE_RANGES = [
  { id: "bis-500", label: "bis 500 €", min: 0, max: 50000 },
  { id: "500-1000", label: "500 – 1.000 €", min: 50000, max: 100000 },
  { id: "ab-1000", label: "ab 1.000 €", min: 100000, max: Infinity },
] as const;

export const SORTS = [
  { id: "empfohlen", label: "Empfohlen" },
  { id: "neu", label: "Neuheiten zuerst" },
  { id: "preis-auf", label: "Preis aufsteigend" },
  { id: "preis-ab", label: "Preis absteigend" },
] as const;

export type PriceId = (typeof PRICE_RANGES)[number]["id"];
export type SortId = (typeof SORTS)[number]["id"];

export type Filters = {
  kategorie?: Category;
  groesse: Size[];
  farbe: string[];
  faser: Fibre[];
  preis?: PriceId;
  sortierung: SortId;
};

type Raw = Record<string, string | string[] | undefined>;

const list = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v.join(",") : (v ?? "")).split(",").map((s) => s.trim()).filter(Boolean);

export function parseFilters(raw: Raw): Filters {
  const kat = list(raw.kategorie)[0];
  const preis = list(raw.preis)[0];
  const sort = list(raw.sortierung)[0];
  return {
    kategorie: CATEGORIES.some((c) => c.id === kat) ? (kat as Category) : undefined,
    groesse: list(raw.groesse).filter((s): s is Size => (SIZES as string[]).includes(s)),
    farbe: list(raw.farbe),
    faser: list(raw.faser) as Fibre[],
    preis: PRICE_RANGES.some((p) => p.id === preis) ? (preis as PriceId) : undefined,
    sortierung: SORTS.some((s) => s.id === sort) ? (sort as SortId) : "empfohlen",
  };
}

export function toQueryString(f: Filters) {
  const q = new URLSearchParams();
  if (f.kategorie) q.set("kategorie", f.kategorie);
  if (f.groesse.length) q.set("groesse", f.groesse.join(","));
  if (f.farbe.length) q.set("farbe", f.farbe.join(","));
  if (f.faser.length) q.set("faser", f.faser.join(","));
  if (f.preis) q.set("preis", f.preis);
  if (f.sortierung !== "empfohlen") q.set("sortierung", f.sortierung);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function applyFilters(items: Product[], f: Filters) {
  const range = PRICE_RANGES.find((p) => p.id === f.preis);
  const result = items.filter(
    (p) =>
      (!f.kategorie || p.category === f.kategorie) &&
      (!f.groesse.length || p.sizes.some((s) => s.available && f.groesse.includes(s.size))) &&
      (!f.farbe.length || f.farbe.includes(p.colour.name)) &&
      (!f.faser.length || p.composition[0].fibres.some((x) => f.faser.includes(x.fibre))) &&
      (!range || (p.price >= range.min && p.price < range.max)),
  );
  switch (f.sortierung) {
    case "neu":
      return [...result].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    case "preis-auf":
      return [...result].sort((a, b) => a.price - b.price);
    case "preis-ab":
      return [...result].sort((a, b) => b.price - a.price);
    default:
      return result;
  }
}

export function activeFilterCount(f: Filters) {
  return (f.kategorie ? 1 : 0) + f.groesse.length + f.farbe.length + f.faser.length + (f.preis ? 1 : 0);
}
