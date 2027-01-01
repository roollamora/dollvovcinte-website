"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  COLOURS,
  SIZES,
  products,
  type Category,
  type Colour,
  type Size,
} from "@/data/catalog";

export function ShopGrid() {
  const [category, setCategory] = useState<Category | "alle">("alle");
  const [size, setSize] = useState<Size | "alle">("alle");
  const [colour, setColour] = useState<Colour | "alle">("alle");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category !== "alle" && p.category !== category) return false;
      if (colour !== "alle" && p.colour !== colour) return false;
      if (size !== "alle" && !p.sizes.includes(size)) return false;
      return true;
    });
  }, [category, colour, size]);

  return (
    <div>
      <div className="mb-8 grid gap-5 border-y border-[var(--hairline)] py-4 md:grid-cols-3">
        <FilterGroup
          legend="Kategorie"
          value={category}
          onChange={(v) => setCategory(v as Category | "alle")}
          options={[
            { id: "alle", label: "Alle" },
            ...CATEGORIES.map((c) => ({ id: c, label: CATEGORY_LABEL[c] })),
          ]}
        />
        <FilterGroup
          legend="Größe"
          value={size}
          onChange={(v) => setSize(v as Size | "alle")}
          options={[
            { id: "alle", label: "Alle" },
            ...SIZES.map((s) => ({ id: s, label: s })),
          ]}
        />
        <FilterGroup
          legend="Farbe"
          value={colour}
          onChange={(v) => setColour(v as Colour | "alle")}
          options={[
            { id: "alle", label: "Alle" },
            ...COLOURS.map((c) => ({ id: c, label: c })),
          ]}
        />
      </div>

      <p className="mb-8 text-[0.75rem] tracking-[0.14em] text-[var(--ivory-dim)] uppercase">
        {filtered.length} {filtered.length === 1 ? "Stück" : "Stücke"}
      </p>

      {filtered.length === 0 ? (
        <p className="py-16 text-[var(--ivory-dim)]">
          Keine Stücke für diese Auswahl. Filter zurücksetzen oder eine andere
          Kombination wählen.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  legend,
  value,
  onChange,
  options,
}: {
  legend: string;
  value: string;
  onChange: (value: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[0.68rem] tracking-[0.18em] text-[var(--ivory-dim)] uppercase">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`min-h-9 px-2.5 text-[0.78rem] tracking-wide transition-colors duration-500 ${
                active
                  ? "border-b border-[var(--brass)] text-[var(--ivory)]"
                  : "border-b border-transparent text-[var(--ivory-dim)] hover:text-[var(--ivory)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
