import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { getProduct, products, relatedProducts } from "@/data/catalog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Stück" };
  return { title: product.name };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedProducts(product.slug);

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-10 pt-24 md:px-10 md:pt-28">
      <p className="mb-8 text-[0.72rem] tracking-[0.16em] text-[var(--ivory-dim)] uppercase">
        <Link href="/kollektion" className="hover:text-[var(--ivory)]">
          Kollektion
        </Link>
        <span aria-hidden="true"> / </span>
        {product.name}
      </p>
      <ProductView product={product} />
      <section className="mt-24">
        <h2 className="mb-8 text-[0.72rem] tracking-[0.22em] uppercase">
          Weitere Stücke
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
