import Link from "next/link";

const LEGAL = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
  { href: "/agb", label: "AGB" },
  { href: "/widerruf", label: "Widerrufsbelehrung" },
  { href: "/versand-zahlung", label: "Versand & Zahlung" },
];

export function Footer() {
  return (
    <footer className="on-dark mt-32 bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 pb-10 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow text-paper/70">Solofollia</p>
            <p className="display mt-5 text-5xl md:text-7xl">
              Mode aus Teheran,
              <br />
              <em className="text-saffron">getragen in Europa.</em>
            </p>
          </div>
          <div className="md:col-span-3">
            <h2 className="eyebrow text-paper/70">Shop</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link className="link-underline" href="/shop">Gesamte Kollektion</Link></li>
              <li><Link className="link-underline" href="/shop?kategorie=kleider">Kleider</Link></li>
              <li><Link className="link-underline" href="/shop?kategorie=maentel-jacken">Mäntel & Jacken</Link></li>
              <li><Link className="link-underline" href="/warenkorb">Warenkorb</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h2 className="eyebrow text-paper/70">Rechtliches</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link className="link-underline" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col gap-3 border-t border-paper/20 pt-6 text-xs text-paper/70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Solofollia. Offizieller Händler von dollvovcinte (DVCT) in der EU.</p>
          <p>Alle Preise in Euro inkl. 19 % MwSt., zzgl. Versandkosten.</p>
        </div>
      </div>
    </footer>
  );
}
