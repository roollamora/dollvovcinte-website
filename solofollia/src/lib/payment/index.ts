import "server-only";
import { MockPaymentProvider } from "./mock";
import type { PaymentProvider } from "./types";

/**
 * Swap point. To go live, implement `PaymentProvider` in e.g. `./stripe.ts`
 * and return it here (selected via `PAYMENT_PROVIDER` env var).
 */
export function getPaymentProvider(): PaymentProvider {
  switch (process.env.PAYMENT_PROVIDER) {
    // case "stripe": return new StripePaymentProvider(process.env.STRIPE_SECRET_KEY!);
    default:
      return new MockPaymentProvider();
  }
}

export type * from "./types";
