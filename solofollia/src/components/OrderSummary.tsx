import { formatPrice } from "@/lib/money";

type Props = {
  subtotal: number;
  shipping: number;
  total: number;
  vat: number;
  shippingLabel?: string;
};

export function OrderSummary({ subtotal, shipping, total, vat, shippingLabel = "Versand" }: Props) {
  return (
    <dl className="space-y-3 text-sm tabular-nums">
      <div className="flex justify-between">
        <dt>Zwischensumme</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>{shippingLabel}</dt>
        <dd>{shipping === 0 ? "kostenlos" : formatPrice(shipping)}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-ink pt-4">
        <dt className="eyebrow">Gesamtsumme</dt>
        <dd className="display text-3xl">{formatPrice(total)}</dd>
      </div>
      <div className="flex justify-between text-muted">
        <dt>darin enthaltene MwSt. (19 %)</dt>
        <dd>{formatPrice(vat)}</dd>
      </div>
    </dl>
  );
}
