"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import {
  categories,
  colours,
  products,
  sizes,
  type Size,
} from "@/lib/products";

export function ShopClient({
  initialCategory,
  initialSize,
  initialColour,
}: {
  initialCategory: (typeof categories)[number];
  initialSize: (typeof sizes)[number];
  initialColour: (typeof colours)[number];
}) {
  const router = useRouter();
  const pathname = usePathname();

  const category = initialCategory;
  const size = initialSize;
  const colour = initialColour;

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const categoryOk = category === "Alle" || product.category === category;
      const colourOk = colour === "Alle" || product.colour === colour;
      const sizeOk =
        size === "Alle" ||
        (product.sizes.includes(size as Size) &&
          !product.soldOut.includes(size as Size));
      return categoryOk && colourOk && sizeOk;
    });
  }, [category, colour, size]);

  function update(key: "kategorie" | "groesse" | "farbe", value: string) {
    const next = new URLSearchParams();
    const values = {
      kategorie: key === "kategorie" ? value : category,
      groesse: key === "groesse" ? value : size,
      farbe: key === "farbe" ? value : colour,
    };
    (Object.entries(values) as [string, string][]).forEach(([param, current]) => {
      if (current !== "Alle") next.set(param, current);
    });
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function reset() {
    router.replace(pathname, { scroll: false });
  }

  const active = category !== "Alle" || size !== "Alle" || colour !== "Alle";

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-[12px] tracking-[0.14em] text-muted">
            <span className="mark" aria-hidden="true" />
            DVCT
          </p>
          <h1 className="mt-2 text-[28px] font-medium tracking-[-0.03em] sm:text-[34px]">
            Kollektion
          </h1>
        </div>
        <p className="text-[13px] text-muted" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "Stück" : "Stücke"}
        </p>
      </div>

      <form
        className="mt-6 grid gap-5 border-b border-line pb-6 md:grid-cols-3"
        onSubmit={(event) => event.preventDefault()}
      >
        <fieldset>
          <legend className="text-[12px] tracking-[0.12em] text-muted">KATEGORIE</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {categories.map((item) => (
              <FilterChip
                key={item}
                label={item}
                pressed={category === item}
                onClick={() => update("kategorie", item)}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-[12px] tracking-[0.12em] text-muted">GRÖSSE</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((item) => (
              <FilterChip
                key={item}
                label={item === "Alle" ? "Alle" : item}
                pressed={size === item}
                onClick={() => update("groesse", item)}
              />
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-[12px] tracking-[0.12em] text-muted">FARBE</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {colours.map((item) => (
              <FilterChip
                key={item}
                label={item}
                pressed={colour === item}
                onClick={() => update("farbe", item)}
              />
            ))}
          </div>
        </fieldset>
      </form>

      {active ? (
        <button
          type="button"
          onClick={reset}
          className="mt-4 text-[13px] text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Filter zurücksetzen
        </button>
      ) : null}

      {filtered.length === 0 ? (
        <p className="py-20 text-[14px] text-muted">
          Keine Stücke für diese Auswahl. Filter zurücksetzen, um die Kollektion
          wieder zu sehen.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  label,
  pressed,
  onClick,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`border px-2.5 py-1.5 text-[12px] tracking-[0.04em] ${
        pressed
          ? "border-ink bg-ink text-paper"
          : "border-line bg-paper text-ink hover:border-ink"
      }`}
    >
      {label}
    </button>
  );
}
