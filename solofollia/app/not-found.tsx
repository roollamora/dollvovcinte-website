import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-[12px] tracking-[0.14em] text-muted">404</p>
      <h1 className="mt-3 text-[28px] font-medium tracking-[-0.03em]">Seite nicht gefunden</h1>
      <p className="mt-4 max-w-md text-[14px] leading-6 text-muted">
        Dieses Stück oder diese Seite gibt es in der Designstudie nicht.
      </p>
      <Link href="/shop" className="mt-8 inline-block border-b border-ink pb-0.5 text-[13px]">
        Zur Kollektion
      </Link>
    </div>
  );
}
