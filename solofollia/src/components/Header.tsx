"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { brand } from "@/data/content";
import { Star } from "./Ornament";

const nav = [
  { href: "/shop", label: "Kollektion" },
  { href: "/shop?kategorie=maentel", label: "Mäntel" },
  { href: "/shop?kategorie=kleider", label: "Kleider" },
  { href: "/#atelier", label: "Atelier" },
];

export function Header() {
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/92 backdrop-blur-sm">
      <div className="bg-teal text-ivory">
        <p className="mx-auto max-w-7xl px-5 py-2 text-center text-[0.75rem] tracking-[0.14em]">
          Entworfen &amp; gefertigt im Iran · Versand aus Deutschland · Kostenfreier Versand in DE ab 300 €
        </p>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 py-4 md:py-5">
        <div className="flex items-center">
          <button
            type="button"
            className="-ml-2 p-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? "Menü schließen" : "Menü öffnen"}</span>
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor">
              {open ? <path d="M4 4l14 14M18 4L4 18" /> : <path d="M2 7h18M2 15h18" />}
            </svg>
          </button>
          <nav aria-label="Hauptnavigation" className="hidden md:block">
            <ul className="flex gap-7 text-[0.8125rem] tracking-[0.14em] uppercase">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline pb-0.5">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" className="flex flex-col items-center text-center" aria-label={`${brand.shop} – Startseite`}>
          <span className="font-serif text-[1.75rem] leading-none tracking-[0.06em] md:text-[2.1rem]">{brand.shop}</span>
          <span className="mt-1 flex items-center gap-2 text-[0.625rem] tracking-[0.32em] text-muted uppercase">
            <Star size={9} className="text-saffron" />
            {brand.label}
            <Star size={9} className="text-saffron" />
          </span>
        </Link>

        <div className="flex justify-end">
          <Link href="/warenkorb" className="flex items-center gap-2 text-[0.8125rem] tracking-[0.14em] uppercase">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M4 7h12l-1 11H5L4 7Z" />
              <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
            </svg>
            <span className="hidden sm:inline">Warenkorb</span>
            <span
              className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-[0.7rem] text-ivory"
              aria-label={`${ready ? count : 0} Artikel im Warenkorb`}
            >
              {ready ? count : 0}
            </span>
          </Link>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile Navigation"
        hidden={!open}
        className="border-t border-line bg-ivory px-5 pb-6 md:hidden"
      >
        <ul className="flex flex-col divide-y divide-line">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block py-4 font-serif text-2xl">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
