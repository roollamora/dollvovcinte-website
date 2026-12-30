import type { PaymentProvider } from "./types";

/** Demo-Anbieter: bucht nichts, simuliert nur eine kurze Verarbeitung. */
export const mockProvider: PaymentProvider = {
  id: "mock",
  name: "Demo-Zahlung (keine echte Buchung)",
  methods: [
    { id: "card", label: "Kreditkarte", description: "Visa, Mastercard, American Express" },
    { id: "paypal", label: "PayPal", description: "Weiterleitung zu PayPal" },
    { id: "klarna", label: "Rechnung", description: "Zahlung innerhalb von 14 Tagen" },
    { id: "prepayment", label: "Vorkasse", description: "Überweisung, Versand nach Zahlungseingang" },
  ],
  async createPayment(input) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    const paymentId = `mock_${input.orderNumber}`;
    if (input.method === "prepayment") {
      return {
        status: "pending",
        paymentId,
        instructions: `Bitte überweisen Sie ${(input.amountCents / 100).toFixed(2).replace(".", ",")} € unter Angabe der Bestellnummer ${input.orderNumber}. (Demo – keine echten Bankdaten)`,
      };
    }
    return { status: "succeeded", paymentId };
  },
};
