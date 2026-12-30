import type { PaymentMethodInfo, PaymentProvider, PaymentRequest, PaymentResult } from "./types";

const methods: PaymentMethodInfo[] = [
  { id: "card", label: "Kreditkarte", description: "Visa, Mastercard, American Express" },
  { id: "paypal", label: "PayPal", description: "Weiterleitung zu PayPal" },
  { id: "prepayment", label: "Vorkasse", description: "Überweisung nach Bestelleingang" },
];

/** Simulates a provider. No payment data is collected or transmitted. */
export class MockPaymentProvider implements PaymentProvider {
  readonly id = "mock";
  readonly isTestMode = true;

  listMethods(): PaymentMethodInfo[] {
    return methods;
  }

  async createPayment(request: PaymentRequest): Promise<PaymentResult> {
    await new Promise((r) => setTimeout(r, 400));
    const reference = `MOCK-${request.orderNumber}`;

    if (request.amountCents <= 0) return { status: "failed", message: "Ungültiger Betrag." };

    if (request.method === "prepayment") {
      return {
        status: "pending",
        reference,
        instructions: `Bitte überweisen Sie den Betrag unter Angabe der Bestellnummer ${request.orderNumber}. Die Bankverbindung erhalten Sie per E-Mail.`,
      };
    }
    return { status: "succeeded", reference };
  }
}
