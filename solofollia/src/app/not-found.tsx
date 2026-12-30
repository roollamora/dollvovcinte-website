import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-40 text-center">
      <p className="label text-ash">404</p>
      <h1 className="display mt-6 text-5xl">Diese Seite gibt es nicht.</h1>
      <Link href="/shop" className="btn btn-secondary mt-12">
        Zum Shop
      </Link>
    </div>
  );
}
