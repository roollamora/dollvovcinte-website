import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "AGB" };

export default function AgbPage() {
  return (
    <LegalPage title="Allgemeine Geschäftsbedingungen">
      <h2>§ 1 Geltungsbereich</h2>
      <p>
        Diese AGB gelten für alle Bestellungen, die Verbraucherinnen und Verbraucher über den Online-Shop von [Firmenname]
        („Solofollia“) abschließen.
      </p>
      <h2>§ 2 Vertragsschluss</h2>
      <p>
        Die Darstellung der Produkte im Shop stellt kein rechtlich bindendes Angebot dar. Durch Klicken auf „Zahlungspflichtig
        bestellen“ geben Sie eine verbindliche Bestellung ab. [Regelung zur Annahme, z. B. durch Versandbestätigung.]
      </p>
      <h2>§ 3 Preise und Versandkosten</h2>
      <p>
        Alle Preise verstehen sich in Euro inklusive der gesetzlichen Mehrwertsteuer, zuzüglich Versandkosten. Details unter{" "}
        <Link href="/versand-zahlung" className="link-underline">
          Versand & Zahlung
        </Link>
        .
      </p>
      <h2>§ 4 Zahlung</h2>
      <p>[Angebotene Zahlungsarten und Fälligkeit – nach Auswahl des Zahlungsanbieters ergänzen.]</p>
      <h2>§ 5 Eigentumsvorbehalt</h2>
      <p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
      <h2>§ 6 Widerrufsrecht</h2>
      <p>
        Verbraucherinnen und Verbrauchern steht ein Widerrufsrecht zu. Einzelheiten in der{" "}
        <Link href="/widerruf" className="link-underline">
          Widerrufsbelehrung
        </Link>
        .
      </p>
      <h2>§ 7 Gewährleistung</h2>
      <p>Es gelten die gesetzlichen Mängelhaftungsrechte.</p>
      <h2>§ 8 Schlussbestimmungen</h2>
      <p>[Anwendbares Recht, Vertragssprache Deutsch – vom Anwalt zu prüfen.]</p>
    </LegalPage>
  );
}
