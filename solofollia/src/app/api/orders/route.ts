import { NextResponse } from "next/server";
import { computeTotals, resolveLines, type Address, type CartLine } from "@/lib/order";
import { getPaymentProvider, type PaymentMethodId } from "@/lib/payment";
import { shippingMethods, type ShippingMethod } from "@/lib/shipping";

interface OrderBody {
  lines: CartLine[];
  address: Address;
  shippingMethod: ShippingMethod["id"];
  paymentMethod: PaymentMethodId;
  acceptedTerms: boolean;
}

const REQUIRED_ADDRESS_FIELDS: (keyof Address)[] = ["email", "firstName", "lastName", "street", "postalCode", "city", "country"];

export async function POST(request: Request) {
  let body: OrderBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  if (!body.acceptedTerms) {
    return NextResponse.json({ error: "Bitte bestätigen Sie AGB und Widerrufsbelehrung." }, { status: 422 });
  }
  if (!body.address || REQUIRED_ADDRESS_FIELDS.some((f) => !String(body.address[f] ?? "").trim())) {
    return NextResponse.json({ error: "Die Lieferadresse ist unvollständig." }, { status: 422 });
  }

  const shipping = shippingMethods.find((s) => s.id === body.shippingMethod);
  const provider = getPaymentProvider();
  const payment = provider.listMethods().find((m) => m.id === body.paymentMethod);
  const lines = resolveLines(Array.isArray(body.lines) ? body.lines : []);

  if (!shipping || !payment || lines.length === 0) {
    return NextResponse.json({ error: "Bestellung konnte nicht geprüft werden." }, { status: 422 });
  }

  // Prices are always recomputed on the server from the catalogue.
  const totals = computeTotals(lines, shipping.id);
  const orderNumber = `SF-${Date.now().toString(36).toUpperCase()}`;

  const result = await provider.createPayment({
    orderNumber,
    amountCents: totals.totalCents,
    currency: "EUR",
    method: payment.id,
    customerEmail: body.address.email,
    description: `Solofollia Bestellung ${orderNumber}`,
  });

  if (result.status === "failed") {
    return NextResponse.json({ error: result.message }, { status: 402 });
  }

  return NextResponse.json({
    orderNumber,
    totals,
    lines: lines.map((l) => ({
      name: l.product.name,
      type: l.product.type,
      size: l.size,
      quantity: l.quantity,
      lineTotalCents: l.lineTotalCents,
    })),
    shippingLabel: shipping.label,
    paymentLabel: payment.label,
    payment: result,
    testMode: provider.isTestMode,
  });
}
