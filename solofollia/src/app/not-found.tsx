import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <p className="eyebrow text-muted">404</p>
      <h1 className="mt-4 text-5xl">Seite nicht gefunden</h1>
      <p className="mt-4 text-muted">Diese Seite existiert nicht oder nicht mehr.</p>
      <Link href="/shop" className="btn btn-primary mt-10">
        Zur Kollektion
      </Link>
    </div>
  );
}
