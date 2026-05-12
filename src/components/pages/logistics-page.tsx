import Link from "next/link";
import { LOGISTICS } from "@/lib/data";
import { SectionHead } from "@/components/section-head";
import { PhotoPlaceholder } from "@/components/photo-placeholder";

export function LogisticsPage() {
  return (
    <main className="page page-logistics">
      <section className="cat-hero">
        <div className="eyebrow"><span className="eyebrow-dot" /><span>Logistics · shipping</span></div>
        <h1 className="page-title">Five ways out,<br />one shipping desk.</h1>
        <p className="page-lede">From a single pallet of drums to a 5,000-tonne vessel parcel, we keep one document trail and one operations contact through the whole shipment. Below is what each mode looks like in practice.</p>
      </section>
      <section className="logi-table">
        <div className="logi-row logi-row--head">
          <div>Mode</div><div>Capacity</div><div>Lead time</div><div>Minimum</div><div>When to use</div>
        </div>
        {LOGISTICS.map((l, i) => (
          <div key={i} className="logi-row">
            <div className="logi-mode"><span className="logi-num">{String(i + 1).padStart(2, "0")}</span>{l.mode}</div>
            <div className="logi-cap">{l.capacity}</div><div>{l.lead}</div><div>{l.min}</div>
            <div className="logi-note">{l.note}</div>
          </div>
        ))}
      </section>
      <section className="route-map">
        <SectionHead num="02" kicker="Route network" title={<>Eight outbound hubs,<br />sixty-two destinations.</>} />
        <div className="route-grid">
          <PhotoPlaceholder label="World shipping route map — origin ports, transit lanes, key destination ports" ratio="16/9" />
          <div className="route-stats">
            <div className="route-stat"><div className="route-stat-v">8</div><div className="route-stat-l">Outbound hubs</div></div>
            <div className="route-stat"><div className="route-stat-v">62</div><div className="route-stat-l">Destination countries</div></div>
            <div className="route-stat"><div className="route-stat-v">3</div><div className="route-stat-l">Forwarders on retainer</div></div>
            <div className="route-stat"><div className="route-stat-v">99.2%</div><div className="route-stat-l">On-time arrival, 2025</div></div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="cta-grid">
          <h2 className="cta-title">Pricing your next shipment?</h2>
          <p className="cta-desc">Tell us the destination port, volume, and packaging — we will return CIF and DDP indications, plus current vessel slots.</p>
          <div className="cta-actions">
            <Link href="/quote" className="btn btn-primary btn-on-dark">Request a quote</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
