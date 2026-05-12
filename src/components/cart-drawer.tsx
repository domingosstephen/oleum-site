"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { CURRENCIES, UNITS, formatVolume } from "@/lib/utils";

export function CartDrawer() {
  const router = useRouter();
  const { cart, removeFromCart, updateQty, currency, unit, cartOpen, setCartOpen } = useStore();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const total = cart.reduce((acc, c) => acc + c.pricePerL * c.volume * CURRENCIES[currency].rate, 0);
  const fmtTotal = `${CURRENCIES[currency].sym}${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  return (
    <div className="cart-overlay" onClick={() => setCartOpen(false)}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-head">
          <h2>Quote cart</h2>
          <button className="pd-close" onClick={() => setCartOpen(false)}>×</button>
        </div>
        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-mark">∅</div>
            <p>No products yet. Browse the catalog and add items to draft a quote.</p>
          </div>
        ) : (
          <div className="cart-items">
            {cart.map((c) => (
              <div key={c.id} className="cart-item">
                <div className="cart-sw" style={{ background: c.swatch }} />
                <div className="cart-meta">
                  <div className="cart-name">{c.name}</div>
                  <div className="cart-fam">{c.family} · {c.origin}</div>
                  <div className="cart-qty">
                    <button onClick={() => updateQty(c.id, Math.max(c.moq, c.volume - 5000))}>−</button>
                    <span>{formatVolume(c.volume, unit)}</span>
                    <button onClick={() => updateQty(c.id, c.volume + 5000)}>+</button>
                  </div>
                </div>
                <div className="cart-line">
                  <div className="cart-line-v">{`${CURRENCIES[currency].sym}${(c.pricePerL * c.volume * CURRENCIES[currency].rate).toLocaleString(undefined, { maximumFractionDigits: 0 })}`}</div>
                  <button className="cart-rm" onClick={() => removeFromCart(c.id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="cart-foot">
          <div className="cart-total">
            <span>Indicative total</span>
            <strong>{fmtTotal}</strong>
          </div>
          <button
            className="btn btn-primary btn-full"
            disabled={cart.length === 0}
            onClick={() => { setCartOpen(false); router.push("/quote"); }}
          >
            Convert to quote request →
          </button>
          <div className="cart-note">Final pricing confirmed by your account manager. Subject to current vessel availability.</div>
        </div>
      </aside>
    </div>
  );
}
