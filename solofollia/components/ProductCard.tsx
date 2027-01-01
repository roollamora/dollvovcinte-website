import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { colourSwatch, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const image = product.gallery[0];

  return (
    <article>
      <Link href={`/product/${product.slug}`} className="group block no-underline">
        <div className="studio-frame relative aspect-[3/4]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[13px] font-medium tracking-[0.02em] text-ink">
              {product.name}
            </h2>
            <p className="mt-1 flex items-center gap-2 text-[12px] text-muted">
              <span
                className="inline-block h-2 w-2 rounded-full border border-line"
                style={{ background: colourSwatch[product.colour] }}
                aria-hidden="true"
              />
              {product.colour}
            </p>
          </div>
          <p className="text-[13px] tabular-nums text-ink">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </article>
  );
}
