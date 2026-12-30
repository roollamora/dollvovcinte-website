import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "AGB" };

export default function Page() {
  return (
    <LegalPage title="AGB">
      <h2>§ 1 Geltungsbereich</h2>
      <p>
        Diese Allgemeinen Geschäftsbedingungen gelten für alle Bestellungen von Verbraucherinnen und Verbrauchern über den Onlineshop
        Solofollia, betrieben von [Name, Anschrift].
      </p>
      <h2>§ 2 Vertragsschluss</h2>
      <p>
        Die Darstellung der Produkte im Shop ist kein rechtlich bindendes Angebot. Mit Klick auf „Zahlungspflichtig bestellen“ geben Sie
        ein verbindliches Angebot ab. [Zeitpunkt der Annahme, Bestellbestätigung, Speicherung des Vertragstextes ergänzen.]
      </p>
      <h2>§ 3 Preise und Versandkosten</h2>
      <p>Alle Preise sind Endpreise in Euro inklusive der gesetzlichen Umsatzsteuer, zuzüglich Versandkosten.</p>
      <h2>§ 4 Zahlung</h2>
      <p>[Angebotene Zahlungsarten nach Wahl des Zahlungsanbieters ergänzen.]</p>
      <h2>§ 5 Lieferung</h2>
      <p>[Liefergebiet, Lieferzeiten, Teillieferungen.]</p>
      <h2>§ 6 Eigentumsvorbehalt</h2>
      <p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
      <h2>§ 7 Widerrufsrecht</h2>
      <p>Verbraucherinnen und Verbrauchern steht ein Widerrufsrecht nach Maßgabe der Widerrufsbelehrung zu.</p>
      <h2>§ 8 Gewährleistung</h2>
      <p>Es gelten die gesetzlichen Mängelhaftungsrechte.</p>
    </LegalPage>
  );
}
