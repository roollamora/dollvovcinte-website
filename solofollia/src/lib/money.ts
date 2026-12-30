export const VAT_RATE = 0.19;

const eur = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

export function formatPrice(cents: number): string {
  return eur.format(cents / 100);
}

/** MwSt.-Anteil eines Bruttobetrags (in Cent, gerundet). */
export function vatShare(grossCents: number, rate = VAT_RATE): number {
  return Math.round(grossCents - grossCents / (1 + rate));
}
