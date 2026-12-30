"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/data/products";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    add(product.slug, size);
    setAdded(true);
  };

  return (
    <div className="mt-8">
      <fieldset aria-describedby={error ? "size-error" : undefined}>
        <legend className="mb-3 flex w-full items-baseline justify-between">
          <span className="label">Größe wählen</span>
          <Link href="/versand-zahlung#groessen" className="text-xs text-ash link-underline">
            Größentabelle
          </Link>
        </legend>
        <div className="grid grid-cols-5 gap-2">
          {product.sizes.map((s) => {
            const soldOut = product.soldOutSizes?.includes(s);
            const checked = size === s;
            return (
              <label
                key={s}
                className={`relative flex h-11 items-center justify-center border text-xs transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-clay ${
                  soldOut
                    ? "cursor-not-allowed border-rule text-ash/70 line-through"
                    : checked
                      ? "cursor-pointer border-ink bg-ink text-bone"
                      : "cursor-pointer border-rule hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name="size"
                  value={s}
                  className="sr-only"
                  disabled={soldOut}
                  checked={checked}
                  onChange={() => {
                    setSize(s);
                    setError(false);
                    setAdded(false);
                  }}
                />
                {s}
                {soldOut && <span className="sr-only"> – ausverkauft</span>}
              </label>
            );
          })}
        </div>
      </fieldset>
      {error && (
        <p id="size-error" role="alert" className="mt-3 text-xs text-[#9b2c2c]">
          Bitte wählen Sie eine Größe.
        </p>
      )}

      <button type="button" className="btn btn-primary mt-6 w-full" onClick={onAdd}>
        In den Warenkorb
      </button>

      {added && (
        <p className="mt-4 text-[0.8125rem] text-ash">
          Hinzugefügt.{" "}
          <Link href="/warenkorb" className="link-underline text-ink">
            Zum Warenkorb
          </Link>
        </p>
      )}
    </div>
  );
}
