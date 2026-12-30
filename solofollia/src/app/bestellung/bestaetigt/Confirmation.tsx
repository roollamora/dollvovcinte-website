"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/money";
import { Divider, GirihPattern, Star } from "@/components/Ornament";
import { LAST_ORDER_KEY } from "@/lib/order";

interface StoredOrder {
  orderNumber: string;
  email: string;
  name: string;
  totalCents: number;
  method?: string;
  instructions?: string;
  lines: { name: string; size: string; quantity: number; totalCents: number }[];
}

export function Confirmation() {
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_KEY);
      if (raw) setOrder(JSON.parse(raw) as StoredOrder);
    } catch {
      /* ignorieren */
    }
    setLoaded(true);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <GirihPattern className="text-sand-deep opacity-30" scale={88} />
      <div className="relative mx-auto max-w-2xl px-5 py-20 text-center">
        <Star size={28} className="mx-auto text-saffron" />
        <h1 className="mt-6 text-5xl md:text-6xl">Vielen Dank.</h1>
        {!loaded ? null : order ? (
          <>
            <p className="mt-5 text-lg">
              {order.name}, Ihre Bestellung <strong className="font-medium">{order.orderNumber}</strong> ist eingegangen.
            </p>
            <p className="mt-2 text-muted">Eine Bestätigung senden wir an {order.email}. (Demo – es wird keine E-Mail verschickt.)</p>
            <Divider className="mx-auto my-10 w-40 text-saffron" />
            <ul className="space-y-2 text-left">
              {order.lines.map((l, i) => (
                <li key={i} className="flex justify-between gap-4 border-b border-line pb-2">
                  <span>
                    {l.quantity} × {l.name} ({l.size})
                  </span>
                  <span>{formatPrice(l.totalCents)}</span>
                </li>
              ))}
              <li className="flex justify-between pt-2 font-serif text-2xl">
                <span>Gesamt</span>
                <span>{formatPrice(order.totalCents)}</span>
              </li>
            </ul>
            {order.method && <p className="mt-4 text-left text-sm text-muted">Zahlungsart: {order.method}</p>}
            {order.instructions && <p className="mt-4 bg-sand/60 p-4 text-left text-sm">{order.instructions}</p>}
          </>
        ) : (
          <p className="mt-5 text-muted">Ihre Bestellung wurde übermittelt.</p>
        )}
        <Link href="/shop" className="btn btn-ghost mt-12">
          Weiter einkaufen
        </Link>
      </div>
    </div>
  );
}
