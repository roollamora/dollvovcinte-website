import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Widerrufsbelehrung" };

export default function Page() {
  return (
    <LegalPage title="Widerrufs­belehrung">
      <p>
        [Entwurf in Anlehnung an das gesetzliche Muster (Anlage 1 zu Art. 246a § 1 Abs. 2 Satz 2 EGBGB). Vom Anwalt an Versandart,
        Rücksendekosten und Teillieferungen anpassen lassen.]
      </p>
      <h2>Widerrufsrecht</h2>
      <p>
        Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt
        vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz
        genommen haben bzw. hat.
      </p>
      <p>
        Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ([Name, Anschrift, E-Mail]) mittels einer eindeutigen Erklärung (z. B. ein mit
        der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
      </p>
      <h2>Folgen des Widerrufs</h2>
      <p>
        Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der
        Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von
        uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag
        zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. [Rücksendekosten-Regelung
        ergänzen.]
      </p>
      <h2>Muster-Widerrufsformular</h2>
      <p>[Gesetzliches Muster-Widerrufsformular einfügen.]</p>
    </LegalPage>
  );
}
