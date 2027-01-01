import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 py-40 md:px-10">
      <h1 className="text-2xl font-light">Seite nicht gefunden</h1>
      <p className="mt-4 text-[var(--ivory-dim)]">
        Diese Adresse gibt es in der Kollektion nicht.
      </p>
      <Link
        href="/kollektion"
        className="mt-8 inline-block border-b border-[var(--brass)] pb-1 text-sm tracking-wide"
      >
        Zur Kollektion
      </Link>
    </main>
  );
}
