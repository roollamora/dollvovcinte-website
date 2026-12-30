import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Widerrufsbelehrung" };

export default function WiderrufPage() {
  return (
    <LegalPage title="Widerrufsbelehrung">
      <p>
        [Vorlage: Muster-Widerrufsbelehrung nach Anlage 1 zu Art. 246a § 1 Abs. 2 Satz 2 EGBGB. Gestaltungshinweise des
        Musters (Warenlieferung, Rücksendekosten, Abholung) müssen für Solofollia ausgefüllt werden.]
      </p>
      <h2>Widerrufsrecht</h2>
      <p>
        Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist
        beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die
        Waren in Besitz genommen haben bzw. hat.
      </p>
      <p>
        Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ([Name, Anschrift, Telefonnummer, E-Mail-Adresse]) mittels einer
        eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu
        widerrufen, informieren. [Restlicher Mustertext gemäß Anlage 1 EGBGB.]
      </p>
      <h2>Folgen des Widerrufs</h2>
      <p>[Mustertext gemäß Anlage 1 EGBGB, inkl. Regelung zu Rücksendekosten.]</p>

      <h2>Muster-Widerrufsformular</h2>
      <p>[Mustertext gemäß Anlage 2 zu Art. 246a § 1 Abs. 2 Satz 1 Nr. 1 EGBGB.]</p>

      <h2 id="widerruf-erklaeren">Vertrag widerrufen</h2>
      <p>
        [Platzhalter für die elektronische Widerrufsfunktion („Widerrufsbutton“) nach Art. 11a der Richtlinie 2011/83/EU in
        der Fassung der Richtlinie (EU) 2023/2673, anzuwenden seit 19. Juni 2026. Umsetzung im deutschen Recht und konkrete
        Ausgestaltung (Beschriftung, Bestätigungsschritt, Eingangsbestätigung) anwaltlich prüfen.]
      </p>
    </LegalPage>
  );
}
