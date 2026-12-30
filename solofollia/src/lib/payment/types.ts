/**
 * Payment abstraction. The checkout only talks to `PaymentProvider`, so the
 * mock can be replaced with Stripe, PayPal, Shopify Checkout etc. by adding a
 * new implementation and switching it in `src/lib/payment/index.ts`.
 *
 * Real providers must run the sensitive parts (creating PaymentIntents,
 * webhooks, secret keys) on the server, e.g. in a Next.js Route Handler under
 * `src/app/api/`. Never ship secret keys to the browser.
 */

export type PaymentMethodId = string;

export type PaymentMethod = {
  id: PaymentMethodId;
  label: string;
  description: string;
};

export type OrderLine = {
  sku: string;
  name: string;
  size: string;
  quantity: number;
  /** Gross unit price in cents. */
  unitPrice: number;
};

export type OrderDraft = {
  orderNumber: string;
  currency: "EUR";
  lines: OrderLine[];
  /** All amounts gross in cents. */
  subtotal: number;
  shipping: number;
  total: number;
  vat: number;
  email: string;
  methodId: PaymentMethodId;
};

export type PaymentResult =
  | { status: "succeeded"; paymentId: string }
  | { status: "requires_action"; redirectUrl: string }
  | { status: "failed"; message: string };

export interface PaymentProvider {
  readonly id: string;
  readonly displayName: string;
  /** True for the development mock — the UI shows a "Testmodus" notice. */
  readonly isTestMode: boolean;
  listMethods(): Promise<PaymentMethod[]>;
  /** Authorise / charge the order. */
  pay(order: OrderDraft): Promise<PaymentResult>;
}
