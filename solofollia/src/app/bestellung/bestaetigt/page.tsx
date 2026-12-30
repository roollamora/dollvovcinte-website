import type { Metadata } from "next";
import { Confirmation } from "./confirmation";

export const metadata: Metadata = { title: "Bestellbestätigung", robots: { index: false } };

export default function ConfirmationPage() {
  return <Confirmation />;
}
