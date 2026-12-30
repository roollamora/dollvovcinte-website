import type { Metadata } from "next";
import { Confirmation } from "./Confirmation";

export const metadata: Metadata = { title: "Vielen Dank für Ihre Bestellung", robots: { index: false } };

export default function ConfirmationPage() {
  return <Confirmation />;
}
