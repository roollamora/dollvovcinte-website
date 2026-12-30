import Link from "next/link";
import { brand } from "@/data/content";
import { categories } from "@/data/products";
import { Divider, GirihPattern } from "./Ornament";

const legal = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
  { href: "/widerrufsbelehrung", label: "Widerrufsbelehrung" },
  { href: "/versand-zahlung", label: "Versand & Zahlung" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-teal-deep text-ivory">
      <GirihPattern className="text-saffron opacity-[0.08]" scale={72} />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-4xl">{brand.shop}</p>
            <p className="mt-3 max-w-sm text-ivory/80">
              Offizieller Onlinehandel für {brand.label} ({brand.short}) in Deutschland und der EU. Entworfen und gefertigt
              im Iran.
            </p>
          </div>
          <div>
            <h2 className="eyebrow mb-4 font-sans text-saffron">Kollektion</h2>
            <ul className="space-y-2 text-ivory/85">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?kategorie=${c.id}`} className="link-underline hover:text-ivory">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow mb-4 font-sans text-saffron">Service & Rechtliches</h2>
            <ul className="space-y-2 text-ivory/85">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/widerrufsbelehrung#widerruf-erklaeren" className="link-underline hover:text-ivory">
                  Vertrag widerrufen
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <Divider className="mt-14 text-saffron" />
        <p className="mt-6 text-center text-[0.8125rem] text-ivory/70">
          © 2026 {brand.shop} · Alle Preise inkl. 19 % MwSt., zzgl. Versandkosten · Demo-Shop mit Platzhalterdaten
        </p>
      </div>
    </footer>
  );
}
