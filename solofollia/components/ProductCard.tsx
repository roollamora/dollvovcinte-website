import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Product } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];

  return (
    <article>
      <Link href={`/produkt/${product.slug}`} className="group block">
        <div className="photo-frame relative aspect-[3/4]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 50vw, 30vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h2 className="text-[0.98rem] font-medium text-ink">{product.name}</h2>
          <p className="shrink-0 text-sm text-ink">{formatPrice(product.priceCents)}</p>
        </div>
        <p className="caption mt-1 text-[0.95rem] text-muted">{product.fabric}</p>
      </Link>
    </article>
  );
}
