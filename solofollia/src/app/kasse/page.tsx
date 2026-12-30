import type { Metadata } from "next";
import { Checkout } from "./Checkout";
import { Divider } from "@/components/Ornament";

export const metadata: Metadata = { title: "Kasse", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <header className="mb-12 text-center">
        <h1 className="text-5xl md:text-6xl">Kasse</h1>
        <Divider className="mx-auto mt-6 w-40 text-saffron" />
      </header>
      <Checkout />
    </div>
  );
}
