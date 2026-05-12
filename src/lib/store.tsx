"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "./data";

interface CartItem extends Product {
  volume: number;
}

interface StoreContextType {
  currency: string;
  setCurrency: (c: string) => void;
  unit: string;
  setUnit: (u: string) => void;
  cart: CartItem[];
  addToCart: (p: Product, vol?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, vol: number) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toast: string | null;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState("USD");
  const [unit, setUnit] = useState("L");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const addToCart = useCallback((p: Product, vol?: number) => {
    const v = vol || p.moq;
    setCart((cur) => {
      const ex = cur.find((c) => c.id === p.id);
      if (ex) return cur.map((c) => c.id === p.id ? { ...c, volume: c.volume + v } : c);
      return [...cur, { ...p, volume: v }];
    });
    setToast(`${p.name} added to quote`);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((c) => c.filter((x) => x.id !== id));
  }, []);

  const updateQty = useCallback((id: string, v: number) => {
    setCart((c) => c.map((x) => x.id === id ? { ...x, volume: v } : x));
  }, []);

  return (
    <StoreContext.Provider value={{
      currency, setCurrency, unit, setUnit,
      cart, addToCart, removeFromCart, updateQty,
      cartOpen, setCartOpen, toast,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
