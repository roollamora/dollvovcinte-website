import Link from "next/link";
import { categories } from "@/data/products";

const LEGAL = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
  { href: "/widerruf", label: "Widerrufsbelehrung" },
  { href: "/versand-zahlung", label: "Versand & Zahlung" },
];

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-rule">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="font-serif text-xl tracking-[var(--tracking-wordmark)]">SOLOFOLLIA</p>
          <p className="mt-4 max-w-sm text-ash">
            Kleidung von dollvovcinte (DVCT). Ruhige Formen und ausgesuchte Materialien, in kleinen Serien gefertigt. Versand innerhalb der Europäischen Union.
          </p>
        </div>
        <nav aria-label="Kollektion">
          <h2 className="label mb-5 text-ash">Kollektion</h2>
          <ul className="space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/shop?kategorie=${c.slug}`} className="link-quiet">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Rechtliches">
          <h2 className="label mb-5 text-ash">Service</h2>
          <ul className="space-y-2.5">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-quiet">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col gap-2 border-t border-rule px-5 py-6 text-xs text-ash md:flex-row md:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Solofollia. Alle Preise inkl. MwSt.</p>
        <p>Versand innerhalb der EU</p>
      </div>
    </footer>
  );
}
