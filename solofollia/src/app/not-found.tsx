import Link from "next/link";
import { Star } from "@/components/Ornament";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <Star size={26} className="mx-auto text-saffron" />
      <h1 className="mt-6 text-5xl">Seite nicht gefunden</h1>
      <p className="mt-4 text-muted">Diese Seite existiert nicht oder nicht mehr.</p>
      <Link href="/shop" className="btn btn-primary mt-10">
        Zur Kollektion
      </Link>
    </div>
  );
}
