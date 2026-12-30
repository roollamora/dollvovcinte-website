import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { formatPrice } from "@/lib/money";
import { SHIPPING_METHODS } from "@/lib/shipping";

export const metadata: Metadata = { title: "Versand & Zahlung" };

export default function Page() {
  return (
    <LegalPage title="Versand & Zahlung">
      <h2>Preise</h2>
      <p>Alle Preise sind Endpreise in Euro inklusive 19 % Mehrwertsteuer, zuzüglich der unten genannten Versandkosten.</p>
      <h2>Versandkosten (Deutschland)</h2>
      <ul>
        {SHIPPING_METHODS.map((m) => (
          <li key={m.id}>
            {m.label}: {formatPrice(m.price)}
            {m.freeFrom !== undefined && ` — versandkostenfrei ab ${formatPrice(m.freeFrom)} Bestellwert`}. {m.description}.
          </li>
        ))}
      </ul>
      <h2>Versand in die EU</h2>
      <p>[Länder, Preise und Lieferzeiten ergänzen. Umsatzsteuer bei EU-Versand (OSS-Verfahren) steuerlich prüfen lassen.]</p>
      <h2>Zahlungsarten</h2>
      <p>[Abhängig vom gewählten Zahlungsanbieter. Derzeit ist ausschließlich ein Test-Zahlungsanbieter aktiv.]</p>
    </LegalPage>
  );
}
