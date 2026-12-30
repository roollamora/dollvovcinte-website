import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPicture } from "@/components/picture";
import { ProductCard } from "@/components/product-card";
import { categoryLabel, getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/money";
import { AddToCart } from "./add-to-cart";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: `${product.name} – ${product.type}`, description: product.description } : {};
}

const PLACEHOLDER_VIEWS = [
  { view: "front", label: "Vorderansicht" },
  { view: "detail", label: "Detail" },
  { view: "fabric", label: "Material" },
] as const;

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).concat(
    products.filter((p) => p.slug !== product.slug && p.category !== product.category),
  ).slice(0, 4);

  const gallery = product.images.length
    ? product.images.map((_, i) => ({ index: i, view: "front" as const, label: `Bild ${i + 1}` }))
    : PLACEHOLDER_VIEWS.map((v) => ({ index: 0, ...v }));

  return (
    <>
      <nav aria-label="Brotkrumen" className="mx-auto max-w-[1600px] px-5 pt-6 md:px-10">
        <ol className="label flex gap-2 text-ash">
          <li>
            <Link href="/shop" className="link-quiet">Shop</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/shop?kategorie=${product.category}`} className="link-quiet">{categoryLabel(product.category)}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pt-6 md:px-10 lg:grid-cols-12 lg:gap-16">
        <section aria-label="Produktbilder" className="lg:col-span-7">
          <ul className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-1 md:gap-3 md:overflow-visible md:px-0">
            {gallery.map((g, i) => (
              <li key={g.label} className="w-[85%] shrink-0 snap-start md:w-auto">
                <ProductPicture
                  product={product}
                  index={g.index}
                  view={g.view}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 58vw, 85vw"
                  className="aspect-[3/4]"
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 lg:max-w-md">
            <p className="label text-ash">dollvovcinte</p>
            <h1 className="display mt-4 text-5xl md:text-6xl">{product.name}</h1>
            <p className="mt-3 text-[0.9375rem] text-ash">{product.type}</p>

            <div className="mt-8">
              <p className="text-lg tabular-nums">{formatPrice(product.priceCents)}</p>
              <p className="mt-1 text-xs text-ash">
                inkl. MwSt., zzgl.{" "}
                <Link href="/versand-zahlung" className="link-underline">
                  Versand
                </Link>
              </p>
            </div>

            <p className="mt-6 flex items-center gap-2 text-[0.8125rem]">
              <span className="inline-block h-3 w-3 rounded-full border border-rule" style={{ background: product.colour.hex }} aria-hidden="true" />
              Farbe: {product.colour.name}
            </p>

            <AddToCart product={product} />

            <p className="mt-10 text-[0.9375rem] leading-relaxed text-ash">{product.description}</p>

            <div className="mt-10 border-t border-rule">
              <Disclosure title="Material & Zusammensetzung" defaultOpen>
                <dl className="space-y-3">
                  {product.composition.map((part, i) => (
                    <div key={i}>
                      {part.part && <dt className="text-ink">{part.part}</dt>}
                      <dd>{part.fibres.map((f) => `${f.percent} % ${f.name}`).join(", ")}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs">Angaben gemäß Verordnung (EU) Nr. 1007/2011.</p>
              </Disclosure>
              <Disclosure title="Pflegehinweise">
                <ul className="space-y-1.5">
                  {product.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Disclosure>
              <Disclosure title="Details & Passform">
                <ul className="space-y-1.5">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Disclosure>
              <Disclosure title="Herkunft">
                <p>
                  <strong className="font-medium text-ink">Hergestellt im {product.madeIn}.</strong> Entworfen von dollvovcinte, in
                  kleinen Serien gefertigt und von Solofollia in die EU importiert.
                </p>
              </Disclosure>
              <Disclosure title="Versand & Rückgabe">
                <p>
                  Versand innerhalb von 2–4 Werktagen, kostenfrei ab 500 €. 14 Tage Widerrufsrecht.{" "}
                  <Link href="/versand-zahlung" className="link-underline">Mehr erfahren</Link>
                </p>
              </Disclosure>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="mx-auto mt-32 max-w-[1600px] px-5 md:px-10">
        <h2 id="related-title" className="display mb-10 border-b border-rule pb-4 text-3xl">
          Das könnte Ihnen auch gefallen
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-8">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

function Disclosure({ title, defaultOpen, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  return (
    <details className="group border-b border-rule" open={defaultOpen}>
      <summary className="label flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-base font-light transition-transform duration-300 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-6 text-[0.8125rem] leading-relaxed text-ash">{children}</div>
    </details>
  );
}
