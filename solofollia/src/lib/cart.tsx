"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product } from "@/data/products";

const STORAGE_KEY = "solofollia.cart.v1";

export interface CartItem {
  slug: string;
  size: string;
  quantity: number;
}

export interface CartLine extends CartItem {
  product: Product;
  lineTotalCents: number;
}

interface CartContextValue {
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  add: (slug: string, size: string, quantity?: number) => void;
  setQuantity: (slug: string, size: string, quantity: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  /** Text für die aria-live-Region */
  announcement: string;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch {
      /* ungültiger Speicherinhalt wird ignoriert */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const announce = useCallback((text: string) => {
    setAnnouncement("");
    requestAnimationFrame(() => setAnnouncement(text));
  }, []);

  const add = useCallback(
    (slug: string, size: string, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.slug === slug && i.size === size);
        if (existing) {
          return prev.map((i) => (i === existing ? { ...i, quantity: Math.min(i.quantity + quantity, 9) } : i));
        }
        return [...prev, { slug, size, quantity }];
      });
      const name = getProduct(slug)?.name ?? "Artikel";
      announce(`${name}, Größe ${size}, wurde in den Warenkorb gelegt.`);
    },
    [announce],
  );

  const setQuantity = useCallback(
    (slug: string, size: string, quantity: number) => {
      const q = Math.max(1, Math.min(9, quantity));
      setItems((prev) => prev.map((i) => (i.slug === slug && i.size === size ? { ...i, quantity: q } : i)));
      announce(`Menge auf ${q} geändert.`);
    },
    [announce],
  );

  const remove = useCallback(
    (slug: string, size: string) => {
      setItems((prev) => prev.filter((i) => !(i.slug === slug && i.size === size)));
      const name = getProduct(slug)?.name ?? "Artikel";
      announce(`${name} wurde aus dem Warenkorb entfernt.`);
    },
    [announce],
  );

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = items.flatMap((i) => {
      const product = getProduct(i.slug);
      return product ? [{ ...i, product, lineTotalCents: product.priceCents * i.quantity }] : [];
    });
    return {
      ready,
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      subtotalCents: lines.reduce((n, l) => n + l.lineTotalCents, 0),
      add,
      setQuantity,
      remove,
      clear,
      announcement,
    };
  }, [items, ready, add, setQuantity, remove, clear, announcement]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart muss innerhalb von <CartProvider> verwendet werden");
  return ctx;
}

export function CartAnnouncer() {
  const { announcement } = useCart();
  return (
    <div aria-live="polite" aria-atomic="true" role="status" className="sr-only">
      {announcement}
    </div>
  );
}
