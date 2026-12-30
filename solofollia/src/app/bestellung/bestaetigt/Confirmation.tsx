"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OrderSummary } from "@/components/OrderSummary";
import { formatPrice } from "@/lib/money";
import { LAST_ORDER_KEY, type StoredOrder } from "@/lib/order";

export function Confirmation() {
  const [order, setOrder] = useState<StoredOrder | null | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_KEY);
      setOrder(raw ? (JSON.parse(raw) as StoredOrder) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (order === undefined) return <p className="mx-auto max-w-[1600px] px-5 py-32 text-muted md:px-10">Lade Bestellung …</p>;

  if (order === null) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
        <h1 className="display text-giant">Keine Bestellung gefunden.</h1>
        <Link href="/shop" className="btn btn-primary mt-10">
          Zur Kollektion
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="on-dark bg-oxblood text-paper">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-28">
          <p className="eyebrow">Bestellnummer {order.orderNumber}</p>
          <h1 className="display mt-6 text-giant">
            Vielen Dank,
            <br />
            <em className="text-saffron">{order.address.firstName}.</em>
          </h1>
          <p className="mt-8 max-w-xl leading-relaxed text-paper/90">
            Ihre Bestellung ist bei uns eingegangen. Eine Bestätigung senden wir an {order.address.email}. Sobald Ihr Paket unterwegs
            ist, erhalten Sie eine Versandbenachrichtigung.
          </p>
          <p className="mt-4 text-xs text-paper/80">
            Hinweis: Dies ist eine Testbestellung — es wurde keine Zahlung ausgelöst und keine E-Mail versendet.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="eyebrow">Artikel</h2>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {order.lines.map((l) => (
              <li key={`${l.sku}-${l.size}`} className="flex justify-between gap-4 py-4 text-sm">
                <span>
                  {l.quantity} × <span className="font-medium">{l.name}</span> — Größe {l.size}
                </span>
                <span className="tabular-nums">{formatPrice(l.unitPrice * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-8 sm:grid-cols-3 text-sm leading-relaxed">
            <div>
              <h3 className="eyebrow">Lieferadresse</h3>
              <p className="mt-3">
                {order.address.firstName} {order.address.lastName}
                <br />
                {order.address.street}
                <br />
                {order.address.zip} {order.address.city}
              </p>
            </div>
            <div>
              <h3 className="eyebrow">Versand</h3>
              <p className="mt-3">{order.shippingLabel}</p>
            </div>
            <div>
              <h3 className="eyebrow">Zahlung</h3>
              <p className="mt-3">{order.paymentLabel}</p>
            </div>
          </div>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="bg-paper p-6 md:p-8">
            <OrderSummary subtotal={order.subtotal} shipping={order.shipping} total={order.total} vat={order.vat} />
          </div>
          <Link href="/shop" className="btn btn-outline mt-6 w-full">
            Weiter einkaufen
          </Link>
        </aside>
      </div>
    </div>
  );
}
