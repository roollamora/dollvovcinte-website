"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product, type Size } from "@/data/products";

const STORAGE_KEY = "solofollia.cart.v1";
const MAX_QTY = 5;

type StoredLine = { slug: string; size: Size; quantity: number };
export type CartLine = StoredLine & { product: Product; lineTotal: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  add: (slug: string, size: Size, quantity?: number) => void;
  setQuantity: (slug: string, size: Size, quantity: number) => void;
  remove: (slug: string, size: Size) => void;
  clear: () => void;
  announce: (message: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useState<StoredLine[]>([]);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setStored((JSON.parse(raw) as StoredLine[]).filter((l) => getProduct(l.slug)));
    } catch {
      /* corrupted storage — start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [stored, ready]);

  const announce = useCallback((msg: string) => {
    // Reset first so identical consecutive messages are re-announced.
    setMessage("");
    window.setTimeout(() => setMessage(msg), 50);
  }, []);

  const add = useCallback(
    (slug: string, size: Size, quantity = 1) => {
      const product = getProduct(slug);
      if (!product) return;
      setStored((prev) => {
        const existing = prev.find((l) => l.slug === slug && l.size === size);
        if (existing) {
          return prev.map((l) =>
            l === existing ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) } : l,
          );
        }
        return [...prev, { slug, size, quantity }];
      });
      announce(`${product.name}, Größe ${size}, wurde in den Warenkorb gelegt.`);
    },
    [announce],
  );

  const setQuantity = useCallback(
    (slug: string, size: Size, quantity: number) => {
      const q = Math.max(1, Math.min(MAX_QTY, quantity));
      setStored((prev) => prev.map((l) => (l.slug === slug && l.size === size ? { ...l, quantity: q } : l)));
      announce(`Menge auf ${q} geändert.`);
    },
    [announce],
  );

  const remove = useCallback(
    (slug: string, size: Size) => {
      const product = getProduct(slug);
      setStored((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)));
      if (product) announce(`${product.name}, Größe ${size}, wurde entfernt.`);
    },
    [announce],
  );

  const clear = useCallback(() => setStored([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = stored.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ ...l, product, lineTotal: product.price * l.quantity }] : [];
    });
    return {
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      ready,
      add,
      setQuantity,
      remove,
      clear,
      announce,
    };
  }, [stored, ready, add, setQuantity, remove, clear, announce]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
        {message}
      </div>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

export const CART_MAX_QTY = MAX_QTY;
