"use client";

import Link from "next/link";
import { Artwork } from "@/components/Artwork";
import { CART_MAX_QTY, useCart } from "@/components/CartProvider";
import { OrderSummary } from "@/components/OrderSummary";
import { formatPrice } from "@/lib/money";
import { SHIPPING_METHODS } from "@/lib/shipping";
import { computeTotals } from "@/lib/totals";

export function CartView() {
  const { lines, subtotal, count, ready, setQuantity, remove } = useCart();
  const totals = computeTotals(subtotal, SHIPPING_METHODS[0]);

  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-10">
      <h1 className="display pt-14 pb-10 text-giant md:pt-20">
        Warenkorb{ready && count > 0 && <sup className="eyebrow ml-3 align-super text-sm text-muted">{count}</sup>}
      </h1>

      {!ready ? (
        <p className="py-20 text-muted">Warenkorb wird geladen …</p>
      ) : lines.length === 0 ? (
        <div className="border-t border-ink py-24">
          <p className="display text-5xl italic">Ihr Warenkorb ist leer.</p>
          <Link href="/shop" className="btn btn-primary mt-10">
            Zur Kollektion
          </Link>
        </div>
      ) : (
        <div className="grid gap-14 lg:grid-cols-12">
          <ul className="border-t border-ink lg:col-span-8" aria-label="Artikel im Warenkorb">
            {lines.map((l) => {
              const img = l.product.images[0];
              return (
                <li key={`${l.slug}-${l.size}`} className="grid grid-cols-[6rem_1fr] gap-5 border-b border-line py-6 md:grid-cols-[8rem_1fr]">
                  <Link href={`/produkt/${l.slug}`} className="relative block aspect-[3/4]" tabIndex={-1} aria-hidden="true">
                    <Artwork src={img.src} alt="" tone={l.product.colour.hex} motif={l.product.motif} view={img.view} sizes="128px" bare />
                  </Link>
                  <div className="flex flex-col justify-between gap-4 md:flex-row">
                    <div>
                      <h2 className="display text-3xl leading-none">
                        <Link href={`/produkt/${l.slug}`} className="link-underline">
                          {l.product.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm text-muted">
                        Größe {l.size} · {l.product.colour.name} · {formatPrice(l.product.price)}
                      </p>
                      <p className="mt-1 text-xs text-muted">Hergestellt im Iran</p>
                    </div>
                    <div className="flex items-center gap-6 md:flex-col md:items-end md:justify-between">
                      <p className="tabular-nums">{formatPrice(l.lineTotal)}</p>
                      <div className="flex items-center gap-5">
                        <label className="flex items-center gap-2 text-sm">
                          <span className="eyebrow text-muted">Menge</span>
                          <select
                            value={l.quantity}
                            onChange={(e) => setQuantity(l.slug, l.size, Number(e.target.value))}
                            className="border-b border-ink bg-transparent py-1"
                            aria-label={`Menge für ${l.product.name}, Größe ${l.size}`}
                          >
                            {Array.from({ length: CART_MAX_QTY }, (_, i) => i + 1).map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          onClick={() => remove(l.slug, l.size)}
                          className="eyebrow link-underline text-oxblood"
                          aria-label={`${l.product.name}, Größe ${l.size}, entfernen`}
                        >
                          Entfernen
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside aria-labelledby="summary-title" className="lg:col-span-4">
            <div className="bg-paper p-6 md:p-8 lg:sticky lg:top-28">
              <h2 id="summary-title" className="eyebrow mb-6">
                Zusammenfassung
              </h2>
              <OrderSummary {...totals} shippingLabel="Standardversand (DE)" />
              {totals.shipping > 0 && (
                <p className="mt-4 text-xs text-muted">
                  Noch {formatPrice((SHIPPING_METHODS[0].freeFrom ?? 0) - subtotal)} bis zum kostenlosen Versand.
                </p>
              )}
              <Link href="/kasse" className="btn btn-primary mt-8 w-full">
                Zur Kasse
              </Link>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                Alle Preise inkl. 19 % MwSt. Versandkosten für andere Länder und Expressversand werden an der Kasse berechnet.{" "}
                <Link href="/versand-zahlung" className="underline underline-offset-2">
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
