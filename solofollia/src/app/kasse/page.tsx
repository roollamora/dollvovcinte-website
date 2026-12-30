import type { Metadata } from "next";
import { getPaymentProvider } from "@/lib/payment";
import { CheckoutFlow } from "./checkout-flow";

export const metadata: Metadata = { title: "Kasse", robots: { index: false } };

export default function CheckoutPage() {
  const provider = getPaymentProvider();
  return <CheckoutFlow paymentMethods={provider.listMethods()} testMode={provider.isTestMode} />;
}
