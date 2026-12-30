import type { Totals } from "@/lib/order";
import { formatPrice } from "@/lib/money";

export function OrderSummary({ totals, shippingKnown }: { totals: Totals; shippingKnown: boolean }) {
  return (
    <dl className="space-y-3 text-[0.8125rem]">
      <div className="flex justify-between">
        <dt className="text-ash">Zwischensumme</dt>
        <dd className="tabular-nums">{formatPrice(totals.subtotalCents)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-ash">Versand</dt>
        <dd className="tabular-nums">
          {shippingKnown ? (totals.shippingCents === 0 ? "Kostenlos" : formatPrice(totals.shippingCents)) : "Wird an der Kasse berechnet"}
        </dd>
      </div>
      <div className="flex justify-between border-t border-rule pt-4 text-[0.9375rem]">
        <dt>Gesamtsumme</dt>
        <dd className="tabular-nums">{formatPrice(totals.totalCents)}</dd>
      </div>
      <div className="flex justify-between text-xs text-ash">
        <dt>darin enthaltene MwSt. (19 %)</dt>
        <dd className="tabular-nums">{formatPrice(totals.vatCents)}</dd>
      </div>
    </dl>
  );
}
