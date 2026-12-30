"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { Visual } from "./Visual";
import { ArchOutline } from "./Ornament";

const PLACEHOLDER_VIEWS = [
  { variant: "front" as const, label: "Vorderansicht" },
  { variant: "back" as const, label: "Rückansicht" },
  { variant: "detail" as const, label: "Detail" },
];

export function Gallery({ product }: { product: Product }) {
  const slides = product.photos.length
    ? product.photos.map((src, i) => ({ src, variant: "front" as const, label: `Ansicht ${i + 1}` }))
    : PLACEHOLDER_VIEWS.map((v) => ({ src: null, ...v }));
  const [index, setIndex] = useState(0);
  const current = slides[index];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slides.length);
    if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + slides.length) % slides.length);
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row" aria-roledescription="Bildergalerie" aria-label={`Bilder: ${product.name}`}>
      <div role="tablist" aria-label="Ansicht wählen" className="flex gap-3 md:flex-col" onKeyDown={onKeyDown}>
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls="gallery-main"
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className={`relative aspect-[3/4] w-16 shrink-0 transition-opacity duration-500 md:w-20 ${
              i === index ? "opacity-100 ring-1 ring-ink ring-offset-2 ring-offset-ivory" : "opacity-60 hover:opacity-100"
            }`}
          >
            <span className="sr-only">{s.label}</span>
            <Visual src={s.src} alt="" tone={product.colour.hex} silhouette={product.category} variant={s.variant} sizes="80px" className="absolute inset-0" />
          </button>
        ))}
      </div>
      <div id="gallery-main" role="tabpanel" className="relative aspect-[3/4] w-full md:flex-1">
        <Visual
          key={index}
          src={current.src}
          alt={`${product.name} – ${current.label}`}
          tone={product.colour.hex}
          silhouette={product.category}
          variant={current.variant}
          priority
          showNote
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="arch fade-in absolute inset-0"
        />
        <ArchOutline className="text-ivory/60" inset={16} />
      </div>
    </div>
  );
}
