import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel, getProduct, products } from "@/data/products";
import { formatPrice } from "@/lib/money";
import { Gallery } from "@/components/Gallery";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { Divider, Star } from "@/components/Ornament";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

export default async function ProductPage({ params }: { params: Params }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 3);
  const more = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:py-14">
      <nav aria-label="Brotkrumen" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="link-underline">
              Start
            </Link>{" "}
            /
          </li>
          <li>
            <Link href={`/shop?kategorie=${product.category}`} className="link-underline">
              {categoryLabel(product.category)}
            </Link>{" "}
            /
          </li>
          <li aria-current="page" className="text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <Gallery product={product} />
        </div>

        <div className="min-w-0 lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow flex items-center gap-2 text-saffron-ink">
            <Star size={11} /> dollvovcinte
          </p>
          <h1 className="mt-3 text-5xl md:text-6xl">{product.name}</h1>
          <p className="mt-4 font-serif text-xl text-muted italic">{product.tagline}</p>

          <div className="mt-6">
            <p className="text-2xl">{formatPrice(product.priceCents)}</p>
            <p className="mt-1 text-sm text-muted">
              inkl. MwSt.,{" "}
              <Link href="/versand-zahlung" className="underline underline-offset-2">
                zzgl. Versand
              </Link>
            </p>
          </div>

          <p className="mt-6 flex items-center gap-3 text-sm">
            <span className="h-4 w-4 rounded-full ring-1 ring-ink/25" style={{ background: product.colour.hex }} aria-hidden="true" />
            Farbe: {product.colour.name}
          </p>

          <div className="mt-8">
            <AddToCart product={product} />
          </div>

          <p className="mt-6 flex items-center justify-center gap-3 border-y border-line py-3 text-sm tracking-[0.12em] uppercase">
            <Star size={12} className="text-saffron" />
            Hergestellt im {product.madeIn}
            <Star size={12} className="text-saffron" />
          </p>

          <div className="mt-6 divide-y divide-line border-b border-line">
            <Accordion title="Beschreibung" open>
              <p>{product.description}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">Artikelnummer: {product.sku}</p>
            </Accordion>

            <Accordion title="Handwerk">
              <p className="font-serif text-lg italic">{product.craft}</p>
            </Accordion>

            <Accordion title="Material & Pflege">
              <h3 className="eyebrow font-sans text-muted">Materialzusammensetzung</h3>
              <dl className="mt-2 space-y-1">
                {product.composition.map((c) => (
                  <div key={c.part} className="flex gap-2">
                    <dt className="min-w-28 font-medium">{c.part}:</dt>
                    <dd>{c.fibres.map((f) => `${f.percent} % ${f.fibre}`).join(", ")}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-xs text-muted">
                Angaben gemäß Verordnung (EU) Nr. 1007/2011 über Textilfaserbezeichnungen.
              </p>
              <h3 className="eyebrow mt-5 font-sans text-muted">Pflegehinweise</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {product.care.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Accordion>

            <Accordion title="Herkunft">
              <p>
                Entworfen und hergestellt im {product.madeIn}. Importiert und vertrieben in der EU durch Solofollia.
              </p>
            </Accordion>

            <Accordion title="Produktsicherheit">
              <p className="text-sm">
                <span className="placeholder-mark">[Platzhalter]</span> Angaben nach Art. 19 der Verordnung (EU) 2023/988
                (GPSR):
              </p>
              <dl className="mt-2 space-y-1 text-sm">
                <div>
                  <dt className="inline font-medium">Hersteller: </dt>
                  <dd className="inline">dollvovcinte, [Anschrift, Iran], [E-Mail]</dd>
                </div>
                <div>
                  <dt className="inline font-medium">Verantwortliche Person in der EU: </dt>
                  <dd className="inline">Solofollia, [Anschrift, Deutschland], [E-Mail]</dd>
                </div>
              </dl>
            </Accordion>

            <Accordion title="Größentabelle" id="groessen">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Körpermaße in Zentimetern (Platzhalter)</caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="py-2 font-medium">Größe</th>
                    <th scope="col" className="py-2 font-medium">Brust</th>
                    <th scope="col" className="py-2 font-medium">Taille</th>
                    <th scope="col" className="py-2 font-medium">Hüfte</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["XS", "80–84", "62–66", "88–92"],
                    ["S", "84–88", "66–70", "92–96"],
                    ["M", "88–92", "70–74", "96–100"],
                    ["L", "92–98", "74–80", "100–106"],
                    ["XL", "98–104", "80–86", "106–112"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-b border-line/60">
                      <th scope="row" className="py-1.5 font-medium">{r[0]}</th>
                      <td>{r[1]}</td>
                      <td>{r[2]}</td>
                      <td>{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-xs text-muted">Körpermaße in cm, Platzhalterwerte.</p>
            </Accordion>
          </div>
        </div>
      </div>

      <section className="mt-24" aria-labelledby="more-title">
        <h2 id="more-title" className="text-center text-4xl">
          Das könnte Ihnen auch gefallen
        </h2>
        <Divider className="mx-auto mt-6 w-40 text-saffron" />
        <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Accordion({ title, children, open, id }: { title: string; children: React.ReactNode; open?: boolean; id?: string }) {
  return (
    <details className="group scroll-mt-40" open={open} id={id}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-serif text-xl [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="font-sans text-lg transition-transform duration-500 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-6 text-[0.975rem] leading-relaxed">{children}</div>
    </details>
  );
}
