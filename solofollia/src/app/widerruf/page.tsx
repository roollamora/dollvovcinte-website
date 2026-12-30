import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Widerrufsbelehrung" };

export default function WiderrufPage() {
  return (
    <LegalPage title="Widerrufsbelehrung">
      <h2>Widerrufsrecht</h2>
      <p>
        Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt
        vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz
        genommen haben bzw. hat.
      </p>
      <p>
        Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ([Firmenname, Anschrift, E-Mail]) mittels einer eindeutigen Erklärung (z. B.
        ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
      </p>
      <h2>Folgen des Widerrufs</h2>
      <p>
        [Vollständiger Text nach Muster-Widerrufsbelehrung, Anlage 1 zu Art. 246a § 1 Abs. 2 EGBGB, inkl. Regelung zu
        Rücksendekosten – vom Anwalt zu prüfen.]
      </p>
      <h2>Muster-Widerrufsformular</h2>
      <p>[Muster-Widerrufsformular gemäß Anlage 2 zu Art. 246a § 1 Abs. 2 EGBGB einfügen.]</p>
    </LegalPage>
  );
}
