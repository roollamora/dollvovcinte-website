import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/money";
import { ProductPicture } from "./picture";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article className="group">
      <Link href={`/produkt/${product.slug}`} className="block focus-visible:outline-offset-4">
        <div className="overflow-hidden">
          <ProductPicture
            product={product}
            priority={priority}
            className="aspect-[3/4] transition-transform duration-[1200ms] ease-[var(--ease-quiet)] group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg leading-tight">
              {product.name}
              {product.isNew && <span className="label ml-3 align-middle !text-[0.5625rem] text-clay">Neu</span>}
            </h3>
            <p className="mt-0.5 text-[0.8125rem] text-ash">{product.type}</p>
          </div>
          <p className="shrink-0 text-[0.8125rem] tabular-nums">{formatPrice(product.priceCents)}</p>
        </div>
      </Link>
    </article>
  );
}
