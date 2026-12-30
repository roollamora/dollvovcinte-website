export interface ShippingMethod {
  id: "standard" | "express";
  label: string;
  description: string;
  priceCents: number;
  /** Order value (gross) from which the method is free; undefined = never free */
  freeFromCents?: number;
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    label: "Standardversand",
    description: "DHL, 2–4 Werktage innerhalb Deutschlands",
    priceCents: 900,
    freeFromCents: 50000,
  },
  {
    id: "express",
    label: "Expressversand",
    description: "DHL Express, 1–2 Werktage",
    priceCents: 2500,
  },
];

export function shippingCost(methodId: ShippingMethod["id"], subtotalCents: number): number {
  const m = shippingMethods.find((s) => s.id === methodId) ?? shippingMethods[0];
  if (m.freeFromCents !== undefined && subtotalCents >= m.freeFromCents) return 0;
  return m.priceCents;
}

export const shippingCountries = [
  "Deutschland",
  "Österreich",
  "Belgien",
  "Dänemark",
  "Frankreich",
  "Italien",
  "Luxemburg",
  "Niederlande",
  "Spanien",
  "Schweden",
];
