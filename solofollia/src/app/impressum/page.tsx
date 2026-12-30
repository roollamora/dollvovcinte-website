import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Impressum" };

export default function Page() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Solofollia
        <br />
        Inhaberin: [Vor- und Nachname]
        <br />
        [Straße Hausnummer]
        <br />
        [PLZ] Frankfurt am Main
        <br />
        Deutschland
      </p>
      <h2>Kontakt</h2>
      <p>
        E-Mail: [kontakt@solofollia.de]
        <br />
        Telefon: [Telefonnummer]
      </p>
      <h2>Umsatzsteuer</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [USt-IdNr.] — oder Hinweis auf Kleinunternehmerregelung, falls zutreffend.</p>
      <h2>Verantwortlich für den Inhalt</h2>
      <p>[Name, Anschrift]</p>
      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        [Angabe nach § 36 VSBG, ob Bereitschaft oder Verpflichtung zur Teilnahme an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle besteht. Aktuelle Rechtslage zur EU-OS-Plattform prüfen lassen.]
      </p>
    </LegalPage>
  );
}
