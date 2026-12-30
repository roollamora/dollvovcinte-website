"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct } from "@/data/products";
import { MAX_QUANTITY, type CartLine } from "@/lib/order";

const STORAGE_KEY = "solofollia:cart";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  ready: boolean;
  add: (slug: string, size: string) => void;
  setQuantity: (slug: string, size: string, quantity: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      /* ignore corrupt storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const nameOf = (slug: string) => getProduct(slug)?.name ?? "Artikel";

  const add = useCallback((slug: string, size: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug && l.size === size);
      if (existing) {
        return prev.map((l) => (l === existing ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + 1) } : l));
      }
      return [...prev, { slug, size, quantity: 1 }];
    });
    setAnnouncement(`${nameOf(slug)}, Größe ${size}, wurde dem Warenkorb hinzugefügt.`);
  }, []);

  const setQuantity = useCallback((slug: string, size: string, quantity: number) => {
    const q = Math.max(1, Math.min(MAX_QUANTITY, quantity));
    setLines((prev) => prev.map((l) => (l.slug === slug && l.size === size ? { ...l, quantity: q } : l)));
    setAnnouncement(`Menge für ${nameOf(slug)} auf ${q} geändert.`);
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)));
    setAnnouncement(`${nameOf(slug)}, Größe ${size}, wurde entfernt.`);
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, ready, count: lines.reduce((n, l) => n + l.quantity, 0), add, setQuantity, remove, clear }),
    [lines, ready, add, setQuantity, remove, clear],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <div aria-live="polite" role="status" className="sr-only">
        {announcement}
      </div>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
