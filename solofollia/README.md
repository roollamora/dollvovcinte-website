# Solofollia — Online-Boutique für dollvovcinte (DVCT)

Variant A, "Quiet Minimal". Next.js 15 (App Router), TypeScript 5, Tailwind CSS 4. UI language: German.

## Run

```bash
cd solofollia
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Node 20+ required. Fonts are self-hosted (Fontsource), so builds need no network access.

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/products.ts` | The whole catalogue (placeholder data). |
| `src/lib/images.ts` | Image swap point for site imagery (hero, atelier, editorial). |
| `src/components/picture.tsx` | Every image renders here: real photo via `next/image`, or a neutral placeholder. |
| `src/lib/payment/` | `PaymentProvider` interface, mock provider, provider selection. |
| `src/app/api/orders/route.ts` | Order endpoint: recalculates prices on the server and calls the payment provider. |
| `src/lib/shipping.ts` | Shipping methods, prices, free-shipping threshold, delivery countries. |
| `src/app/{impressum,datenschutz,agb,widerruf,versand-zahlung}` | Legal placeholder pages. **Must be reviewed by a lawyer.** |

## Replacing products

Edit `src/data/products.ts`. Prices are **gross in euro cents** (incl. 19 % VAT), e.g. `129000` = 1.290,00 €.
Fibre names must use the Annex I names of Regulation (EU) 1007/2011, and the percentages of each part must add up to 100. Filters (colour, fibre, size) are derived automatically from the data.

## Adding photos

1. Copy the files to `public/images/products/` (product photos) or `public/images/editorial/` (site imagery).
2. Products: add the file names to that product's `images` array in `products.ts`, e.g. `images: ["alborz-1.jpg", "alborz-2.jpg"]`. The first image is used in grids.
3. Hero and editorial: in `src/lib/images.ts`, set e.g. `hero: { src: "/images/editorial/hero.jpg", alt: "…" }`.

Any slot left empty keeps the placeholder, so photos can be swapped in one at a time. Recommended: portrait 3:4, at least 1600 px on the long edge.

## Path to Stripe / Shopify

- **Stripe:** create `src/lib/payment/stripe.ts` that implements `PaymentProvider`. `createPayment` creates a Checkout Session or PaymentIntent and returns `{ status: "redirect", redirectUrl }`. Then enable it in `src/lib/payment/index.ts` via `PAYMENT_PROVIDER=stripe`. The UI stays unchanged. You will also need a webhook route (`/api/webhooks/stripe`) that confirms the order.
- **Shopify (headless):** move products into Shopify, load `products.ts` from the Storefront API instead, and hand the cart over to the Shopify checkout (`cartCreate`, then `checkoutUrl`). The design and components can be reused.
- **Shopify (theme):** port the design to a Liquid theme. Placeholder data, cart and checkout are then dropped.

## Decision points

Open decisions. They are listed here, not solved.

- **Platform:** custom Next.js shop with a payment provider, headless Shopify, or a Shopify theme. This depends on budget, maintenance effort and the need for inventory/ERP integration.
- **Payments and sanctions/compliance:** Stripe, PayPal, Shopify Payments, Klarna and others may restrict or refuse **goods of Iranian origin** (EU/US sanctions regimes, their own risk policies). Before integrating, ask the providers in writing, and get legal advice on EU sanctions law and export/import rules. Alternatives (e.g. a German house bank with prepayment or invoice, local acquirers) should be evaluated.
- **Branding:** relationship between Solofollia (shop) and dollvovcinte/DVCT (label), logo, final wordmark, colours and typography.
- **Domain:** e.g. `solofollia.de` / `.com` / `.eu`, plus availability and trademark search.
- **Hosting:** e.g. Vercel, Netlify, or a German/EU host (GDPR, data processing agreement, data location).
- **EU VAT (OSS):** above 10.000 € in annual EU cross-border B2C sales, the VAT rate of the destination country applies. Register for the One-Stop-Shop with the BZSt, then decide whether gross prices stay the same EU-wide or vary by country. The shop currently calculates only 19 % German VAT.
- **Legal texts:** Impressum, privacy policy, AGB, cancellation policy, and the textile labelling and origin statement must be finalised by a lawyer.

## Accessibility

Skip link, labelled form fields, visible focus states (clay outline), keyboard-operable filters and size selection, `aria-live` announcements for the cart and result counts, `prefers-reduced-motion` support, and text contrast at WCAG AA on the bone background.
