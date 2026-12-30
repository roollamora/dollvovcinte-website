export interface ShippingOption {
  id: string;
  label: string;
  description: string;
  priceCents: number;
  /** Versandkostenfrei ab diesem Warenwert (Cent); undefined = nie */
  freeFromCents?: number;
  countries: string[];
}

export const countries = [
  { code: "DE", name: "Deutschland" },
  { code: "AT", name: "Österreich" },
  { code: "NL", name: "Niederlande" },
  { code: "BE", name: "Belgien" },
  { code: "FR", name: "Frankreich" },
  { code: "IT", name: "Italien" },
  { code: "ES", name: "Spanien" },
  { code: "LU", name: "Luxemburg" },
  { code: "DK", name: "Dänemark" },
] as const;

const EU_ONLY = ["AT", "NL", "BE", "FR", "IT", "ES", "LU", "DK"];

/** Platzhalter-Versandarten. Preise und Laufzeiten vor Livegang mit dem Versanddienstleister abstimmen. */
export const shippingOptions: ShippingOption[] = [
  {
    id: "standard-de",
    label: "Standardversand",
    description: "2–4 Werktage, versichert",
    priceCents: 990,
    freeFromCents: 30000,
    countries: ["DE"],
  },
  {
    id: "express-de",
    label: "Expressversand",
    description: "1–2 Werktage, versichert",
    priceCents: 2490,
    countries: ["DE"],
  },
  {
    id: "standard-eu",
    label: "Versand in die EU",
    description: "4–7 Werktage, versichert",
    priceCents: 1990,
    freeFromCents: 50000,
    countries: EU_ONLY,
  },
];

export function optionsForCountry(code: string): ShippingOption[] {
  return shippingOptions.filter((o) => o.countries.includes(code));
}

export function shippingCost(option: ShippingOption, subtotalCents: number): number {
  if (option.freeFromCents !== undefined && subtotalCents >= option.freeFromCents) return 0;
  return option.priceCents;
}

export const FREE_SHIPPING_DE_CENTS = 30000;
