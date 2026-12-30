import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ShopFilters } from "@/components/ShopFilters";
import { categoryLabel, products } from "@/data/products";
import { applyFilters, parseFilters } from "@/lib/filters";

export const metadata: Metadata = { title: "Kollektion" };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ShopPage({ searchParams }: Props) {
  const filters = parseFilters(await searchParams);
  const items = applyFilters(products, filters);
  const title = filters.kategorie ? categoryLabel(filters.kategorie) : "Kollektion";

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <header className="grid gap-6 pt-14 pb-10 md:grid-cols-12 md:items-end md:pt-20">
        <div className="md:col-span-8">
          <p className="eyebrow text-oxblood">Herbst / Winter 2026</p>
          <h1 className="display mt-4 text-giant">
            {title}
            <sup className="eyebrow ml-3 align-super text-sm text-muted">{items.length}</sup>
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted md:col-span-4">
          Jedes Stück von dollvovcinte wird im Iran entworfen und in kleinen Auflagen gefertigt.
        </p>
      </header>

      <ShopFilters filters={filters} />

      <p role="status" aria-live="polite" className="sr-only">
        {items.length} {items.length === 1 ? "Produkt" : "Produkte"} gefunden
      </p>

      {items.length ? (
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.slug} className={i % 7 === 0 && items.length > 3 ? "col-span-2 lg:col-span-2" : ""}>
              <ProductCard
                product={p}
                index={i}
                aspect={i % 7 === 0 && items.length > 3 ? "aspect-[4/3] lg:aspect-[3/2]" : "aspect-[3/4]"}
                sizes={i % 7 === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, 50vw"}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-32 text-center">
          <p className="display text-5xl italic">Nichts gefunden.</p>
          <p className="mt-4 text-sm text-muted">Für diese Auswahl gibt es derzeit keine Stücke.</p>
          <Link href="/shop" className="btn btn-outline mt-8">
            Filter zurücksetzen
          </Link>
        </div>
      )}
    </div>
  );
}
