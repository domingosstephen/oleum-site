"use client";

import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import { UNITS } from "@/lib/utils";

export function QuotePage() {
  const { unit, cart } = useStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    company: "", contact: "", email: "", country: "",
    products: cart.map((c) => c.id),
    volume: "", packaging: "Flexitank", incoterms: "CIF", port: "",
    cadence: "One-off", notes: "",
  });
  const update = (k: string, v: string | string[]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleProduct = (id: string) =>
    update("products", form.products.includes(id) ? form.products.filter((x) => x !== id) : [...form.products, id]);

  if (step === 4) {
    return (
      <main className="page page-quote">
        <section className="quote-done">
          <div className="quote-check">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M5 12l4 4L19 7" /></svg>
          </div>
          <h1 className="page-title">Quote received.<br />Reference <em>OLM-26-{Math.floor(1000 + Math.random() * 9000)}</em></h1>
          <p className="page-lede">Your account manager — likely Inés Tabernero — will reply within one business day with offer sheets and current vessel availability. Check your inbox; it has been logged to <strong>{form.email || "your address"}</strong>.</p>
          <div className="hero-actions">
            <Link href="/" className="btn btn-primary">Back to home</Link>
            <Link href="/catalog" className="btn btn-ghost">Continue browsing</Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page page-quote">
      <section className="cat-hero">
        <div className="eyebrow"><span className="eyebrow-dot" /><span>Request a quote · step {step} of 3</span></div>
        <h1 className="page-title">Tell us what you need.<br />We respond within a business day.</h1>
      </section>
      <section className="quote-stepper">
        {[1, 2, 3].map((s) => (
          <div key={s} className={`step${step >= s ? " is-done" : ""}${step === s ? " is-active" : ""}`}>
            <span className="step-num">{String(s).padStart(2, "0")}</span>
            <span className="step-label">{["Company", "Product & volume", "Logistics"][s - 1]}</span>
          </div>
        ))}
      </section>
      <section className="quote-form">
        {step === 1 && (
          <div className="form-grid">
            <label className="field"><span>Company name</span><input value={form.company} onChange={(e) => update("company", e.target.value)} placeholder="e.g. Polaris Foods S.A." /></label>
            <label className="field"><span>Contact name</span><input value={form.contact} onChange={(e) => update("contact", e.target.value)} placeholder="Full name" /></label>
            <label className="field"><span>Work email</span><input value={form.email} onChange={(e) => update("email", e.target.value)} type="email" placeholder="procurement@…" /></label>
            <label className="field"><span>Country of operation</span><input value={form.country} onChange={(e) => update("country", e.target.value)} placeholder="e.g. Germany" /></label>
            <div className="field-actions"><button className="btn btn-primary" onClick={() => setStep(2)}>Continue →</button></div>
          </div>
        )}
        {step === 2 && (
          <div className="form-grid">
            <div className="field field-full">
              <span>Products of interest</span>
              <div className="product-picker">
                {PRODUCTS.map((p) => (
                  <button key={p.id} type="button" className={`prod-pick${form.products.includes(p.id) ? " is-on" : ""}`} onClick={() => toggleProduct(p.id)}>
                    <span className="prod-pick-sw" style={{ background: p.swatch }} />
                    <span>
                      <div className="prod-pick-n">{p.name}</div>
                      <div className="prod-pick-f">{p.family} · {p.origin}</div>
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <label className="field"><span>Estimated annual volume ({UNITS[unit].label})</span><input value={form.volume} onChange={(e) => update("volume", e.target.value)} placeholder="e.g. 200,000" /></label>
            <label className="field">
              <span>Order cadence</span>
              <select value={form.cadence} onChange={(e) => update("cadence", e.target.value)}>
                <option>One-off</option><option>Monthly</option><option>Quarterly</option><option>Annual programme</option>
              </select>
            </label>
            <div className="field-actions">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Continue →</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="form-grid">
            <label className="field">
              <span>Preferred packaging</span>
              <select value={form.packaging} onChange={(e) => update("packaging", e.target.value)}>
                <option>Flexitank</option><option>ISO Tank</option><option>IBC Pallets</option><option>Drums</option><option>Bulk Vessel</option>
              </select>
            </label>
            <label className="field">
              <span>Incoterms</span>
              <select value={form.incoterms} onChange={(e) => update("incoterms", e.target.value)}>
                <option>FOB</option><option>CIF</option><option>DDP</option><option>EXW</option>
              </select>
            </label>
            <label className="field"><span>Destination port / city</span><input value={form.port} onChange={(e) => update("port", e.target.value)} placeholder="e.g. Rotterdam" /></label>
            <label className="field field-full"><span>Notes (certifications, target landed-cost, vessel preferences…)</span><textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={4} placeholder="Anything specific we should know." /></label>
            <div className="field-actions">
              <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary" onClick={() => setStep(4)}>Submit request →</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
