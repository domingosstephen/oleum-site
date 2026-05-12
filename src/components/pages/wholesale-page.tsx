"use client";

import { useState } from "react";
import { TIERS, FAQ } from "@/lib/data";
import { SectionHead } from "@/components/section-head";

export function WholesalePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="page page-wholesale">
      <section className="cat-hero">
        <div className="eyebrow"><span className="eyebrow-dot" /><span>Wholesale · pricing & MOQ</span></div>
        <h1 className="page-title">Four tiers,<br />indexed against origin.</h1>
        <p className="page-lede">Our price book moves with commodity benchmarks — Brent for transport, AOC for olive, MPOB for palm — so contracts stay rational over a multi-year programme. Margins shown are typical discounts off list at the same volume.</p>
      </section>
      <section className="tier-table">
        <div className="tier-row tier-row--head">
          <div>Tier</div><div>Annual volume</div><div>Terms</div><div>Lead time</div><div>Price level</div><div>Best for</div>
        </div>
        {TIERS.map((t, i) => (
          <div key={i} className="tier-row">
            <div className="tier-name"><span className="tier-num">{String(i + 1).padStart(2, "0")}</span>{t.name}</div>
            <div>{t.vol}</div><div>{t.terms}</div><div>{t.lead}</div>
            <div className="tier-margin">{t.margin}</div><div className="tier-best">{t.best}</div>
          </div>
        ))}
      </section>
      <section className="pricing-detail">
        <SectionHead num="02" kicker="How pricing works" title={<>Transparent benchmarks,<br />no hidden conversion fees.</>} />
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-card-num">A</div>
            <h3>Index-linked</h3>
            <p>Contract prices are quoted as benchmark + premium. The premium is fixed for the contract term; the benchmark moves with the market. You see both lines on every invoice.</p>
          </div>
          <div className="pricing-card">
            <div className="pricing-card-num">B</div>
            <h3>Volume discounts</h3>
            <p>Step discounts apply at 20,000 L, 200,000 L, and full-vessel volumes. Multi-product orders aggregate toward the same step.</p>
          </div>
          <div className="pricing-card">
            <div className="pricing-card-num">C</div>
            <h3>Hedging available</h3>
            <p>Programme buyers can fix the benchmark portion for up to 12 months via our trading desk. Useful for QSR and CPG operators with fixed retail prices.</p>
          </div>
        </div>
      </section>
      <section className="faq">
        <SectionHead num="03" kicker="Common questions" title="The things every new buyer asks." />
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <button key={i} className={`faq-item${openFaq === i ? " is-open" : ""}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
              <div className="faq-q">
                <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                <span>{f.q}</span>
                <span className="faq-toggle">{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && <div className="faq-a">{f.a}</div>}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
