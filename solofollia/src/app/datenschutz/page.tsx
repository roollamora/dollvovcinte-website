import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

export default function Page() {
  return (
    <LegalPage title="Datenschutz">
      <h2>1. Verantwortliche Stelle</h2>
      <p>[Name und Anschrift wie im Impressum], E-Mail: [datenschutz@solofollia.de]</p>
      <h2>2. Verarbeitung bei Bestellungen</h2>
      <p>
        Für die Abwicklung Ihrer Bestellung verarbeiten wir Name, Anschrift, E-Mail-Adresse, optional Telefonnummer sowie Bestell- und
        Zahlungsdaten (Art. 6 Abs. 1 lit. b DSGVO). [Speicherdauer, steuer- und handelsrechtliche Aufbewahrungspflichten ergänzen.]
      </p>
      <h2>3. Weitergabe an Dienstleister</h2>
      <ul>
        <li>Versanddienstleister: [z. B. DHL] — zur Zustellung</li>
        <li>Zahlungsdienstleister: [noch offen] — zur Zahlungsabwicklung</li>
        <li>Hosting: [Anbieter, Serverstandort]</li>
      </ul>
      <h2>4. Lokale Speicherung im Browser</h2>
      <p>
        Der Warenkorb wird ausschließlich im lokalen Speicher (localStorage) Ihres Browsers abgelegt und nicht an uns übertragen, bis Sie
        eine Bestellung absenden. Es werden derzeit keine Analyse- oder Marketing-Cookies eingesetzt.
      </p>
      <h2>5. Ihre Rechte</h2>
      <p>
        Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch (Art. 15–21 DSGVO) sowie Beschwerde bei einer
        Aufsichtsbehörde (Art. 77 DSGVO). [Zuständige Aufsichtsbehörde ergänzen.]
      </p>
    </LegalPage>
  );
}
