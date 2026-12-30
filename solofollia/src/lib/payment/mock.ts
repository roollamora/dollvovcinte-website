import type { OrderDraft, PaymentMethod, PaymentProvider, PaymentResult } from "./types";

const METHODS: PaymentMethod[] = [
  { id: "card", label: "Kreditkarte", description: "Visa, Mastercard, American Express" },
  { id: "paypal", label: "PayPal", description: "Weiterleitung zu PayPal (simuliert)" },
  { id: "prepayment", label: "Vorkasse", description: "Überweisung nach Bestelleingang" },
];

/** Development-only provider: no money moves, every payment succeeds after a short delay. */
export const mockPaymentProvider: PaymentProvider = {
  id: "mock",
  displayName: "Test-Zahlungsanbieter",
  isTestMode: true,

  async listMethods() {
    return METHODS;
  },

  async pay(order: OrderDraft): Promise<PaymentResult> {
    await new Promise((resolve) => setTimeout(resolve, 900));
    if (!METHODS.some((m) => m.id === order.methodId)) {
      return { status: "failed", message: "Unbekannte Zahlungsart." };
    }
    return { status: "succeeded", paymentId: `mock_${order.orderNumber}` };
  },
};
