"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { ALL_COLOURS, ALL_FIBRES, CATEGORIES, SIZES } from "@/data/products";
import { activeFilterCount, PRICE_RANGES, SORTS, toQueryString, type Filters } from "@/lib/filters";

function toggle<T>(arr: T[], v: T) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function ShopFilters({ filters }: { filters: Filters }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const update = (next: Partial<Filters>) => {
    const url = pathname + toQueryString({ ...filters, ...next });
    startTransition(() => router.replace(url, { scroll: false }));
  };

  const count = activeFilterCount(filters);

  return (
    <div aria-busy={pending} className={pending ? "opacity-70 transition-opacity" : "transition-opacity"}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Kategorien" className="-mx-1 overflow-x-auto">
          <ul className="flex gap-1 whitespace-nowrap">
            {[{ id: undefined, label: "Alle" }, ...CATEGORIES].map((c) => {
              const active = filters.kategorie === c.id;
              return (
                <li key={c.label}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => update({ kategorie: c.id })}
                    className={`eyebrow px-3 py-2 transition-colors ${active ? "bg-ink text-paper" : "hover:bg-ink/5"}`}
                  >
                    {c.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <label className="flex items-center gap-3">
          <span className="eyebrow text-muted">Sortieren</span>
          <select
            className="eyebrow border-b border-ink bg-transparent py-2 pr-6"
            value={filters.sortierung}
            onChange={(e) => update({ sortierung: e.target.value as Filters["sortierung"] })}
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <details className="group mt-6 border-y border-ink" open={count > 0 ? true : undefined}>
        <summary className="eyebrow flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
          <span>
            Filter{count > 0 && ` (${count})`}
          </span>
          <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">
            +
          </span>
        </summary>

        <div className="grid gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
          <fieldset>
            <legend className="eyebrow mb-3 text-muted">Größe</legend>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => {
                const on = filters.groesse.includes(s);
                return (
                  <label key={s} className={`relative grid h-10 min-w-10 cursor-pointer place-items-center border px-2 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-oxblood ${on ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => update({ groesse: toggle(filters.groesse, s) })} />
                    {s}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3 text-muted">Farbe</legend>
            <ul className="space-y-2">
              {ALL_COLOURS.map((c) => (
                <li key={c.name}>
                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      className="size-4 accent-oxblood"
                      checked={filters.farbe.includes(c.name)}
                      onChange={() => update({ farbe: toggle(filters.farbe, c.name) })}
                    />
                    <span aria-hidden="true" className="size-3.5 rounded-full border border-line" style={{ background: c.hex }} />
                    {c.name}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3 text-muted">Faser</legend>
            <ul className="space-y-2">
              {ALL_FIBRES.map((f) => (
                <li key={f}>
                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      className="size-4 accent-oxblood"
                      checked={filters.faser.includes(f)}
                      onChange={() => update({ faser: toggle(filters.faser, f) })}
                    />
                    {f}
                  </label>
                </li>
              ))}
            </ul>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3 text-muted">Preis</legend>
            <ul className="space-y-2">
              {[{ id: undefined, label: "Alle Preise" }, ...PRICE_RANGES].map((p) => (
                <li key={p.label}>
                  <label className="flex cursor-pointer items-center gap-3 text-sm">
                    <input
                      type="radio"
                      name="preis"
                      className="size-4 accent-oxblood"
                      checked={filters.preis === p.id}
                      onChange={() => update({ preis: p.id })}
                    />
                    {p.label}
                  </label>
                </li>
              ))}
            </ul>
            {count > 0 && (
              <button
                type="button"
                className="eyebrow link-underline mt-6 text-oxblood"
                onClick={() => update({ kategorie: undefined, groesse: [], farbe: [], faser: [], preis: undefined })}
              >
                Alle Filter zurücksetzen
              </button>
            )}
          </fieldset>
        </div>
      </details>
    </div>
  );
}
