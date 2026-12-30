import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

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
        Telefon: [Telefonnummer]
        <br />
        E-Mail: [E-Mail-Adresse]
      </p>
      <h3>Registereintrag</h3>
      <p>
        Registergericht: [Amtsgericht Frankfurt am Main]
        <br />
        Registernummer: [HRB …]
      </p>
      <h3>Umsatzsteuer-ID</h3>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [DE …]</p>
      <h3>Verantwortlich für den Inhalt</h3>
      <p>[Name, Anschrift] – ggf. nach § 18 Abs. 2 MStV</p>
      <h3>Verbraucherstreitbeilegung</h3>
      <p>
        [Erklärung nach § 36 VSBG, ob Bereitschaft zur Teilnahme an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle besteht – anwaltlich zu formulieren.]
      </p>
    </LegalPage>
  );
}
