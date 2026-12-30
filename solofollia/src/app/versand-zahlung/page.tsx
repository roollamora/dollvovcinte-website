import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { countries, shippingOptions } from "@/lib/shipping";
import { formatPrice } from "@/lib/money";
import { getPaymentProvider } from "@/lib/payment";

export const metadata: Metadata = { title: "Versand & Zahlung" };

export default function VersandZahlungPage() {
  const provider = getPaymentProvider();
  const name = (code: string) => countries.find((c) => c.code === code)?.name ?? code;

  return (
    <LegalPage title="Versand & Zahlung">
      <h2>Versand</h2>
      <p>Alle Preise verstehen sich inklusive 19 % MwSt. zuzüglich folgender Versandkosten:</p>
      <table className="mb-6 w-full text-left text-[0.95rem]">
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="py-2 font-medium">Versandart</th>
            <th scope="col" className="py-2 font-medium">Lieferländer</th>
            <th scope="col" className="py-2 font-medium">Kosten</th>
          </tr>
        </thead>
        <tbody>
          {shippingOptions.map((o) => (
            <tr key={o.id} className="border-b border-line/60 align-top">
              <td className="py-2 pr-3">
                {o.label}
                <br />
                <span className="text-sm text-muted">{o.description}</span>
              </td>
              <td className="py-2 pr-3">{o.countries.map(name).join(", ")}</td>
              <td className="py-2">
                {formatPrice(o.priceCents)}
                {o.freeFromCents !== undefined && (
                  <span className="block text-sm text-muted">kostenfrei ab {formatPrice(o.freeFromCents)}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>[Versanddienstleister, Lieferzeiten und Länderliste vor Livegang bestätigen.]</p>
      <p>
        Die Ware wird aus Deutschland versendet. Für Lieferungen innerhalb der EU fallen für Sie keine Zollgebühren an.
        [Mehrwertsteuer bei Lieferungen in andere EU-Staaten (OSS-Verfahren) steuerlich prüfen.]
      </p>
      <h2>Zahlung</h2>
      <ul>
        {provider.methods.map((m) => (
          <li key={m.id}>
            {m.label} – {m.description}
          </li>
        ))}
      </ul>
      <p>[Endgültige Zahlungsarten hängen von der Wahl des Zahlungsanbieters ab.]</p>
    </LegalPage>
  );
}
