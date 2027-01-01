import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="text-base font-medium tracking-[0.04em]">Solofollia</p>
          <p className="caption mt-1 text-muted">Stoff und Schnitt, ruhig getragen.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted md:items-end">
          <Link href="/kollektion" className="hover:text-ink">
            Kollektion
          </Link>
          <p>Preise in Euro, inkl. MwSt.</p>
          <p>Lieferung nach Deutschland und in die EU.</p>
        </div>
      </div>
    </footer>
  );
}
