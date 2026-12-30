import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { categoryLabel, getProduct, LABEL, LABEL_SHORT, ORIGIN, products } from "@/data/products";
import { formatPrice } from "@/lib/money";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

const SIZE_TABLE = [
  ["XS", "34", "80", "64", "88"],
  ["S", "36", "84", "68", "92"],
  ["M", "38", "88", "72", "96"],
  ["L", "40", "92", "76", "100"],
  ["XL", "42", "96", "80", "104"],
];

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).concat(
    products.filter((p) => p.slug !== product.slug && p.category !== product.category),
  ).slice(0, 4);

  return (
    <>
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <nav aria-label="Brotkrumen" className="eyebrow py-6 text-muted">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/" className="link-underline">Start</Link> /</li>
            <li><Link href={`/shop?kategorie=${product.category}`} className="link-underline">{categoryLabel(product.category)}</Link> /</li>
            <li aria-current="page" className="text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-oxblood">
                {LABEL} · {LABEL_SHORT}
              </p>
              <h1 className="display mt-4 text-[3.4rem] leading-[0.9] md:text-[4.75rem]">{product.name}</h1>
              <p className="mt-4 text-lg text-muted italic font-[family-name:var(--font-display)]">{product.tagline}</p>

              <div className="mt-8 flex items-baseline justify-between border-t border-ink pt-5">
                <p className="text-2xl tabular-nums">{formatPrice(product.price)}</p>
                <p className="text-xs text-muted">
                  inkl. MwSt.,{" "}
                  <Link href="/versand-zahlung" className="underline underline-offset-2 hover:text-oxblood">
                    zzgl. Versand
                  </Link>
                </p>
              </div>

              <p className="mt-5 flex items-center gap-3 text-sm">
                <span aria-hidden="true" className="size-4 rounded-full border border-line" style={{ background: product.colour.hex }} />
                Farbe: {product.colour.name}
              </p>

              <div className="mt-8">
                <AddToCart product={product} />
              </div>

              <p className="mt-6 flex items-center gap-3 border-y border-line py-4 text-sm">
                <span className="eyebrow bg-oxblood px-2 py-1 text-[0.625rem] text-paper">Herkunft</span>
                <strong className="font-medium">{ORIGIN}</strong>
              </p>

              <div className="mt-2 divide-y divide-line border-b border-line">
                <Section title="Beschreibung" open>
                  <p className="leading-relaxed">{product.description}</p>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </Section>

                <Section title="Material & Zusammensetzung">
                  <table className="w-full text-left">
                    <caption className="sr-only">Faserzusammensetzung</caption>
                    <tbody>
                      {product.composition.map((c) => (
                        <tr key={c.part} className="border-b border-line last:border-0">
                          <th scope="row" className="py-2 pr-4 align-top font-normal text-muted">{c.part}</th>
                          <td className="py-2">
                            {c.fibres.map((f) => `${f.percent} % ${f.fibre}`).join(", ")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 text-xs text-muted">
                    Angabe der Textilfaserzusammensetzung gemäß Verordnung (EU) Nr. 1007/2011. Artikelnummer {product.sku}.
                  </p>
                </Section>

                <Section title="Pflegehinweise">
                  <ul className="list-disc space-y-1 pl-5">
                    {product.care.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </Section>

                <Section title="Größentabelle" id="groessen">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left tabular-nums">
                      <caption className="sr-only">Körpermaße in Zentimetern</caption>
                      <thead>
                        <tr className="eyebrow text-muted">
                          {["Größe", "DE", "Brust", "Taille", "Hüfte"].map((h) => (
                            <th key={h} scope="col" className="py-2 pr-3 font-medium">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_TABLE.map((r) => (
                          <tr key={r[0]} className="border-t border-line">
                            <th scope="row" className="py-2 pr-3 font-medium">{r[0]}</th>
                            {r.slice(1).map((v, i) => (
                              <td key={i} className="py-2 pr-3">{v}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-xs text-muted">Körpermaße in cm. Platzhalterwerte — durch DVCT-Maßtabelle ersetzen.</p>
                </Section>

                <Section title="Versand & Rückgabe">
                  <p className="leading-relaxed">
                    Versand innerhalb Deutschlands in 2–4 Werktagen, ab 300 € versandkostenfrei. 14 Tage Widerrufsrecht —
                    siehe <Link href="/widerruf" className="underline underline-offset-2">Widerrufsbelehrung</Link> und{" "}
                    <Link href="/versand-zahlung" className="underline underline-offset-2">Versand & Zahlung</Link>.
                  </p>
                </Section>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="mx-auto mt-32 max-w-[1600px] px-5 md:px-10">
        <h2 id="related-title" className="display border-b border-ink pb-4 text-huge">
          Dazu <em className="text-oxblood">passend</em>
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
          {related.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} index={i} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function Section({ title, children, open, id }: { title: string; children: React.ReactNode; open?: boolean; id?: string }) {
  return (
    <details id={id} open={open} className="group scroll-mt-28">
      <summary className="eyebrow flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-6 text-sm">{children}</div>
    </details>
  );
}
