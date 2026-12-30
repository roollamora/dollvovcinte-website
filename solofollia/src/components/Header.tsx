"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";

const NAV = [
  { href: "/shop", label: "Kollektion" },
  { href: "/shop?kategorie=kleider", label: "Kleider" },
  { href: "/shop?kategorie=maentel-jacken", label: "Mäntel" },
  { href: "/#journal", label: "Journal" },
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
    <>
      <div className="on-dark bg-oxblood text-paper">
        <p className="eyebrow mx-auto max-w-[1600px] px-5 py-2 text-center text-[0.625rem] md:px-10">
          Versandkostenfrei ab 300 € · Kollektion Herbst / Winter 2026
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-10">
          <nav aria-label="Hauptnavigation" className="hidden md:block">
            <ul className="flex gap-7">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="eyebrow link-underline py-2">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="eyebrow justify-self-start py-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Schließen" : "Menü"}
          </button>

          <Link href="/" className="display text-center text-[1.6rem] tracking-[0.12em] md:text-[2.1rem]" aria-label="Solofollia – Startseite">
            SOLOFOLLIA
          </Link>

          <div className="flex justify-end">
            <Link href="/warenkorb" className="eyebrow link-underline py-2">
              Warenkorb <span aria-hidden="true">({ready ? count : 0})</span>
              <span className="sr-only">, {ready ? count : 0} Artikel</span>
            </Link>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Hauptnavigation mobil" className="border-t border-line bg-cream md:hidden">
            <ul className="px-5 py-6">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="display block py-3 text-4xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
