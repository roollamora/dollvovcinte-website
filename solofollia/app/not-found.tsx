import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-24 md:px-10">
      <p className="caption text-2xl">Dieses Stück ist nicht in der Kollektion.</p>
      <Link href="/kollektion" className="mt-6 inline-block text-sm underline underline-offset-4">
        Zur Kollektion
      </Link>
    </div>
  );
}
