# Solofollia — Onlineshop (Variante B: Editorial Magazine)

Onlineshop für das Designerlabel **dollvovcinte (DVCT)**, entworfen und gefertigt im Iran, für Kundinnen und Kunden in Deutschland/EU.
Next.js 15 (App Router), TypeScript 5, Tailwind CSS 4. UI-Sprache Deutsch.

## Starten

```bash
cd solofollia
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build
npm start        # Produktions-Server nach dem Build
```

Node.js 20 oder neuer.

## Struktur

| Pfad | Inhalt |
| --- | --- |
| `src/data/products.ts` | **Alle Produkte** (Platzhalterdaten): Preise, Größen, Faserzusammensetzung, Pflege, Bilder |
| `src/config/images.ts` | **Alle redaktionellen Bilder** (Hero, Journal, Kampagne) |
| `src/components/Artwork.tsx` | Einzige Bildkomponente: echtes Foto über `next/image` oder SVG-Platzhalter |
| `src/lib/payment/` | `PaymentProvider`-Schnittstelle + Mock-Anbieter |
| `src/lib/shipping.ts` | Versandarten, -preise, Lieferländer |
| `src/app/` | Seiten: `/`, `/shop`, `/produkt/[slug]`, `/warenkorb`, `/kasse`, `/bestellung/bestaetigt`, Rechtstexte |

## Produkte & Fotos ersetzen

1. **Produkte:** `src/data/products.ts` bearbeiten. Preise sind Bruttopreise in Cent (inkl. 19 % MwSt.). Die Faserangaben müssen aus dem Laborbericht/Zertifikat des Lieferanten stammen (Verordnung (EU) Nr. 1007/2011).
2. **Produktfotos:** Dateien nach `public/images/products/` kopieren und beim Produkt `images` explizit setzen:
   ```ts
   images: [
     { src: "/images/products/mantel-horizont-1.jpg", alt: "Mantel Horizont in Ochsenblut, Vorderansicht", view: "front" },
     { src: "/images/products/mantel-horizont-2.jpg", alt: "Mantel Horizont, Rückansicht", view: "back" },
   ],
   ```
3. **Redaktionelle Bilder:** Dateien nach `public/images/editorial/` kopieren und in `src/config/images.ts` `src` ergänzen.

Bilder ohne `src` zeigen automatisch den neutralen Platzhalter. Hochformat 3:4 passt zu allen Produktkacheln.

## Weg zu Stripe / Shopify

Der Checkout spricht nur mit der Schnittstelle `PaymentProvider` (`src/lib/payment/types.ts`). Aktiv ist `mockPaymentProvider`. Es wird nie echtes Geld bewegt.

- **Stripe:** `src/lib/payment/stripe.ts` anlegen, das `PaymentProvider` implementiert. Eine Route Handler unter `src/app/api/checkout/route.ts` erstellt serverseitig die PaymentIntent bzw. Checkout Session (Secret Key nur als Umgebungsvariable auf dem Server). Webhook unter `src/app/api/stripe/webhook/route.ts` bestätigt die Zahlung. Danach in `src/lib/payment/index.ts` umschalten.
- **Shopify:** Produkte in Shopify pflegen, `src/data/products.ts` durch Abfragen der Storefront API ersetzen und Warenkorb/Checkout an Shopify übergeben (Cart API → `checkoutUrl`). Das Frontend bleibt bestehen („Headless Shopify“).

## Entscheidungspunkte

- **Plattform:** eigener Next.js-Shop + Zahlungsanbieter oder Headless Shopify oder Shopify-Theme. Betrifft Kosten, Pflegeaufwand, Rechtstexte-Integrationen.
- **Zahlungen:** Zahlungsanbieter wie Stripe, PayPal oder Shopify Payments können Waren mit Ursprung Iran wegen Sanktions- und Compliance-Vorgaben einschränken oder ablehnen. Vor der Wahl mit Anbieter und Fachberatung klären. Hier bewusst **nicht gelöst**.
- **Branding:** Wortmarke (aktuell typografisch „SOLOFOLLIA“), Einsatz des Ouroboros-„S“-Logos, Verhältnis Solofollia ↔ dollvovcinte, Schriftlizenzen (derzeit Google Fonts: Bodoni Moda, Inter Tight).
- **Domain:** z. B. `solofollia.de` / `.eu`. Verfügbarkeit prüfen.
- **Hosting:** Vercel, Netlify oder eigener Server. Serverstandort für die Datenschutzerklärung festhalten.
- **Umsatzsteuer / EU-OSS:** Bei Versand an Privatkunden in andere EU-Länder ggf. OSS-Verfahren und Steuersätze des Ziellands. Außerdem prüfen, ob die Kleinunternehmerregelung gelten soll; dann würde keine MwSt. ausgewiesen. Mit Steuerberatung klären.
- **Rechtstexte:** Alle Seiten unter Rechtliches sind markierte Platzhalter und müssen anwaltlich geprüft werden.
