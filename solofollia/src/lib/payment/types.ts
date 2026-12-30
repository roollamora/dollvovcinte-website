export type PaymentMethodId = "card" | "paypal" | "klarna" | "prepayment";

export interface PaymentMethod {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export interface OrderLine {
  sku: string;
  name: string;
  size: string;
  quantity: number;
  unitPriceCents: number;
}

export interface CreatePaymentInput {
  orderNumber: string;
  method: PaymentMethodId;
  amountCents: number;
  currency: "EUR";
  email: string;
  lines: OrderLine[];
}

export type PaymentResult =
  | { status: "succeeded"; paymentId: string }
  /** z. B. Stripe Checkout / PayPal: Kunde muss zur Zahlungsseite weitergeleitet werden */
  | { status: "redirect"; paymentId: string; redirectUrl: string }
  /** z. B. Vorkasse: Bestellung angelegt, Zahlung steht noch aus */
  | { status: "pending"; paymentId: string; instructions: string }
  | { status: "failed"; error: string };

/**
 * Schnittstelle für Zahlungsanbieter. Der Checkout kennt nur dieses Interface.
 * Für Stripe/Shopify/PayPal eine neue Implementierung anlegen und in `./index.ts` registrieren.
 */
export interface PaymentProvider {
  id: string;
  name: string;
  methods: PaymentMethod[];
  createPayment(input: CreatePaymentInput): Promise<PaymentResult>;
}
