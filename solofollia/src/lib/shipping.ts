/** Placeholder shipping table. Prices are gross (incl. VAT) in euro cents. */
export type ShippingMethod = {
  id: "standard" | "express";
  label: string;
  description: string;
  price: number;
  freeFrom?: number;
};

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: "standard",
    label: "Standardversand (DHL)",
    description: "Lieferung in 2–4 Werktagen innerhalb Deutschlands",
    price: 990,
    freeFrom: 30000,
  },
  {
    id: "express",
    label: "Expressversand (DHL Express)",
    description: "Lieferung am nächsten Werktag bei Bestellung bis 12 Uhr",
    price: 2490,
  },
];

export function shippingCost(method: ShippingMethod, subtotal: number) {
  return method.freeFrom !== undefined && subtotal >= method.freeFrom ? 0 : method.price;
}

export const COUNTRIES = [
  { code: "DE", name: "Deutschland" },
  { code: "AT", name: "Österreich" },
  { code: "NL", name: "Niederlande" },
  { code: "BE", name: "Belgien" },
  { code: "FR", name: "Frankreich" },
  { code: "IT", name: "Italien" },
  { code: "LU", name: "Luxemburg" },
];
