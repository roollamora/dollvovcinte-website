import { formatPrice, vatShare } from "@/lib/money";

export function OrderSummary({
  subtotalCents,
  shippingCents,
  shippingLabel,
}: {
  subtotalCents: number;
  /** undefined = wird im Checkout berechnet */
  shippingCents?: number;
  shippingLabel?: string;
}) {
  const total = subtotalCents + (shippingCents ?? 0);
  return (
    <dl className="space-y-3 text-[0.975rem]">
      <div className="flex justify-between">
        <dt>Zwischensumme</dt>
        <dd>{formatPrice(subtotalCents)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Versand{shippingLabel ? ` (${shippingLabel})` : ""}</dt>
        <dd>
          {shippingCents === undefined ? (
            <span className="text-muted">im nächsten Schritt</span>
          ) : shippingCents === 0 ? (
            "kostenfrei"
          ) : (
            formatPrice(shippingCents)
          )}
        </dd>
      </div>
      <div className="flex justify-between border-t border-line pt-3 font-serif text-2xl">
        <dt>Gesamtsumme</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
      <div className="flex justify-between text-sm text-muted">
        <dt>darin enthaltene MwSt. (19 %)</dt>
        <dd>{formatPrice(vatShare(total))}</dd>
      </div>
    </dl>
  );
}
