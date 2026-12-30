import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/money";
import { Artwork } from "./Artwork";

type Props = {
  product: Product;
  /** Tailwind aspect class, lets editorial grids vary the rhythm. */
  aspect?: string;
  sizes?: string;
  index?: number;
};

export function ProductCard({ product, aspect = "aspect-[3/4]", sizes, index = 0 }: Props) {
  const img = product.images[0];
  return (
    <article className="group" data-reveal style={{ "--reveal-delay": `${(index % 4) * 90}ms` } as React.CSSProperties}>
      <Link href={`/produkt/${product.slug}`} className="block">
        <div className={`relative ${aspect} overflow-hidden`}>
          <div className="img-zoom absolute inset-0">
            <Artwork
              src={img.src}
              alt={img.alt}
              tone={product.colour.hex}
              motif={product.motif}
              view={img.view}
              sizes={sizes ?? "(min-width: 1024px) 25vw, 50vw"}
            />
          </div>
          {product.isNew && (
            <span className="eyebrow absolute top-3 left-3 bg-paper px-2 py-1 text-[0.625rem] text-ink">Neu</span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="display text-2xl leading-none md:text-[1.7rem]">{product.name}</h3>
            <p className="mt-2 text-sm text-muted">{product.tagline}</p>
          </div>
          <p className="shrink-0 text-sm tabular-nums">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
