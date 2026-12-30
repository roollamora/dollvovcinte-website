import Link from "next/link";
import { brand } from "@/data/content";
import { categories } from "@/data/products";

const legal = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
  { href: "/widerrufsbelehrung", label: "Widerrufsbelehrung" },
  { href: "/versand-zahlung", label: "Versand & Zahlung" },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-chocolate-deep text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-4xl font-light tracking-[0.04em]">{brand.shop}</p>
            <p className="mt-3 max-w-sm text-cream/80">
              Offizieller Onlinehandel für {brand.label} ({brand.short}) in Deutschland und der EU. Seide, Wolle und Leinen
              in klaren Schnitten.
            </p>
          </div>
          <div>
            <h2 className="eyebrow mb-4 font-sans text-cream/60">Kollektion</h2>
            <ul className="space-y-2 text-cream/85">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?kategorie=${c.id}`} className="link-underline hover:text-cream">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-4 font-sans text-cream/60">Service & Rechtliches</h2>
            <ul className="space-y-2 text-cream/85">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-cream">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/widerrufsbelehrung#widerruf-erklaeren" className="link-underline hover:text-cream">
                  Vertrag widerrufen
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <hr className="mt-14 border-cream/15" />
        <p className="mt-6 text-center text-[0.8125rem] text-cream/70">
          © 2026 {brand.shop} · Alle Preise inkl. 19 % MwSt., zzgl. Versandkosten · Demo-Shop mit Platzhalterdaten
        </p>
      </div>
    </footer>
  );
}
