import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Allgemeine Geschäftsbedingungen" };

export default function AgbPage() {
  return (
    <LegalPage title="AGB">
      <h2>§ 1 Geltungsbereich</h2>
      <p>
        Diese Allgemeinen Geschäftsbedingungen gelten für alle Bestellungen über den Onlineshop Solofollia zwischen
        [Firmenname, Anschrift] und Verbraucherinnen und Verbrauchern. [Anwaltlich zu formulieren.]
      </p>
      <h2>§ 2 Vertragsschluss</h2>
      <p>
        [Darstellung der Produkte als unverbindliche Aufforderung; Angebot durch Klick auf „Zahlungspflichtig bestellen“;
        Annahme durch Auftragsbestätigung bzw. Versand. Technische Schritte zum Vertragsschluss und Korrekturmöglichkeiten
        beschreiben.]
      </p>
      <h2>§ 3 Vertragssprache und Speicherung des Vertragstextes</h2>
      <p>[Vertragssprache Deutsch; Hinweis zur Speicherung und Zugänglichkeit des Vertragstextes.]</p>
      <h2>§ 4 Preise und Versandkosten</h2>
      <p>
        Alle Preise sind Endpreise in Euro inklusive der gesetzlichen Umsatzsteuer. Versandkosten siehe{" "}
        <Link href="/versand-zahlung">Versand &amp; Zahlung</Link>. [Regelung für Lieferungen in andere EU-Staaten (OSS)
        prüfen.]
      </p>
      <h2>§ 5 Zahlung</h2>
      <p>[Angebotene Zahlungsarten, Fälligkeit.]</p>
      <h2>§ 6 Lieferung</h2>
      <p>[Liefergebiet, Lieferzeiten, Teillieferungen.]</p>
      <h2>§ 7 Eigentumsvorbehalt</h2>
      <p>[Formulierung.]</p>
      <h2>§ 8 Widerrufsrecht</h2>
      <p>
        Verbraucherinnen und Verbrauchern steht ein gesetzliches Widerrufsrecht zu, siehe{" "}
        <Link href="/widerrufsbelehrung">Widerrufsbelehrung</Link>.
      </p>
      <h2>§ 9 Gewährleistung</h2>
      <p>[Gesetzliche Mängelhaftung; Hinweis auf handwerkliche Unregelmäßigkeiten als Merkmal, nicht als Mangel – anwaltlich prüfen.]</p>
      <h2>§ 10 Schlussbestimmungen</h2>
      <p>[Anwendbares Recht, Verbraucherstreitbeilegung.]</p>
    </LegalPage>
  );
}
