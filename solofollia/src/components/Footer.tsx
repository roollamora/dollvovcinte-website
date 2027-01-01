import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--hairline)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="wordmark">Solofollia</p>
          <p className="mt-3 max-w-sm text-sm text-[var(--ivory-dim)]">
            Designerbekleidung von dollvovcinte. Lieferung nach Deutschland und
            in die EU. Alle Preise in Euro, inkl. MwSt.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-[var(--ivory-dim)] md:items-end">
          <Link href="/kollektion" className="nav-link">
            Kollektion
          </Link>
          <p>Designstudie — keine Bestellung</p>
        </div>
      </div>
    </footer>
  );
}
