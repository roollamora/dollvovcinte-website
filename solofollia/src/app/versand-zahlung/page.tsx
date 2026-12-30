import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { formatPrice } from "@/lib/money";
import { shippingCountries, shippingMethods } from "@/lib/shipping";

export const metadata: Metadata = { title: "Versand & Zahlung" };

const SIZE_CHART = [
  { size: "XS", de: "32–34", bust: "80–84", waist: "62–66", hip: "86–90" },
  { size: "S", de: "36", bust: "85–88", waist: "67–70", hip: "91–94" },
  { size: "M", de: "38", bust: "89–92", waist: "71–74", hip: "95–98" },
  { size: "L", de: "40", bust: "93–97", waist: "75–79", hip: "99–103" },
  { size: "XL", de: "42", bust: "98–102", waist: "80–84", hip: "104–108" },
];

export default function VersandPage() {
  return (
    <LegalPage title="Versand & Zahlung">
      <h2>Versandkosten</h2>
      <ul>
        {shippingMethods.map((m) => (
          <li key={m.id}>
            {m.label} ({m.description}): {formatPrice(m.priceCents)}
            {m.freeFromCents !== undefined && `, kostenlos ab einem Bestellwert von ${formatPrice(m.freeFromCents)}`}
          </li>
        ))}
      </ul>
      <p>Alle Preise inkl. 19 % MwSt. [Versandkosten für EU-Länder außerhalb Deutschlands prüfen und ggf. staffeln.]</p>
      <h2>Lieferländer</h2>
      <p>{shippingCountries.join(", ")}.</p>
      <h2>Zahlungsarten</h2>
      <p>[Angebotene Zahlungsarten – nach Auswahl des Zahlungsanbieters ergänzen. Derzeit ist ein Demo-Anbieter aktiv.]</p>
      <h2>Herkunft der Ware</h2>
      <p>
        Alle Stücke von dollvovcinte werden im Iran entworfen und hergestellt und von Solofollia verzollt in die EU eingeführt. Für
        Sie fallen keine zusätzlichen Zölle oder Einfuhrabgaben an. [Zu bestätigen.]
      </p>

      <h2 id="groessen" className="scroll-mt-28">
        Größentabelle
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-t border-rule text-left text-[0.8125rem]">
          <caption className="sr-only">Körpermaße in Zentimetern</caption>
          <thead>
            <tr className="label border-b border-rule text-ash">
              <th scope="col" className="py-3 font-medium">Größe</th>
              <th scope="col" className="py-3 font-medium">DE</th>
              <th scope="col" className="py-3 font-medium">Brust (cm)</th>
              <th scope="col" className="py-3 font-medium">Taille (cm)</th>
              <th scope="col" className="py-3 font-medium">Hüfte (cm)</th>
            </tr>
          </thead>
          <tbody>
            {SIZE_CHART.map((r) => (
              <tr key={r.size} className="border-b border-rule text-ash">
                <th scope="row" className="py-3 font-medium text-ink">{r.size}</th>
                <td>{r.de}</td>
                <td>{r.bust}</td>
                <td>{r.waist}</td>
                <td>{r.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4">[Maße sind Platzhalter und müssen durch die Maßtabelle von DVCT ersetzt werden.]</p>
    </LegalPage>
  );
}
