"use client";

import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { PRODUCTS, CAPABILITIES, STATS } from "@/lib/data";
import { UNITS, formatPrice, formatVolume } from "@/lib/utils";
import { SectionHead } from "@/components/section-head";

export function HomePage() {
  const { currency, unit, addToCart } = useStore();
  const featured = PRODUCTS.slice(0, 4);

  return (
    <main className="page page-home">
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>Wholesale culinary oils · est. 1998</span>
            </div>
            <h1 className="hero-title">
              Bulk oils,<br /><em>sourced</em>, refined,<br />and shipped on schedule.
            </h1>
            <p className="hero-lede">
              Oleum supplies food manufacturers and distributors with consistent, traceable cooking oils — from refined sunflower and rapeseed to RSPO segregated palm — alongside an ISCC-certified UCO recovery programme.
            </p>
            <div className="hero-actions">
              <Link href="/catalog" className="btn btn-primary">Browse catalog →</Link>
              <Link href="/quote" className="btn btn-ghost">Request a quote</Link>
            </div>
            <div className="hero-meta">
              <div><div className="meta-k">FOB · CIF · DDP</div><div className="meta-l">Trade terms</div></div>
              <div><div className="meta-k">5,000 L</div><div className="meta-l">Minimum trial order</div></div>
              <div><div className="meta-k">10–21 days</div><div className="meta-l">Container lead time</div></div>
            </div>
          </div>
          <div className="hero-art">
            <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/site/hero.jpeg" alt="Palm oil fruit and refined oil on wooden table" fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 100vw, 45vw" priority />
            </div>
            <div className="hero-art-caption">
              <span className="caption-num">01</span>
              <span>Picual harvest · Andalucía, November</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        {STATS.map((s, i) => (
          <div key={i} className="stat">
            <div className="stat-v">{s.v}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        ))}
      </section>

      <section className="featured">
        <SectionHead num="01" kicker="Catalog"
          title={<>Nine grades of oil,<br />specified for industrial scale.</>}
          lede="Every lot ships with a current Certificate of Analysis, allergen statement, and origin documentation. Trial blends and custom refinement available on contract."
        />
        <div className="featured-grid">
          {featured.map((p) => (
            <Link href="/catalog" key={p.id} className="prod-card prod-card--featured">
              <div className="prod-swatch" style={{ background: p.swatch }}>
                <Image src={p.image} alt={p.name} fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 50vw, 25vw" />
                <span className="prod-tag">{p.tag || p.family}</span>
              </div>
              <div className="prod-body">
                <div className="prod-family">{p.family} · {p.origin}</div>
                <h3 className="prod-name">{p.name}</h3>
                <div className="prod-meta">
                  <span>{formatPrice(p.pricePerL, currency, unit)} <span className="prod-meta-sub">/ {UNITS[unit].label}</span></span>
                  <span className="prod-meta-sep">·</span>
                  <span>MOQ {formatVolume(p.moq, unit)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/catalog" className="btn btn-link">View full catalog →</Link>
      </section>

      <section className="capabilities">
        <SectionHead num="02" kicker="Capabilities" title="What we actually do." />
        <div className="cap-grid">
          {CAPABILITIES.map((c, i) => (
            <div key={i} className="cap">
              <div className="cap-num">{c.k}</div>
              <h3 className="cap-title">{c.t}</h3>
              <p className="cap-desc">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="origin">
        <div className="origin-grid">
          <div className="origin-art">
            <div style={{ position: "relative", aspectRatio: "3/4", borderRadius: 4, overflow: "hidden" }}>
              <Image src="/images/site/origin.jpeg" alt="Oil palm fruit processing at industrial mill" fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 100vw, 45vw" />
            </div>
          </div>
          <div className="origin-copy">
            <SectionHead num="03" kicker="Provenance" title={<>Twenty-eight years of forward contracts<span className="sage-period">.</span></>} />
            <p>Oleum was founded in 1998 as a single-mill exporter from Córdoba. Today we maintain forward contracts with growers and crushers across nine countries — and we send our own QA team to each origin every quarter.</p>
            <p>That continuity is why a 200,000-litre programme order tastes the same in March as it does in October. It is also why we know where every batch came from, when it was crushed, and what arrived at port.</p>
            <Link href="/about" className="btn btn-link">Read about Oleum →</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-grid">
          <h2 className="cta-title">Ready to talk volumes?</h2>
          <p className="cta-desc">Send us your specification, target landed-cost, and destination port. We will reply with offer sheets and current vessel availability within one business day.</p>
          <div className="cta-actions">
            <Link href="/quote" className="btn btn-primary btn-on-dark">Request a quote</Link>
            <Link href="/wholesale" className="btn btn-ghost btn-on-dark">See wholesale tiers</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
