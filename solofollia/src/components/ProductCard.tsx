import Image from "next/image";
import Link from "next/link";
import {
  CATEGORY_LABEL,
  formatPrice,
  productSrc,
  type Product,
} from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article>
      <Link href={`/kollektion/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--canvas-raised)]">
          <Image
            src={productSrc(product.images[0])}
            alt={product.imageAlts[0]}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="cinema object-cover transition-opacity duration-700 group-hover:opacity-80"
          />
          <div className="pointer-events-none absolute inset-0 bg-[var(--canvas)]/20" />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h2 className="text-[0.92rem] font-normal tracking-wide text-[var(--ivory)]">
            {product.name}
          </h2>
          <p className="price text-[0.88rem] text-[var(--ivory)]">
            {formatPrice(product.priceEur)}
          </p>
        </div>
        <p className="mt-1 text-[0.75rem] tracking-wide text-[var(--ivory-dim)]">
          {CATEGORY_LABEL[product.category]} · {product.colour}
        </p>
      </Link>
    </article>
  );
}
