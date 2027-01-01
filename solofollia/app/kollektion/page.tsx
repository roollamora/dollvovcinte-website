import type { Metadata } from "next";
import { ShopListing } from "@/components/ShopListing";

export const metadata: Metadata = {
  title: "Kollektion",
  description: "Alle Stücke von Solofollia, filterbar nach Kategorie, Größe und Farbe.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-8 md:px-10 md:py-10">
      <p className="caption text-xl text-muted">Kollektion</p>
      <h1 className="mt-2 text-3xl font-medium tracking-[0.02em] md:text-[2.15rem]">
        Stücke nach Stoff und Schnitt
      </h1>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">
        Filtern Sie nach Kategorie, Größe und Farbe. Alle Preise in Euro, inkl. MwSt.
      </p>
      <div className="mt-6">
        <ShopListing />
      </div>
    </div>
  );
}
