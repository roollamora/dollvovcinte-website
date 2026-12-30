"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/money";
import { FREE_SHIPPING_DE_CENTS } from "@/lib/shipping";
import { Visual } from "@/components/Visual";
import { Divider } from "@/components/Ornament";
import { OrderSummary } from "@/components/OrderSummary";

export default function CartPage() {
  const { lines, ready, subtotalCents, setQuantity, remove } = useCart();

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <header className="text-center">
        <h1 className="text-5xl md:text-6xl">Warenkorb</h1>
        <Divider className="mx-auto mt-6 w-40 text-saffron" />
      </header>

      {!ready ? (
        <div className="min-h-[30vh]" />
      ) : lines.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl">Ihr Warenkorb ist leer.</p>
          <Link href="/shop" className="btn btn-primary mt-8">
            Zur Kollektion
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_22rem]">
          <section aria-labelledby="items-title">
            <h2 id="items-title" className="sr-only">
              Artikel
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {lines.map((l) => (
                <li key={`${l.slug}-${l.size}`} className="grid grid-cols-[6rem_1fr] gap-5 py-6 sm:grid-cols-[7.5rem_1fr]">
                  <div className="relative aspect-[3/4]">
                    <Visual
                      src={l.product.photos[0]}
                      alt={l.product.name}
                      tone={l.product.colour.hex}
                      silhouette={l.product.category}
                      sizes="120px"
                      className="arch absolute inset-0"
                    />
                  </div>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row">
                    <div>
                      <h3 className="font-serif text-2xl">
                        <Link href={`/produkt/${l.slug}`} className="link-underline">
                          {l.product.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {l.product.colour.name} · Größe {l.size}
                      </p>
                      <p className="mt-1 text-sm text-muted">Einzelpreis {formatPrice(l.product.priceCents)}</p>
                      <div className="mt-4 flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm">
                          <span className="text-muted">Menge</span>
                          <select
                            className="field min-h-10 w-20 py-1"
                            value={l.quantity}
                            onChange={(e) => setQuantity(l.slug, l.size, Number(e.target.value))}
                            aria-label={`Menge für ${l.product.name}, Größe ${l.size}`}
                          >
                            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          className="link-underline text-sm"
                          onClick={() => remove(l.slug, l.size)}
                          aria-label={`${l.product.name}, Größe ${l.size} entfernen`}
                        >
                          Entfernen
                        </button>
                      </div>
                    </div>
                    <p className="text-lg sm:text-right">{formatPrice(l.lineTotalCents)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <aside aria-labelledby="summary-title" className="h-fit bg-ivory-deep p-6 lg:sticky lg:top-36">
            <h2 id="summary-title" className="mb-5 text-3xl">
              Übersicht
            </h2>
            <OrderSummary subtotalCents={subtotalCents} />
            <p className="mt-4 text-sm text-muted">
              {subtotalCents >= FREE_SHIPPING_DE_CENTS
                ? "Ihre Bestellung wird innerhalb Deutschlands kostenfrei versendet."
                : `Noch ${formatPrice(FREE_SHIPPING_DE_CENTS - subtotalCents)} bis zum kostenfreien Versand in Deutschland.`}
            </p>
            <Link href="/kasse" className="btn btn-primary mt-6 w-full">
              Zur Kasse
            </Link>
            <p className="mt-4 text-xs text-muted">
              Alle Preise inkl. 19 % MwSt.{" "}
              <Link href="/versand-zahlung" className="underline">
                Versand & Zahlung
              </Link>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
