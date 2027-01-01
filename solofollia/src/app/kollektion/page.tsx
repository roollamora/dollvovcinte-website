import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = {
  title: "Kollektion",
};

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-10 md:pt-24">
      <p className="text-[0.68rem] tracking-[0.2em] text-[var(--ivory-dim)] uppercase">
        Winter 2027
      </p>
      <h1 className="mt-3 text-3xl font-light tracking-wide">Kollektion</h1>
      <p className="mt-3 max-w-xl text-sm text-[var(--ivory-dim)]">
        Alle Preise in Euro, inkl. MwSt. Filter nach Kategorie, Größe und Farbe.
      </p>
      <div className="mt-10">
        <ShopGrid />
      </div>
    </main>
  );
}
