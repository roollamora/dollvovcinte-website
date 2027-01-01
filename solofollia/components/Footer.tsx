import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="flex items-center gap-2.5 text-[13px] font-medium tracking-[0.18em]">
            <span className="mark" aria-hidden="true" />
            SOLOFOLLIA
          </p>
          <p className="mt-4 max-w-xs text-[13px] leading-6 text-muted">
            Kleidung von dollvovcinte. Klare Schnitte, getragen im Tageslicht.
          </p>
        </div>
        <div>
          <p className="text-[12px] tracking-[0.12em] text-muted">KOLLEKTION</p>
          <ul className="mt-4 space-y-2 text-[13px]">
            <li>
              <Link href="/shop" className="hover:underline">
                Alle Stücke
              </Link>
            </li>
            <li>
              <Link href="/shop?kategorie=Jacken" className="hover:underline">
                Jacken
              </Link>
            </li>
            <li>
              <Link href="/shop?kategorie=Röcke" className="hover:underline">
                Röcke
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-[12px] tracking-[0.12em] text-muted">VERSAND</p>
          <p className="mt-4 max-w-xs text-[13px] leading-6 text-muted">
            Lieferung nach Deutschland und in die EU. Preise in Euro, inklusive
            Mehrwertsteuer.
          </p>
          <p className="mt-4 text-[12px] text-muted">Designstudie · Platzhalterfotos</p>
        </div>
      </div>
    </footer>
  );
}
