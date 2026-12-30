import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "./shop-view";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto min-h-[60vh] max-w-[1600px] px-5 md:px-10" />}>
      <ShopView />
    </Suspense>
  );
}
