import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        [Firmenname, z. B. Solofollia UG (haftungsbeschränkt)]
        <br />
        [Straße Hausnummer]
        <br />
        [PLZ] Frankfurt am Main
        <br />
        Deutschland
      </p>
      <h3>Vertreten durch</h3>
      <p>[Name der Geschäftsführerin / des Geschäftsführers]</p>
      <h3>Kontakt</h3>
      <p>
        E-Mail: [kontakt@solofollia.de]
        <br />
        Telefon: [+49 …]
      </p>
      <h3>Registereintrag</h3>
      <p>
        Registergericht: [Amtsgericht Frankfurt am Main]
        <br />
        Registernummer: [HRB …]
      </p>
      <h3>Umsatzsteuer-ID</h3>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [DE …]</p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        [Hinweis zur Teilnahme bzw. Nichtteilnahme an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle gemäß § 36
        VSBG – vom Anwalt zu prüfen.]
      </p>
    </LegalPage>
  );
}
