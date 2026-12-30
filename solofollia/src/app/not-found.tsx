import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 py-32 md:px-10">
      <p className="eyebrow text-oxblood">Fehler 404</p>
      <h1 className="display mt-4 text-giant">
        Diese Seite <em>gibt es nicht.</em>
      </h1>
      <Link href="/shop" className="btn btn-primary mt-10">
        Zur Kollektion
      </Link>
    </div>
  );
}
