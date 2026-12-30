"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { OrderSummary } from "@/components/order-summary";
import { formatPrice } from "@/lib/money";
import { LAST_ORDER_KEY, type PlacedOrder } from "@/lib/order";

export function Confirmation() {
  const [order, setOrder] = useState<PlacedOrder | null | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_KEY);
      setOrder(raw ? JSON.parse(raw) : null);
    } catch {
      setOrder(null);
    }
  }, []);

  if (order === undefined) return <div className="min-h-[60vh]" />;

  if (order === null) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-32 text-center">
        <h1 className="display text-4xl">Keine Bestellung gefunden.</h1>
        <Link href="/shop" className="btn btn-secondary mt-10">
          Zum Shop
        </Link>
      </div>
    );
  }

  const placed = new Date(order.placedAt).toLocaleString("de-DE", { dateStyle: "long", timeStyle: "short" });

  return (
    <div className="mx-auto max-w-3xl px-5 pt-16 md:pt-24">
      <p className="label text-clay">Bestellung {order.orderNumber}</p>
      <h1 className="display mt-6 text-5xl md:text-6xl">Vielen Dank.</h1>
      <p className="mt-6 max-w-lg text-[0.9375rem] leading-relaxed text-ash">
        Ihre Bestellung vom {placed} ist bei uns eingegangen. Eine Bestätigung senden wir an{" "}
        <span className="text-ink">{order.email}</span>.
      </p>

      {order.testMode && (
        <p className="mt-8 border-l-2 border-clay bg-paper px-4 py-3 text-[0.8125rem] text-ash">
          Testbestellung: Diese Bestellung wurde mit dem Demo-Zahlungsanbieter erstellt. Es wurde nichts belastet und nichts versendet.
        </p>
      )}
      {order.paymentStatus === "pending" && order.paymentInstructions && (
        <p className="mt-6 text-[0.8125rem] text-ash">{order.paymentInstructions}</p>
      )}

      <div className="mt-14 grid gap-10 border-t border-rule pt-10 sm:grid-cols-3">
        <div>
          <h2 className="label mb-3">Lieferadresse</h2>
          <p className="text-[0.8125rem] leading-relaxed text-ash">
            {order.address.firstName} {order.address.lastName}
            <br />
            {order.address.street}
            <br />
            {order.address.postalCode} {order.address.city}
            <br />
            {order.address.country}
          </p>
        </div>
        <div>
          <h2 className="label mb-3">Versand</h2>
          <p className="text-[0.8125rem] text-ash">{order.shippingLabel}</p>
        </div>
        <div>
          <h2 className="label mb-3">Zahlung</h2>
          <p className="text-[0.8125rem] text-ash">{order.paymentLabel}</p>
        </div>
      </div>

      <ul className="mt-12 border-t border-rule">
        {order.lines.map((l, i) => (
          <li key={i} className="flex justify-between gap-4 border-b border-rule py-4 text-[0.8125rem]">
            <span>
              <span className="font-serif text-base">{l.name}</span> – {l.type}
              <span className="block text-ash">
                Größe {l.size} · Menge {l.quantity}
              </span>
            </span>
            <span className="tabular-nums">{formatPrice(l.lineTotalCents)}</span>
          </li>
        ))}
      </ul>
      <div className="ml-auto mt-8 max-w-sm">
        <OrderSummary totals={order.totals} shippingKnown />
      </div>

      <div className="mt-16 text-center">
        <Link href="/shop" className="btn btn-secondary">
          Weiter einkaufen
        </Link>
      </div>
    </div>
  );
}
