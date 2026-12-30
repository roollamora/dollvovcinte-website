import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>1. Verantwortliche Stelle</h2>
      <p>[Firmenname, Anschrift, E-Mail – siehe Impressum]</p>
      <h2>2. Verarbeitete Daten</h2>
      <p>
        Bei einer Bestellung verarbeiten wir die von Ihnen angegebenen Daten (Name, Anschrift, E-Mail-Adresse, optional
        Telefonnummer) zur Vertragserfüllung gemäß Art. 6 Abs. 1 lit. b DSGVO.
      </p>
      <h2>3. Warenkorb und lokale Speicherung</h2>
      <p>
        Der Inhalt Ihres Warenkorbs wird ausschließlich lokal in Ihrem Browser (localStorage) gespeichert und nicht an uns übertragen,
        bis Sie eine Bestellung absenden. Es werden keine Tracking- oder Marketing-Cookies eingesetzt.
      </p>
      <h2>4. Zahlungsdienstleister</h2>
      <p>[Angaben zum eingesetzten Zahlungsanbieter, Empfänger der Daten, ggf. Drittlandübermittlung – nach Auswahl ergänzen.]</p>
      <h2>5. Versanddienstleister</h2>
      <p>[Angaben zur Weitergabe an den Versanddienstleister, z. B. DHL.]</p>
      <h2>6. Hosting</h2>
      <p>[Angaben zum Hosting-Anbieter und Auftragsverarbeitungsvertrag.]</p>
      <h2>7. Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch
        sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde. [Zuständige Aufsichtsbehörde ergänzen.]
      </p>
    </LegalPage>
  );
}
