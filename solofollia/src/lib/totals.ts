import { vatShare } from "./money";
import { shippingCost, type ShippingMethod } from "./shipping";

export function computeTotals(subtotal: number, method: ShippingMethod) {
  const shipping = subtotal > 0 ? shippingCost(method, subtotal) : 0;
  const total = subtotal + shipping;
  return { subtotal, shipping, total, vat: vatShare(total) };
}
