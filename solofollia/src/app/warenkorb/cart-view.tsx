"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { OrderSummary } from "@/components/order-summary";
import { ProductPicture } from "@/components/picture";
import { formatPrice } from "@/lib/money";
import { computeTotals, MAX_QUANTITY, resolveLines } from "@/lib/order";

export function CartView() {
  const { lines, ready, setQuantity, remove } = useCart();
  const resolved = resolveLines(lines);
  const totals = computeTotals(resolved);

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <h1 className="display border-b border-rule pb-6 pt-12 text-5xl md:pt-20 md:text-6xl">Warenkorb</h1>

      {!ready ? (
        <div className="min-h-[40vh]" />
      ) : resolved.length === 0 ? (
        <div className="py-24 text-center">
          <p className="display text-3xl">Ihr Warenkorb ist leer.</p>
          <Link href="/shop" className="btn btn-secondary mt-10">
            Weiter einkaufen
          </Link>
        </div>
      ) : (
        <div className="grid gap-16 pt-10 lg:grid-cols-12">
          <ul className="lg:col-span-8" aria-label="Artikel im Warenkorb">
            {resolved.map((l) => (
              <li key={`${l.slug}-${l.size}`} className="flex gap-5 border-b border-rule py-6 first:pt-0 md:gap-8">
                <Link href={`/produkt/${l.slug}`} className="w-24 shrink-0 md:w-32" tabIndex={-1} aria-hidden="true">
                  <ProductPicture product={l.product} className="aspect-[3/4]" sizes="128px" />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h2 className="font-serif text-xl">
                      <Link href={`/produkt/${l.slug}`} className="link-quiet">
                        {l.product.name}
                      </Link>
                    </h2>
                    <p className="text-[0.8125rem] text-ash">{l.product.type}</p>
                    <p className="mt-3 text-[0.8125rem] text-ash">
                      Farbe: {l.product.colour.name} · Größe: {l.size}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-8 md:flex-col md:items-end">
                    <p className="tabular-nums">{formatPrice(l.lineTotalCents)}</p>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 text-[0.8125rem] text-ash">
                        Menge
                        <select
                          className="field !min-h-0 !w-14 !py-1 text-ink"
                          value={l.quantity}
                          onChange={(e) => setQuantity(l.slug, l.size, Number(e.target.value))}
                          aria-label={`Menge für ${l.product.name}, Größe ${l.size}`}
                        >
                          {Array.from({ length: MAX_QUANTITY }, (_, i) => i + 1).map((n) => (
                            <option key={n} value={n}>
                              {n}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button
                        type="button"
                        className="label link-underline text-ash"
                        onClick={() => remove(l.slug, l.size)}
                        aria-label={`${l.product.name}, Größe ${l.size}, entfernen`}
                      >
                        Entfernen
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside aria-label="Zusammenfassung" className="lg:col-span-4">
            <div className="bg-paper p-8 lg:sticky lg:top-28">
              <h2 className="label mb-6">Zusammenfassung</h2>
              <OrderSummary totals={totals} shippingKnown={false} />
              <Link href="/kasse" className="btn btn-primary mt-8 w-full">
                Zur Kasse
              </Link>
              <p className="mt-5 text-xs leading-relaxed text-ash">
                Kostenloser Standardversand ab 500 €. 14 Tage Widerrufsrecht.{" "}
                <Link href="/versand-zahlung" className="link-underline">
                  Versand & Zahlung
                </Link>
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
