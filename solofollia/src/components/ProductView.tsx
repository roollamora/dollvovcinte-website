"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CATEGORY_LABEL,
  formatPrice,
  productSrc,
  type Product,
  type Size,
} from "@/data/catalog";

export function ProductView({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<Size | null>(null);
  const oneSize = product.category === "Schals";

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-16">
      <div>
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--canvas-raised)] md:aspect-[4/5]">
          <Image
            src={productSrc(product.images[active])}
            alt={product.imageAlts[active]}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="cinema object-cover fade-in"
          />
          <div className="pointer-events-none absolute inset-0 bg-[var(--canvas)]/15" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {product.images.map((file, i) => (
            <button
              key={file + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Bild ${i + 1} von ${product.images.length}`}
              aria-pressed={active === i}
              className={`relative aspect-[3/4] overflow-hidden bg-[var(--canvas-raised)] ${
                active === i ? "ring-1 ring-[var(--brass)]" : "opacity-70"
              }`}
            >
              <Image
                src={productSrc(file)}
                alt=""
                fill
                sizes="20vw"
                className="cinema object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-[0.68rem] tracking-[0.18em] text-[var(--ivory-dim)] uppercase">
          {CATEGORY_LABEL[product.category]}
        </p>
        <h1 className="mt-3 text-2xl font-normal tracking-wide md:text-[1.75rem]">
          {product.name}
        </h1>
        <p className="mt-2 text-sm text-[var(--ivory-dim)]">{product.fabric}</p>
        <p className="price mt-5 text-lg">
          {formatPrice(product.priceEur)}
          <span className="ml-2 text-sm text-[var(--ivory-dim)]">inkl. MwSt.</span>
        </p>
        <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-[var(--ivory)]">
          {product.description}
        </p>
        <p className="mt-3 text-sm text-[var(--ivory-dim)]">
          Farbe: {product.colour}
        </p>

        <fieldset className="mt-8">
          <legend className="mb-3 text-[0.68rem] tracking-[0.18em] text-[var(--ivory-dim)] uppercase">
            {oneSize ? "Größe" : "Größe wählen"}
          </legend>
          <div className="flex flex-wrap gap-2">
            {(oneSize ? (["38"] as Size[]) : product.sizes).map((s) => {
              const sold = product.soldOut.includes(s);
              const selected = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={sold}
                  aria-pressed={selected}
                  onClick={() => setSize(s)}
                  className={`min-h-11 min-w-11 border px-3 text-sm transition-colors duration-500 ${
                    sold
                      ? "cursor-not-allowed border-[var(--hairline)] text-[var(--ivory-dim)] line-through opacity-50"
                      : selected
                        ? "border-[var(--brass)] text-[var(--ivory)]"
                        : "border-[var(--hairline)] text-[var(--ivory)] hover:border-[var(--ivory-dim)]"
                  }`}
                >
                  {oneSize ? "Einheitsgröße" : s}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-[var(--ivory-dim)]">{product.fit}</p>
        </fieldset>

        <p className="mt-8 text-sm text-[var(--ivory-dim)]">
          Zusammensetzung: {product.composition}
        </p>

        <div className="mt-10 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          <details className="group py-4" open>
            <summary className="cursor-pointer list-none text-[0.78rem] tracking-[0.16em] uppercase">
              Details
            </summary>
            <div className="mt-3 space-y-2 text-sm text-[var(--ivory-dim)]">
              <p>Material: {product.composition}</p>
              <p>Farbe: {product.colour}</p>
              <p>Herkunftsland: Iran</p>
            </div>
          </details>
          <details className="group py-4">
            <summary className="cursor-pointer list-none text-[0.78rem] tracking-[0.16em] uppercase">
              Pflege
            </summary>
            <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-[var(--ivory-dim)]">
              {product.care.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </div>
  );
}
