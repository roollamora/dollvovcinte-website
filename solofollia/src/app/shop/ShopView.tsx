"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { categories, products, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Divider } from "@/components/Ornament";

const SIZES = ["XS", "S", "M", "L", "XL", "One Size"];

const PRICE_RANGES = [
  { id: "bis-500", label: "bis 500 €", test: (c: number) => c <= 50000 },
  { id: "500-1000", label: "500 – 1.000 €", test: (c: number) => c > 50000 && c <= 100000 },
  { id: "ab-1000", label: "über 1.000 €", test: (c: number) => c > 100000 },
];

const SORTS = [
  { id: "empfohlen", label: "Empfohlen" },
  { id: "neu", label: "Neuheiten zuerst" },
  { id: "preis-auf", label: "Preis aufsteigend" },
  { id: "preis-ab", label: "Preis absteigend" },
];

const allColours = Array.from(new Map(products.map((p) => [p.colour.name, p.colour.hex])).entries());
const allFibres = Array.from(
  new Set(products.flatMap((p) => p.composition.flatMap((c) => c.fibres.map((f) => f.fibre)))),
).sort((a, b) => a.localeCompare(b, "de"));

function primaryFibres(p: Product): string[] {
  return p.composition.flatMap((c) => c.fibres.map((f) => f.fibre));
}

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const getList = useCallback((key: string) => params.get(key)?.split(",").filter(Boolean) ?? [], [params]);

  const selected = {
    kategorie: getList("kategorie"),
    groesse: getList("groesse"),
    farbe: getList("farbe"),
    faser: getList("faser"),
    preis: params.get("preis") ?? "",
    sort: params.get("sort") ?? "empfohlen",
  };

  const update = (key: string, value: string | string[]) => {
    const next = new URLSearchParams(params.toString());
    const v = Array.isArray(value) ? value.join(",") : value;
    if (!v || (key === "sort" && v === "empfohlen")) next.delete(key);
    else next.set(key, v);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggle = (key: "kategorie" | "groesse" | "farbe" | "faser", value: string) => {
    const list = selected[key];
    update(key, list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === selected.preis);
    const list = products.filter(
      (p) =>
        (!selected.kategorie.length || selected.kategorie.includes(p.category)) &&
        (!selected.groesse.length || p.sizes.some((s) => selected.groesse.includes(s))) &&
        (!selected.farbe.length || selected.farbe.includes(p.colour.name)) &&
        (!selected.faser.length || primaryFibres(p).some((f) => selected.faser.includes(f))) &&
        (!range || range.test(p.priceCents)),
    );
    switch (selected.sort) {
      case "preis-auf":
        return [...list].sort((a, b) => a.priceCents - b.priceCents);
      case "preis-ab":
        return [...list].sort((a, b) => b.priceCents - a.priceCents);
      case "neu":
        return [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
      default:
        return list;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const activeCount =
    selected.kategorie.length + selected.groesse.length + selected.farbe.length + selected.faser.length + (selected.preis ? 1 : 0);

  const heading =
    selected.kategorie.length === 1
      ? categories.find((c) => c.id === selected.kategorie[0])?.label ?? "Kollektion"
      : "Kollektion";

  const filters = (
    <div className="space-y-8">
      <CheckboxGroup
        legend="Kategorie"
        options={categories.map((c) => ({ value: c.id, label: c.label }))}
        selected={selected.kategorie}
        onToggle={(v) => toggle("kategorie", v)}
      />
      <fieldset>
        <legend className="eyebrow mb-3 text-muted">Größe</legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => {
            const checked = selected.groesse.includes(s);
            return (
              <label
                key={s}
                className={`relative flex h-10 min-w-10 cursor-pointer items-center justify-center border px-2 text-sm transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-pomegranate ${
                  checked ? "border-ink bg-ink text-ivory" : "border-sand-deep hover:border-ink"
                }`}
              >
                <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggle("groesse", s)} />
                {s}
              </label>
            );
          })}
        </div>
      </fieldset>
      <fieldset>
        <legend className="eyebrow mb-3 text-muted">Farbe</legend>
        <ul className="space-y-2">
          {allColours.map(([name, hex]) => (
            <li key={name}>
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-pomegranate"
                  checked={selected.farbe.includes(name)}
                  onChange={() => toggle("farbe", name)}
                />
                <span className="h-4 w-4 rounded-full ring-1 ring-ink/25" style={{ background: hex }} aria-hidden="true" />
                {name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <CheckboxGroup
        legend="Material"
        options={allFibres.map((f) => ({ value: f, label: f }))}
        selected={selected.faser}
        onToggle={(v) => toggle("faser", v)}
      />
      <fieldset>
        <legend className="eyebrow mb-3 text-muted">Preis</legend>
        <ul className="space-y-2">
          {[{ id: "", label: "Alle Preise" }, ...PRICE_RANGES].map((r) => (
            <li key={r.id || "alle"}>
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="preis"
                  className="h-4 w-4 accent-pomegranate"
                  checked={selected.preis === r.id}
                  onChange={() => update("preis", r.id)}
                />
                {r.label}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      {activeCount > 0 && (
        <button type="button" className="link-underline text-sm" onClick={() => router.replace(pathname, { scroll: false })}>
          Alle Filter zurücksetzen
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
      <header className="text-center">
        <p className="eyebrow text-saffron-ink">dollvovcinte · Herbst / Winter 2026</p>
        <h1 className="mt-4 text-5xl md:text-6xl">{heading}</h1>
        <Divider className="mx-auto mt-6 w-40 text-saffron" />
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[15rem_1fr]">
        <aside aria-label="Filter">
          <details className="group border-y border-line py-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between eyebrow">
              Filter {activeCount > 0 && `(${activeCount})`}
              <span aria-hidden="true" className="transition-transform duration-500 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="pt-6">{filters}</div>
          </details>
          <div className="hidden lg:block">{filters}</div>
        </aside>

        <section aria-labelledby="results-title">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
            <h2 id="results-title" className="text-sm font-sans text-muted" aria-live="polite">
              {results.length} {results.length === 1 ? "Stück" : "Stücke"}
            </h2>
            <label className="flex items-center gap-3 text-sm">
              <span className="text-muted">Sortieren</span>
              <select
                className="field min-h-10 w-auto py-1.5"
                value={selected.sort}
                onChange={(e) => update("sort", e.target.value)}
              >
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {results.length ? (
            <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard product={p} priority={i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-24 text-center">
              <p className="font-serif text-3xl">Keine Stücke gefunden.</p>
              <p className="mt-3 text-muted">Bitte passen Sie die Filter an.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function CheckboxGroup({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="eyebrow mb-3 text-muted">{legend}</legend>
      <ul className="space-y-2">
        {options.map((o) => (
          <li key={o.value}>
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 accent-pomegranate"
                checked={selected.includes(o.value)}
                onChange={() => onToggle(o.value)}
              />
              {o.label}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
