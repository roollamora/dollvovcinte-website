"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const single = product.sizes.length === 1 ? product.sizes[0] : "";
  const [size, setSize] = useState<string>(single);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!size) {
      setError(true);
      return;
    }
    add(product.slug, size);
    setAdded(true);
  };

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      <fieldset aria-describedby={error ? "size-error" : undefined}>
        <legend className="flex w-full items-baseline justify-between">
          <span className="eyebrow text-muted">Größe{size && `: ${size}`}</span>
          <a href="#groessen" className="link-underline text-sm">
            Größentabelle
          </a>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const soldOut = product.soldOut?.includes(s);
            const checked = size === s;
            return (
              <label
                key={s}
                className={`relative flex h-12 min-w-12 items-center justify-center border px-3 text-sm transition-colors duration-500 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-pomegranate ${
                  soldOut
                    ? "cursor-not-allowed border-line text-muted/70 line-through"
                    : checked
                      ? "cursor-pointer border-ink bg-ink text-ivory"
                      : "cursor-pointer border-sand-deep hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name="size"
                  value={s}
                  className="sr-only"
                  checked={checked}
                  disabled={soldOut}
                  onChange={() => {
                    setSize(s);
                    setError(false);
                    setAdded(false);
                  }}
                />
                {s}
                {soldOut && <span className="sr-only"> (ausverkauft)</span>}
              </label>
            );
          })}
        </div>
        {error && (
          <p id="size-error" role="alert" className="mt-3 text-sm text-pomegranate">
            Bitte wählen Sie eine Größe.
          </p>
        )}
      </fieldset>

      <button type="submit" className="btn btn-primary w-full">
        In den Warenkorb
      </button>
      {added && (
        <p className="text-center text-sm">
          Hinzugefügt.{" "}
          <Link href="/warenkorb" className="link-underline">
            Zum Warenkorb
          </Link>
        </p>
      )}
    </form>
  );
}
