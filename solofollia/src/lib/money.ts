export const VAT_RATE = 0.19;

const eur = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

/** Format euro cents, e.g. 129000 → "1.290,00 €". */
export function formatPrice(cents: number) {
  return eur.format(cents / 100);
}

/** VAT contained in a gross amount (cents). */
export function vatShare(grossCents: number, rate = VAT_RATE) {
  return Math.round(grossCents - grossCents / (1 + rate));
}
