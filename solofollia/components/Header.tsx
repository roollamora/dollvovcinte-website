"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/shop", label: "Kollektion" },
  { href: "/shop?kategorie=Jacken", label: "Jacken" },
  { href: "/shop?kategorie=Accessoires", label: "Schals" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <span className="mark" aria-hidden="true" />
          <span className="text-[13px] font-medium tracking-[0.18em]">SOLOFOLLIA</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Hauptnavigation">
          {links.map((link) => {
            const active =
              link.href === "/shop"
                ? pathname === "/shop" || pathname.startsWith("/product")
                : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] tracking-[0.04em] ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden text-[13px] text-muted sm:inline">DE / EUR</span>
          <button
            type="button"
            className="text-[13px] tracking-[0.04em] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-paper px-4 py-4 md:hidden"
          aria-label="Mobile Navigation"
        >
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[15px]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
