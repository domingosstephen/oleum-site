import Link from "next/link";
import Image from "next/image";
import { SectionHead } from "@/components/section-head";

const CERTS = [
  "BRCGS Agents & Brokers", "ISCC EU", "RSPO Segregated",
  "Non-GMO Project verified", "Kosher (OU)", "Halal (JAKIM)",
  "FSSC 22000 (refineries)", "Organic (EU 2018/848)",
];

export function AboutPage() {
  return (
    <main className="page page-about">
      <section className="cat-hero">
        <div className="eyebrow"><span className="eyebrow-dot" /><span>About Oleum</span></div>
        <h1 className="page-title">A trading house,<br />not a marketplace.</h1>
        <p className="page-lede">Oleum was founded in 1998 by two brothers from Córdoba who could not get a straight answer from their olive mill. Twenty-eight years later, we are one shipping desk, one QA team, and forward contracts in nine origin countries.</p>
      </section>
      <section className="about-split">
        <div style={{ position: "relative", aspectRatio: "4/5", borderRadius: 4, overflow: "hidden" }}>
          <Image src="/images/site/about.jpg" alt="Industrial oil bottling line" fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 100vw, 40vw" />
        </div>
        <div className="about-copy">
          <SectionHead num="01" kicker="Principle" title="Continuity over assortment." />
          <p>We do not list every oil on the market. We list the ones we can supply consistently, in container or vessel volumes, with documentation good enough for the strictest food safety audits. That is a smaller catalog, on purpose.</p>
          <p>Every product on this site has at least three years of historical CoA data behind it. Customers can ask for it.</p>
        </div>
      </section>
      <section className="certs">
        <SectionHead num="02" kicker="Certifications" title="What the documents say." />
        <div className="certs-grid">
          {CERTS.map((c) => (
            <div key={c} className="cert">{c}</div>
          ))}
        </div>
      </section>
      <section className="sustain">
        <SectionHead num="03" kicker="Sustainability" title={<>The UCO loop.</>} />
        <div className="sustain-grid">
          <div>
            <p>Roughly 14% of the volume we ship is used cooking oil collected from our own customers&apos; kitchens, refined and sold on to biofuel producers as ISCC EU feedstock.</p>
            <p>It is not a marketing programme — it is a second revenue line that pays for the trucks and keeps oil out of municipal drains.</p>
            <Link href="/catalog" className="btn btn-link">See UCO product →</Link>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/3", borderRadius: 4, overflow: "hidden" }}>
            <Image src="/images/products/uco.jpg" alt="Used cooking oil sample in collection container" fill style={{ objectFit: "cover" }} sizes="(max-width: 880px) 100vw, 50vw" />
          </div>
        </div>
      </section>
    </main>
  );
}
