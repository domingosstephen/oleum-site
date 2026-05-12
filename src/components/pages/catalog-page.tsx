"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import { UNITS, formatPrice, formatVolume } from "@/lib/utils";
import { ProductDetail } from "@/components/product-detail";
import type { Product } from "@/lib/data";

export function CatalogPage() {
  const { currency, unit, addToCart } = useStore();
  const families = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.family)))];
  const [family, setFamily] = useState("All");
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");
  const [openP, setOpenP] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    let r = PRODUCTS.slice();
    if (family !== "All") r = r.filter((p) => p.family === family);
    if (q) r = r.filter((p) => (p.name + " " + p.family + " " + p.origin).toLowerCase().includes(q.toLowerCase()));
    if (sort === "price-asc") r.sort((a, b) => a.pricePerL - b.pricePerL);
    if (sort === "price-desc") r.sort((a, b) => b.pricePerL - a.pricePerL);
    if (sort === "moq-asc") r.sort((a, b) => a.moq - b.moq);
    return r;
  }, [family, sort, q]);

  return (
    <main className="page page-catalog">
      <section className="cat-hero">
        <div className="eyebrow"><span className="eyebrow-dot" /><span>Catalog · live pricing</span></div>
        <h1 className="page-title">Nine oils,<br />one shipping desk.</h1>
        <p className="page-lede">Prices update against weekly origin benchmarks. Volumes, packaging, and trade terms are negotiated per contract — click any product for full specification.</p>
      </section>
      <section className="cat-toolbar">
        <div className="filter-chips">
          {families.map((f) => (
            <button key={f} className={`chip${family === f ? " is-active" : ""}`} onClick={() => setFamily(f)}>
              {f}
              <span className="chip-count">{f === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.family === f).length}</span>
            </button>
          ))}
        </div>
        <div className="cat-toolbar-end">
          <div className="search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by origin, family, grade…" />
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort">
            <option value="featured">Featured</option>
            <option value="price-asc">Price · low to high</option>
            <option value="price-desc">Price · high to low</option>
            <option value="moq-asc">MOQ · ascending</option>
          </select>
        </div>
      </section>
      <section className="cat-grid">
        {filtered.map((p) => (
          <article key={p.id} className="prod-card" onClick={() => setOpenP(p)}>
            <div className="prod-swatch" style={{ background: p.swatch }}>
              <Image src={p.image} alt={p.name} fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 50vw, 25vw" />
              {p.tag && <span className="prod-tag">{p.tag}</span>}
            </div>
            <div className="prod-body">
              <div className="prod-family">{p.family} · {p.origin}</div>
              <h3 className="prod-name">{p.name}</h3>
              <div className="prod-grade">{p.grade}</div>
              <dl className="prod-specs">
                <div><dt>Smoke pt.</dt><dd>{p.smokePoint}</dd></div>
                <div><dt>Acidity</dt><dd>{p.acidity}</dd></div>
                <div><dt>MOQ</dt><dd>{formatVolume(p.moq, unit)}</dd></div>
              </dl>
              <div className="prod-footer">
                <div className="prod-price">
                  <span className="prod-price-v">{formatPrice(p.pricePerL, currency, unit)}</span>
                  <span className="prod-price-u">/ {UNITS[unit].label}</span>
                </div>
                <button className="btn btn-small" onClick={(e) => { e.stopPropagation(); addToCart(p); }}>Add to quote</button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {openP && <ProductDetail product={openP} onClose={() => setOpenP(null)} />}
    </main>
  );
}
