"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import type { Product } from "@/lib/data";
import { useStore } from "@/lib/store";
import { CURRENCIES, UNITS, formatPrice } from "@/lib/utils";

export function ProductDetail({
  product, onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { currency, unit, addToCart } = useStore();
  const [volume, setVolume] = useState(product.moq);
  const [pack, setPack] = useState(product.packaging[0]);
  const [incoterm, setIncoterm] = useState("CIF");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  const total = product.pricePerL * volume * CURRENCIES[currency].rate;
  const fmtTotal = `${CURRENCIES[currency].sym}${total.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  return (
    <div className="pd-overlay" onClick={onClose}>
      <div className="pd-modal" onClick={(e) => e.stopPropagation()}>
        <button className="pd-close" onClick={onClose} aria-label="Close">×</button>
        <div className="pd-grid">
          <div className="pd-art" style={{ background: product.swatch }}>
            <Image src={product.image} alt={product.name} fill style={{ objectFit: "cover" }} sizes="50vw" />
            <div className="pd-art-label">
              <div className="pd-art-num">SKU · {product.id.toUpperCase()}</div>
              <div className="pd-art-fam">{product.family}</div>
            </div>
          </div>
          <div className="pd-body">
            <div className="eyebrow"><span className="eyebrow-dot" /><span>{product.origin}</span></div>
            <h2 className="pd-name">{product.name}</h2>
            <div className="pd-grade">{product.grade}</div>
            <p className="pd-blurb">{product.blurb}</p>
            <div className="pd-section-label">Specification</div>
            <dl className="pd-specs">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="pd-spec-row"><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="pd-section-label">Configure</div>
            <div className="pd-config">
              <label>
                <span>Packaging</span>
                <select value={pack} onChange={(e) => setPack(e.target.value)}>
                  {product.packaging.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label>
                <span>Incoterms</span>
                <select value={incoterm} onChange={(e) => setIncoterm(e.target.value)}>
                  <option>FOB</option><option>CIF</option><option>DDP</option><option>EXW</option>
                </select>
              </label>
              <label>
                <span>Volume ({UNITS[unit].label})</span>
                <input type="number" min={product.moq / UNITS[unit].factor} step={1000}
                  value={Math.round(volume / UNITS[unit].factor)}
                  onChange={(e) => setVolume(Number(e.target.value) * UNITS[unit].factor)} />
              </label>
            </div>
            <div className="pd-totals">
              <div>
                <div className="pd-totals-label">Unit price</div>
                <div className="pd-totals-v">{formatPrice(product.pricePerL, currency, unit)} <span className="pd-totals-u">/ {UNITS[unit].label}</span></div>
              </div>
              <div>
                <div className="pd-totals-label">Indicative total</div>
                <div className="pd-totals-v pd-totals-v--big">{fmtTotal}</div>
              </div>
            </div>
            <div className="pd-actions">
              <button className="btn btn-primary btn-full" onClick={() => { addToCart(product, volume); onClose(); }}>Add to quote</button>
              <button className="btn btn-ghost" onClick={onClose}>Continue browsing</button>
            </div>
            <div className="pd-note">Final pricing confirmed by your account manager within 1 business day. Subject to current vessel availability.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
