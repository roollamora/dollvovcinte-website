"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [solid, setSolid] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
    if (!isHome) {
      setSolid(true);
      return;
    }
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        solid || open ? "bg-[var(--canvas)]/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:h-16 md:px-10">
        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          <Link
            href="/kollektion"
            className="nav-link"
            aria-current={pathname.startsWith("/kollektion") ? "page" : undefined}
          >
            Kollektion
          </Link>
          <Link href="/#look" className="nav-link">
            Look
          </Link>
        </nav>

        <button
          type="button"
          className="nav-link md:hidden"
          aria-expanded={open}
          aria-controls="mobil-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Schließen" : "Menü"}
        </button>

        <Link href="/" className="wordmark absolute left-1/2 -translate-x-1/2">
          Solofollia
        </Link>

        <p className="hidden text-[0.68rem] tracking-[0.18em] text-[var(--ivory)] uppercase md:block">
          DVCT
        </p>
        <span className="w-10 md:hidden" aria-hidden="true" />
      </div>

      {open ? (
        <nav
          id="mobil-nav"
          className="border-t border-[var(--hairline)] px-5 py-6 md:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-4">
            <Link href="/kollektion" className="nav-link">
              Kollektion
            </Link>
            <Link href="/#look" className="nav-link">
              Look
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
