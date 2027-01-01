"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORIES,
  COLOURS,
  SIZES,
  products,
  type Category,
  type Colour,
  type Size,
} from "@/data/catalog";

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function ShopListing() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [colours, setColours] = useState<Colour[]>([]);

  const visible = useMemo(() => {
    return products.filter((product) => {
      const categoryOk = categories.length === 0 || categories.includes(product.category);
      const colourOk = colours.length === 0 || colours.includes(product.colour);
      const sizeOk =
        sizes.length === 0 ||
        product.sizes.some((size) => sizes.includes(size) && !product.soldOut.includes(size));
      return categoryOk && colourOk && sizeOk;
    });
  }, [categories, sizes, colours]);

  const hasFilters = categories.length + sizes.length + colours.length > 0;

  return (
    <div>
      <div className="rounded-[18px] bg-panel px-4 py-4 md:px-6">
        <fieldset>
          <legend className="text-sm font-medium text-ink">Kategorie</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const pressed = categories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setCategories((current) => toggleValue(current, category))}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    pressed
                      ? "border-ink bg-ink text-canvas"
                      : "border-line bg-canvas text-ink hover:border-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-ink">Größe</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {SIZES.map((size) => {
              const pressed = sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSizes((current) => toggleValue(current, size))}
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    pressed
                      ? "border-ink bg-ink text-canvas"
                      : "border-line bg-canvas text-ink hover:border-ink"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-ink">Farbe</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {COLOURS.map((colour) => {
              const pressed = colours.includes(colour);
              const hex = products.find((product) => product.colour === colour)?.colourHex;
              return (
                <button
                  key={colour}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setColours((current) => toggleValue(current, colour))}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${
                    pressed
                      ? "border-ink bg-ink text-canvas"
                      : "border-line bg-canvas text-ink hover:border-ink"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/10"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  {colour}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-4 flex items-center justify-between gap-4 text-sm text-muted">
          <p>
            {visible.length} {visible.length === 1 ? "Stück" : "Stücke"}
          </p>
          {hasFilters ? (
            <button
              type="button"
              className="text-ink underline decoration-line underline-offset-4"
              onClick={() => {
                setCategories([]);
                setSizes([]);
                setColours([]);
              }}
            >
              Filter zurücksetzen
            </button>
          ) : null}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-muted">Keine Stücke für diese Auswahl.</p>
      ) : (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
