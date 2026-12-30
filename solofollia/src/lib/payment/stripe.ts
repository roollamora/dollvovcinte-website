import type { PaymentProvider } from "./types";

/**
 * Vorlage für die Stripe-Anbindung (nicht aktiv).
 *
 * Empfohlener Weg: Eine Route Handler-Datei `src/app/api/checkout/route.ts` erstellt serverseitig
 * eine Stripe Checkout Session (geheimer Schlüssel nur auf dem Server) und gibt deren URL zurück.
 * Diese Implementierung ruft die Route auf und liefert `{ status: "redirect" }`.
 * Der Bestellstatus wird anschließend über einen Stripe-Webhook bestätigt.
 *
 * Vor der Aktivierung klären: Zulässigkeit von Waren iranischen Ursprungs beim Anbieter (siehe README).
 */
export const stripeProvider: PaymentProvider = {
  id: "stripe",
  name: "Stripe",
  methods: [{ id: "card", label: "Kreditkarte", description: "über Stripe" }],
  async createPayment(input) {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) return { status: "failed", error: "Zahlung konnte nicht gestartet werden." };
    const data = (await res.json()) as { id: string; url: string };
    return { status: "redirect", paymentId: data.id, redirectUrl: data.url };
  },
};
