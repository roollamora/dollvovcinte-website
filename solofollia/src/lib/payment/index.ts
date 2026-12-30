import { mockProvider } from "./mock";
import { stripeProvider } from "./stripe";
import type { PaymentProvider } from "./types";

const providers: Record<string, PaymentProvider> = {
  mock: mockProvider,
  stripe: stripeProvider,
};

/** Aktiver Anbieter über `NEXT_PUBLIC_PAYMENT_PROVIDER` (Standard: mock). */
export function getPaymentProvider(): PaymentProvider {
  const id = process.env.NEXT_PUBLIC_PAYMENT_PROVIDER ?? "mock";
  return providers[id] ?? mockProvider;
}

export type * from "./types";
