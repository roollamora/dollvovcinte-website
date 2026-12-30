# Solofollia – Onlineshop für dollvovcinte (DVCT)

Design variant C, "Persian Atelier Heritage". Next.js 15 (App Router), TypeScript 5, Tailwind CSS 4. The UI is in German.

## Run

```bash
cd solofollia
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also lints and type-checks)
npm start        # serve the production build
```

Node 20 or newer is required.

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/products.ts` | **All product data** (placeholders): prices, sizes, colours, fibre composition, care, copy |
| `src/data/content.ts` | Editorial copy (hero, Atelier story, promises), also placeholders |
| `src/lib/images.ts` | **The one place images are configured** (hero, editorial, category tiles) |
| `src/components/Visual.tsx` | The only image component: renders a real photo through `next/image`, or a designed placeholder |
| `src/lib/payment/` | `PaymentProvider` interface, mock provider, Stripe template |
| `src/lib/shipping.ts` | Shipping options and costs (placeholders) |
| `src/lib/cart.tsx` | Cart (localStorage) with an `aria-live` announcer |
| `src/app/…` | Pages: `/`, `/shop`, `/produkt/[slug]`, `/warenkorb`, `/kasse`, `/bestellung/bestaetigt`, legal pages |

## Replacing products

Edit `src/data/products.ts`. Each product has a `slug` (used in the URL), a gross price in euro cents (incl. 19 % VAT), `sizes`, `colour`, and `composition`, given per part (Oberstoff, Futter …) using the official fibre names from Annex I of Regulation (EU) No 1007/2011. The fibre values are invented and must be replaced with manufacturer or lab data.

## Replacing photos

1. Put the files in `public/images/…` (for example `public/images/products/<slug>/1.jpg`).
2. Add each one to `src/lib/images.ts` with `src`, `alt` (German, describing the garment), `width`/`height`, and optionally `position` (CSS `object-position`, so faces aren't cropped).
3. For product photos, fill the product's `photos` array in `src/data/products.ts` with paths. Anything without a photo falls back to the placeholder automatically.

The hero and editorial slots already use the first photoshoot images in `public/images/photoshoot/`. Product images are still placeholders.

## Payments: path to Stripe or Shopify

The checkout only knows the `PaymentProvider` interface (`src/lib/payment/types.ts`). The active provider is chosen with `NEXT_PUBLIC_PAYMENT_PROVIDER` (default `mock`).

- **Stripe:** `src/lib/payment/stripe.ts` is a template. Add a route handler, `src/app/api/checkout/route.ts`, that creates a Stripe Checkout Session server-side with the secret key, then confirm orders through a Stripe webhook. Set `NEXT_PUBLIC_PAYMENT_PROVIDER=stripe`.
- **Shopify:** either use Shopify as the backend (Storefront API: products from Shopify instead of `products.ts`, the cart as a Shopify Cart, checkout through Shopify Checkout) or switch fully to a Shopify theme. A provider implementation would return `{ status: "redirect", redirectUrl: checkoutUrl }`.

## Decision points (open)

- **Platform:** a custom Next.js build (this repo) plus a payment provider, or Shopify (hosted checkout, apps, less custom code)?
- **Payments:** Stripe, PayPal, Shopify Payments, Klarna and similar providers may restrict or exclude goods of Iranian origin because of sanctions and compliance policies. Check each provider's terms before building and get a written confirmation. **Not resolved here; this needs a decision, possibly with legal advice.**
- **Branding:** the wordmark and logo (for example the ouroboros "S" in the Project store) and the final colours and fonts. Should the shop name, Solofollia, or the label, dollvovcinte, lead?
- **Domain:** for example `solofollia.de` or `.eu`; email setup.
- **Hosting:** Vercel, Netlify or a self-hosted server (EU region, data protection, data-processing agreement).
- **EU VAT (OSS):** when shipping to other EU countries, the destination country's VAT rate may apply once the EU-wide threshold of €10,000 is exceeded (One-Stop-Shop). The shop currently uses 19 % everywhere. Check with a tax adviser.
- **Legal texts:** every page under Impressum, Datenschutz, AGB, Widerrufsbelehrung and Versand & Zahlung is a marked **placeholder** and must be written or reviewed by a lawyer. This includes the GPSR information on the product page (Regulation (EU) 2023/988) and the electronic withdrawal function (Directive (EU) 2023/2673).
- **Editorial copy:** the hero and Atelier texts are placeholders. Publish claims about origin and craft only once they can be backed up.

## Accessibility

Skip link, labelled form fields, visible focus states, keyboard-operable gallery and filters, an `aria-live` region for cart changes, and AA contrast for text colours. Motion only runs without `prefers-reduced-motion`.
