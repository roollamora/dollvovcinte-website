import Link from "next/link";
import { categoryLabel, type Product } from "@/data/products";
import { formatPrice } from "@/lib/money";
import { Visual } from "./Visual";
import { ArchOutline } from "./Ornament";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[3/4] bg-ivory-deep">
        <Visual
          src={product.photos[0]}
          alt={product.name}
          tone={product.colour.hex}
          silhouette={product.category}
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
          className="arch absolute inset-0"
        />
        <ArchOutline className="text-ivory/60 transition-opacity duration-700 group-hover:opacity-100 md:opacity-0" inset={10} />
        {product.isNew && (
          <span className="eyebrow absolute top-[38%] left-0 bg-ivory px-3 py-1 text-[0.625rem] text-pomegranate">Neu</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.75rem] tracking-[0.14em] text-muted uppercase">{categoryLabel(product.category)}</p>
          <h3 className="mt-1 font-serif text-[1.4rem] leading-tight">
            <Link href={`/produkt/${product.slug}`} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-[0.875rem] text-muted">
            <span
              className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle ring-1 ring-ink/20"
              style={{ background: product.colour.hex }}
              aria-hidden="true"
            />
            {product.colour.name}
          </p>
        </div>
        <p className="shrink-0 pt-5 text-[0.95rem]">{formatPrice(product.priceCents)}</p>
      </div>
    </article>
  );
}
