import { mockPaymentProvider } from "./mock";
import type { PaymentProvider } from "./types";

/**
 * The active payment provider. To go live, implement `PaymentProvider`
 * (e.g. `stripe.ts` calling a Route Handler that creates a PaymentIntent)
 * and return it here. See README → "Weg zu Stripe / Shopify".
 */
export const paymentProvider: PaymentProvider = mockPaymentProvider;

export type * from "./types";
