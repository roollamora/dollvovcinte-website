"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { categories, mainFibre, products, sizeOrder, type Product } from "@/data/products";

const PRICE_RANGES = [
  { id: "bis-500", label: "Bis 500 €", test: (c: number) => c <= 50000 },
  { id: "500-1000", label: "500 – 1.000 €", test: (c: number) => c > 50000 && c <= 100000 },
  { id: "ab-1000", label: "Über 1.000 €", test: (c: number) => c > 100000 },
];

const SORTS = [
  { id: "empfohlen", label: "Empfohlen" },
  { id: "neu", label: "Neuheiten" },
  { id: "preis-auf", label: "Preis aufsteigend" },
  { id: "preis-ab", label: "Preis absteigend" },
];

const colours = Array.from(new Map(products.map((p) => [p.colour.name, p.colour.hex])).entries()).sort((a, b) =>
  a[0].localeCompare(b[0], "de"),
);
const fibres = Array.from(new Set(products.map(mainFibre))).sort((a, b) => a.localeCompare(b, "de"));

type MultiKey = "kategorie" | "groesse" | "farbe" | "faser";

function sortProducts(list: Product[], sort: string): Product[] {
  const out = [...list];
  if (sort === "neu") out.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  if (sort === "preis-auf") out.sort((a, b) => a.priceCents - b.priceCents);
  if (sort === "preis-ab") out.sort((a, b) => b.priceCents - a.priceCents);
  return out;
}

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const getMulti = (key: MultiKey) => params.get(key)?.split(",").filter(Boolean) ?? [];
  const selected = {
    kategorie: getMulti("kategorie"),
    groesse: getMulti("groesse"),
    farbe: getMulti("farbe"),
    faser: getMulti("faser"),
  };
  const price = params.get("preis") ?? "";
  const sort = params.get("sortierung") ?? "empfohlen";

  const update = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (key: MultiKey, value: string) =>
    update((p) => {
      const current = new Set(p.get(key)?.split(",").filter(Boolean) ?? []);
      if (current.has(value)) current.delete(value);
      else current.add(value);
      if (current.size) p.set(key, [...current].join(","));
      else p.delete(key);
    });

  const setSingle = (key: string, value: string, defaultValue = "") =>
    update((p) => (value && value !== defaultValue ? p.set(key, value) : p.delete(key)));

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === price);
    const filtered = products.filter(
      (p) =>
        (!selected.kategorie.length || selected.kategorie.includes(p.category)) &&
        (!selected.groesse.length || selected.groesse.some((s) => p.sizes.includes(s) && !p.soldOutSizes?.includes(s))) &&
        (!selected.farbe.length || selected.farbe.includes(p.colour.name)) &&
        (!selected.faser.length || selected.faser.includes(mainFibre(p))) &&
        (!range || range.test(p.priceCents)),
    );
    return sortProducts(filtered, sort);
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps -- all inputs derive from params

  const activeCount =
    selected.kategorie.length + selected.groesse.length + selected.farbe.length + selected.faser.length + (price ? 1 : 0);

  const heading =
    selected.kategorie.length === 1 ? categories.find((c) => c.slug === selected.kategorie[0])?.label ?? "Shop" : "Shop";

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <div className="flex flex-col gap-6 border-b border-rule pb-6 pt-12 md:flex-row md:items-end md:justify-between md:pt-20">
        <div>
          <p className="label text-ash">dollvovcinte</p>
          <h1 className="display mt-4 text-5xl md:text-6xl">{heading}</h1>
        </div>
        <div className="flex items-end justify-between gap-6 md:justify-end">
          <button
            type="button"
            className="label link-quiet py-1 lg:hidden"
            aria-expanded={filtersOpen}
            aria-controls="filters"
            onClick={() => setFiltersOpen((o) => !o)}
          >
            Filter{activeCount ? ` (${activeCount})` : ""}
          </button>
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="label text-ash">
              Sortieren
            </label>
            <select
              id="sort"
              className="field !min-h-0 !w-auto !border-0 !py-1 text-[0.8125rem]"
              value={sort}
              onChange={(e) => setSingle("sortierung", e.target.value, "empfohlen")}
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-10 pt-10 lg:grid-cols-[220px_1fr] lg:gap-16">
        <aside id="filters" aria-label="Filter" className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="space-y-9 lg:sticky lg:top-28">
            <FilterGroup legend="Kategorie">
              {categories.map((c) => (
                <Check key={c.slug} label={c.label} checked={selected.kategorie.includes(c.slug)} onChange={() => toggle("kategorie", c.slug)} />
              ))}
            </FilterGroup>

            <FilterGroup legend="Größe" inline>
              {sizeOrder.map((s) => (
                <SizeToggle key={s} label={s} checked={selected.groesse.includes(s)} onChange={() => toggle("groesse", s)} />
              ))}
            </FilterGroup>

            <FilterGroup legend="Farbe">
              {colours.map(([name, hex]) => (
                <Check key={name} label={name} swatch={hex} checked={selected.farbe.includes(name)} onChange={() => toggle("farbe", name)} />
              ))}
            </FilterGroup>

            <FilterGroup legend="Material">
              {fibres.map((f) => (
                <Check key={f} label={f} checked={selected.faser.includes(f)} onChange={() => toggle("faser", f)} />
              ))}
            </FilterGroup>

            <FilterGroup legend="Preis">
              {PRICE_RANGES.map((r) => (
                <Check
                  key={r.id}
                  type="radio"
                  name="preis"
                  label={r.label}
                  checked={price === r.id}
                  onChange={() => setSingle("preis", price === r.id ? "" : r.id)}
                />
              ))}
            </FilterGroup>

            {activeCount > 0 && (
              <button type="button" className="label link-underline text-ash" onClick={() => router.replace(pathname, { scroll: false })}>
                Alle Filter zurücksetzen
              </button>
            )}
          </div>
        </aside>

        <section aria-labelledby="results-count">
          <p id="results-count" className="label mb-8 text-ash" aria-live="polite">
            {results.length} {results.length === 1 ? "Stück" : "Stücke"}
          </p>
          {results.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-8">
              {results.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="border-t border-rule py-24 text-center">
              <p className="display text-3xl">Keine passenden Stücke.</p>
              <button type="button" className="btn btn-secondary mt-8" onClick={() => router.replace(pathname, { scroll: false })}>
                Filter zurücksetzen
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function FilterGroup({ legend, inline, children }: { legend: string; inline?: boolean; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="label mb-4 text-ash">{legend}</legend>
      <div className={inline ? "flex flex-wrap gap-2" : "space-y-2"}>{children}</div>
    </fieldset>
  );
}

function Check({
  label,
  checked,
  onChange,
  swatch,
  type = "checkbox",
  name,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
  swatch?: string;
  type?: "checkbox" | "radio";
  name?: string;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-3">
      <input
        id={id}
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        onClick={type === "radio" && checked ? onChange : undefined}
        className="peer h-3.5 w-3.5 cursor-pointer appearance-none border border-ash checked:border-ink checked:bg-ink"
      />
      <label htmlFor={id} className="flex cursor-pointer items-center gap-2 text-[0.8125rem] text-ash peer-checked:text-ink">
        {swatch && <span className="inline-block h-2.5 w-2.5 rounded-full border border-rule" style={{ background: swatch }} aria-hidden="true" />}
        {label}
      </label>
    </div>
  );
}

function SizeToggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={onChange}
      className={`min-w-11 border px-2 py-2 text-xs transition-colors duration-300 ${
        checked ? "border-ink bg-ink text-bone" : "border-rule text-ash hover:border-ash"
      }`}
    >
      {label}
    </button>
  );
}
