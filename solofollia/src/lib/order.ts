import type { OrderDraft } from "./payment";

/** sessionStorage key holding the last placed order for the confirmation page. */
export const LAST_ORDER_KEY = "solofollia.lastOrder";

export type StoredOrder = OrderDraft & {
  address: { firstName: string; lastName: string; street: string; extra: string; zip: string; city: string; country: string; email: string };
  shippingLabel: string;
  paymentLabel?: string;
};
