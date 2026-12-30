"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./cart-provider";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?sortierung=neu", label: "Neuheiten" },
  { href: "/#atelier", label: "Atelier" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cartLabel = ready ? `Warenkorb, ${count} Artikel` : "Warenkorb";

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bone/95 backdrop-blur-sm">
      <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-20 md:px-10">
        <nav aria-label="Hauptnavigation" className="hidden md:block">
          <ul className="flex gap-8">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="label link-quiet py-1"
                  aria-current={item.href === "/shop" && pathname === "/shop" ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="label justify-self-start py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Schließen" : "Menü"}
        </button>

        <Link href="/" className="flex flex-col items-center text-center" aria-label="Solofollia – Startseite">
          <span className="font-serif text-[1.35rem] font-normal leading-none tracking-[var(--tracking-wordmark)] md:text-[1.75rem]" style={{ marginRight: "-0.42em" }}>
            SOLOFOLLIA
          </span>
          <span className="mt-1.5 font-serif text-[0.8125rem] italic leading-none text-ash">dollvovcinte</span>
        </Link>

        <div className="justify-self-end">
          <Link href="/warenkorb" className="label link-quiet py-1" aria-label={cartLabel}>
            <span className="hidden sm:inline">Warenkorb</span>
            <span className="sm:hidden">Tasche</span>
            <span aria-hidden="true" className="ml-1.5 tabular-nums">
              ({ready ? count : 0})
            </span>
          </Link>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile Navigation"
        hidden={!open}
        className="border-t border-rule bg-bone px-5 pb-10 pt-6 md:hidden"
      >
        <ul className="flex flex-col gap-5">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="display text-3xl">
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-4 border-t border-rule pt-5">
            <Link href="/versand-zahlung" className="label text-ash">
              Versand & Zahlung
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
