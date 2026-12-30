import { getProduct, type Product } from "@/data/products";
import { vatShare } from "./money";
import { shippingCost, type ShippingMethod } from "./shipping";

export interface CartLine {
  slug: string;
  size: string;
  quantity: number;
}

export interface ResolvedLine extends CartLine {
  product: Product;
  lineTotalCents: number;
}

export interface Totals {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  vatCents: number;
}

export const MAX_QUANTITY = 5;

export function resolveLines(lines: CartLine[]): ResolvedLine[] {
  return lines.flatMap((l) => {
    const product = getProduct(l.slug);
    if (!product || !product.sizes.includes(l.size)) return [];
    const quantity = Math.max(1, Math.min(MAX_QUANTITY, Math.floor(l.quantity)));
    return [{ ...l, quantity, product, lineTotalCents: product.priceCents * quantity }];
  });
}

export function computeTotals(lines: ResolvedLine[], shippingMethod?: ShippingMethod["id"]): Totals {
  const subtotalCents = lines.reduce((s, l) => s + l.lineTotalCents, 0);
  const shippingCents = shippingMethod && subtotalCents > 0 ? shippingCost(shippingMethod, subtotalCents) : 0;
  const totalCents = subtotalCents + shippingCents;
  return { subtotalCents, shippingCents, totalCents, vatCents: vatShare(totalCents) };
}

export interface Address {
  email: string;
  firstName: string;
  lastName: string;
  street: string;
  addition?: string;
  postalCode: string;
  city: string;
  country: string;
  phone?: string;
}

/** Stored in sessionStorage for the confirmation page. */
export interface PlacedOrder {
  orderNumber: string;
  placedAt: string;
  email: string;
  address: Address;
  lines: { name: string; type: string; size: string; quantity: number; lineTotalCents: number }[];
  totals: Totals;
  shippingLabel: string;
  paymentLabel: string;
  paymentStatus: "succeeded" | "pending";
  paymentInstructions?: string;
  testMode: boolean;
}

export const LAST_ORDER_KEY = "solofollia:last-order";
