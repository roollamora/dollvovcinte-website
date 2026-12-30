/**
 * Provider-agnostic payment contract. The checkout only talks to this
 * interface; swap the implementation in `./index.ts` for Stripe, Shopify,
 * PayPal, etc. without touching any UI.
 */

export type PaymentMethodId = "card" | "paypal" | "invoice" | "prepayment";

export interface PaymentMethodInfo {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export interface PaymentRequest {
  orderNumber: string;
  amountCents: number;
  currency: "EUR";
  method: PaymentMethodId;
  customerEmail: string;
  description: string;
}

export type PaymentResult =
  | { status: "succeeded"; reference: string }
  /** Provider needs the customer to complete a hosted step (3-D Secure, PayPal, Stripe Checkout …) */
  | { status: "redirect"; reference: string; redirectUrl: string }
  /** Payment will arrive later, e.g. bank transfer */
  | { status: "pending"; reference: string; instructions: string }
  | { status: "failed"; message: string };

export interface PaymentProvider {
  readonly id: string;
  readonly isTestMode: boolean;
  listMethods(): PaymentMethodInfo[];
  createPayment(request: PaymentRequest): Promise<PaymentResult>;
}
