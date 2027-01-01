"use client";

import Image from "next/image";
import { useState } from "react";
import { formatPrice, type Product } from "@/data/catalog";

export function ProductDetail({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const image = product.images[active] ?? product.images[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div>
        <div className="photo-frame relative aspect-[3/4] max-h-[68vh] md:aspect-auto md:h-[68vh]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
        {product.images.length > 1 ? (
          <ul className="mt-3 grid grid-cols-3 gap-3" aria-label="Weitere Ansichten">
            {product.images.map((item, index) => (
              <li key={item.src + index}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                  aria-label={`Ansicht ${index + 1}: ${item.alt}`}
                  className={`photo-frame relative block aspect-[3/4] w-full ${
                    active === index ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : ""
                  }`}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="lg:sticky lg:top-24">
        <p className="caption text-lg text-muted">{product.fabric}</p>
        <h1 className="mt-1 text-3xl font-medium tracking-[0.02em]">{product.name}</h1>
        <p className="mt-3 text-lg">{formatPrice(product.priceCents)}</p>
        <p className="mt-1 text-sm text-muted">inkl. MwSt.</p>
        <p className="mt-5 leading-relaxed text-muted">{product.description}</p>
        <p className="caption mt-3 text-muted">{product.silhouette}</p>

        <div className="mt-8">
          <p className="text-sm font-medium" id="groesse-label">
            Größe
          </p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="groesse-label">
            {product.sizes.map((option) => {
              const soldOut = product.soldOut.includes(option);
              const selected = size === option;
              return (
                <button
                  key={option}
                  type="button"
                  disabled={soldOut}
                  aria-pressed={selected}
                  onClick={() => setSize(option)}
                  className={`min-w-12 rounded-full border px-3 py-2 text-sm ${
                    soldOut
                      ? "cursor-not-allowed border-line text-muted line-through"
                      : selected
                        ? "border-ink bg-ink text-canvas"
                        : "border-line hover:border-ink"
                  }`}
                >
                  {option}
                  {soldOut ? <span className="sr-only">, ausverkauft</span> : null}
                </button>
              );
            })}
          </div>
          {product.sizes.includes("Einheitsgröße") ? (
            <p className="mt-3 text-sm text-muted">Einheitsgröße, weit geschnitten.</p>
          ) : (
            <p className="mt-3 text-sm text-muted">
              Das Modell ist 178 cm groß und trägt Größe 38.
            </p>
          )}
        </div>

        <p className="mt-8 text-sm text-muted">
          Farbe: {product.colour}
        </p>

        <section className="mt-8 border-t border-line pt-5" aria-labelledby="material-heading">
          <h2 id="material-heading" className="text-sm font-medium">
            Material
          </h2>
          <p className="mt-2 text-muted">{product.composition}</p>
        </section>

        <section className="mt-6 border-t border-line pt-6" aria-labelledby="pflege-heading">
          <h2 id="pflege-heading" className="text-sm font-medium">
            Pflege
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            {product.care.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-6 border-t border-line pt-6" aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-sm font-medium">
            Details
          </h2>
          <dl className="mt-3 space-y-2 text-muted">
            <div className="flex justify-between gap-4">
              <dt>Kategorie</dt>
              <dd className="text-ink">{product.category}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Stoff</dt>
              <dd className="text-ink">{product.fabric}</dd>
            </div>
            <div>
              <dt className="sr-only">Herkunft</dt>
              <dd>Herkunftsland: Iran</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
