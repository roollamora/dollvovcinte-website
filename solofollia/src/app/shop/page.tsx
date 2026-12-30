import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./ShopView";

export const metadata: Metadata = {
  title: "Kollektion",
  description: "Die aktuelle Kollektion von dollvovcinte: Mäntel, Kleider, Hemden, Strick und Accessoires.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-7xl px-5 py-16" />}>
      <ShopView />
    </Suspense>
  );
}
