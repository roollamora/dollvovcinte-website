"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { Artwork } from "./Artwork";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const img = product.images[active];

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      <ul className="flex gap-3 md:flex-col" aria-label="Produktbilder">
        {product.images.map((im, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Bild ${i + 1} von ${product.images.length} anzeigen: ${im.alt}`}
              aria-current={i === active}
              className={`relative block aspect-[3/4] w-16 overflow-hidden border md:w-20 ${i === active ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Artwork src={im.src} alt="" tone={product.colour.hex} motif={product.motif} view={im.view} sizes="80px" bare />
            </button>
          </li>
        ))}
      </ul>
      <div className="relative aspect-[3/4] flex-1 overflow-hidden">
        <Artwork
          key={active}
          src={img.src}
          alt={img.alt}
          tone={product.colour.hex}
          motif={product.motif}
          view={img.view}
          priority={active === 0}
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
        <p className="eyebrow absolute top-4 right-4 text-[0.625rem] mix-blend-difference text-paper" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} / {String(product.images.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
