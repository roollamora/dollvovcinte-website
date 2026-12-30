"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { Product, Size } from "@/data/products";
import { useCart } from "./CartProvider";

export function AddToCart({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const errorId = useId();

  const onAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    add(product.slug, size);
    setAdded(true);
  };

  return (
    <div>
      <fieldset aria-describedby={error ? errorId : undefined}>
        <legend className="eyebrow flex w-full justify-between">
          <span>Größe wählen</span>
          <a
            href="#groessen"
            className="link-underline text-muted"
            onClick={() => {
              const el = document.getElementById("groessen");
              if (el instanceof HTMLDetailsElement) el.open = true;
            }}
          >
            Größentabelle
          </a>
        </legend>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {product.sizes.map(({ size: s, available }) => (
            <label
              key={s}
              className={`relative grid h-12 place-items-center border text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-oxblood ${
                !available
                  ? "cursor-not-allowed border-line text-muted line-through"
                  : size === s
                    ? "cursor-pointer border-ink bg-ink text-paper"
                    : "cursor-pointer border-line hover:border-ink"
              }`}
            >
              <input
                type="radio"
                name="size"
                value={s}
                className="sr-only"
                disabled={!available}
                checked={size === s}
                onChange={() => {
                  setSize(s);
                  setError(false);
                  setAdded(false);
                }}
              />
              {s}
              {!available && <span className="sr-only"> (ausverkauft)</span>}
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p id={errorId} role="alert" className="mt-3 text-sm text-pomegranate">
          Bitte wählen Sie zuerst eine Größe.
        </p>
      )}

      <button type="button" onClick={onAdd} className="btn btn-primary mt-6 w-full">
        In den Warenkorb
      </button>
      {added && (
        <p className="mt-4 flex items-center justify-between border border-ink px-4 py-3 text-sm">
          <span>Im Warenkorb — Größe {size}</span>
          <Link href="/warenkorb" className="eyebrow link-underline">
            Zum Warenkorb →
          </Link>
        </p>
      )}
    </div>
  );
}
