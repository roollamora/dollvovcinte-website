import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz">
      <h2>1. Verantwortliche Stelle</h2>
      <p>[Firmenname, Anschrift, E-Mail] – Angaben nach Art. 13 Abs. 1 lit. a DSGVO.</p>
      <h2>2. Erhobene Daten und Zwecke</h2>
      <ul>
        <li>Bestelldaten (Name, Anschrift, E-Mail) zur Vertragsabwicklung – Art. 6 Abs. 1 lit. b DSGVO</li>
        <li>Zahlungsdaten über den Zahlungsdienstleister [Name] – [Rechtsgrundlage]</li>
        <li>Versanddaten an den Versanddienstleister [Name] – [Rechtsgrundlage]</li>
        <li>Server-Logfiles beim Hosting-Anbieter [Name] – [Rechtsgrundlage, Speicherdauer]</li>
      </ul>
      <h2>3. Speicherung im Browser</h2>
      <p>
        Der Warenkorb wird ausschließlich lokal in Ihrem Browser (localStorage) gespeichert und nicht an uns übertragen,
        bis Sie eine Bestellung absenden. [Bewertung nach § 25 TDDDG anwaltlich prüfen; ggf. Consent-Banner bei Analyse-
        oder Marketing-Tools.]
      </p>
      <h2>4. Empfänger und Drittlandübermittlung</h2>
      <p>[Auflistung der Auftragsverarbeiter, ggf. Übermittlungen in Drittländer und Garantien nach Art. 44 ff. DSGVO.]</p>
      <h2>5. Speicherdauer</h2>
      <p>[Handels- und steuerrechtliche Aufbewahrungsfristen, Löschkonzept.]</p>
      <h2>6. Ihre Rechte</h2>
      <p>
        Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch (Art. 15–21 DSGVO) sowie
        Beschwerde bei einer Aufsichtsbehörde (Art. 77 DSGVO), z. B. [Hessischer Beauftragter für Datenschutz und
        Informationsfreiheit].
      </p>
    </LegalPage>
  );
}
