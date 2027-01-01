"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { colourSwatch, type Product, type Size } from "@/lib/products";

export function ProductView({ product }: { product: Product }) {
  const [size, setSize] = useState<Size | null>(null);
  const [open, setOpen] = useState<"details" | null>(null);

  return (
    <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-8 lg:py-10">
      <div className={`grid gap-2 ${product.gallery.length > 1 ? "md:grid-cols-2" : ""}`}>
        {product.gallery.map((image, index) => (
          <div key={image.src + index} className="studio-frame relative aspect-[3/4]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="lg:sticky lg:top-20 lg:self-start">
        <p className="text-[12px] text-muted">
          <Link href="/shop" className="hover:text-ink">
            Kollektion
          </Link>
          <span aria-hidden="true"> / </span>
          <Link
            href={`/shop?kategorie=${encodeURIComponent(product.category)}`}
            className="hover:text-ink"
          >
            {product.category}
          </Link>
        </p>

        <h1 className="mt-4 text-[28px] font-medium tracking-[-0.03em]">{product.name}</h1>
        <p className="mt-2 text-[15px] tabular-nums">
          {formatPrice(product.price)}
          <span className="ml-2 text-[12px] text-muted">inkl. MwSt.</span>
        </p>
        <p className="mt-4 text-[14px] leading-6 text-muted">{product.fibre}</p>
        <p className="mt-4 max-w-md text-[14px] leading-6">{product.description}</p>

        <div className="mt-8">
          <p className="text-[12px] tracking-[0.12em] text-muted">FARBE</p>
          <p className="mt-3 flex items-center gap-2 text-[13px]">
            <span
              className="inline-block h-3 w-3 rounded-full border border-line"
              style={{ background: colourSwatch[product.colour] }}
              aria-hidden="true"
            />
            {product.colour}
          </p>
        </div>

        <fieldset className="mt-8">
          <legend className="flex w-full items-center justify-between text-[12px] tracking-[0.12em] text-muted">
            <span>GRÖSSE</span>
            <span className="tracking-normal">EU</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((item) => {
              const soldOut = product.soldOut.includes(item);
              const selected = size === item;
              return (
                <button
                  key={item}
                  type="button"
                  disabled={soldOut}
                  aria-pressed={selected}
                  onClick={() => setSize(item)}
                  className={`min-w-12 border px-3 py-2 text-[13px] ${
                    soldOut
                      ? "cursor-not-allowed border-line text-muted line-through"
                      : selected
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-paper hover:border-ink"
                  }`}
                >
                  {item}
                  {soldOut ? <span className="sr-only">, ausverkauft</span> : null}
                </button>
              );
            })}
          </div>
        </fieldset>

        <p className="mt-4 text-[13px] text-muted">{product.model}</p>

        <button
          type="button"
          className="mt-8 w-full bg-ink px-4 py-3.5 text-[13px] tracking-[0.08em] text-paper disabled:bg-line disabled:text-muted"
          disabled={!size}
        >
          {size ? `Größe ${size} gewählt` : "Größe wählen"}
        </button>
        <p className="mt-3 text-[12px] leading-5 text-muted">
          Designstudie. Kein Warenkorb und keine Bestellung.
        </p>

        <div className="mt-10 divide-y divide-line border-y border-line">
          <section className="py-4">
            <h2 className="text-[13px]">Material</h2>
            <p className="mt-2 text-[13px] leading-6 text-muted">{product.fibre}</p>
          </section>
          <section className="py-4">
            <h2 className="text-[13px]">Pflege</h2>
            <p className="mt-2 text-[13px] leading-6 text-muted">{product.care}</p>
          </section>
          <Accordion
            id="details"
            title="Details"
            open={open === "details"}
            onToggle={() => setOpen(open === "details" ? null : "details")}
          >
            <ul className="space-y-2">
              <li>Passform: {product.fit}</li>
              <li>Artikelnummer: {product.sku}</li>
              <li>Herkunftsland: Iran</li>
            </ul>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

function Accordion({
  id,
  title,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2>
        <button
          type="button"
          className="flex w-full items-center justify-between py-4 text-left text-[13px]"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
        >
          {title}
          <span aria-hidden="true">{open ? "–" : "+"}</span>
        </button>
      </h2>
      <div
        id={`${id}-panel`}
        hidden={!open}
        className="pb-4 text-[13px] leading-6 text-muted"
      >
        {children}
      </div>
    </div>
  );
}
