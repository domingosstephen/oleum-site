import Link from "next/link";
import { OleumMark } from "./oleum-mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <OleumMark size={20} />
          <p className="footer-tagline">Wholesale culinary oils,<br />supplied at scale.</p>
        </div>
        <div>
          <div className="footer-label">Products</div>
          <Link href="/catalog">Sunflower oils</Link>
          <Link href="/catalog">Seed oils</Link>
          <Link href="/catalog">Palm oils</Link>
          <Link href="/catalog">UCO recovery</Link>
        </div>
        <div>
          <div className="footer-label">Trade</div>
          <Link href="/wholesale">Wholesale tiers</Link>
          <Link href="/logistics">Logistics</Link>
          <Link href="/quote">Request a quote</Link>
          <Link href="/about">Certifications</Link>
        </div>
        <div>
          <div className="footer-label">Company</div>
          <Link href="/about">About</Link>
          <Link href="/about">Sustainability</Link>
          <Link href="/about">Press</Link>
          <Link href="/about">Careers</Link>
        </div>
        <div>
          <div className="footer-label">Contact</div>
          <a href="mailto:trade@oleum.co">trade@oleum.co</a>
          <a href="tel:+34952008110">+34 952 008 110</a>
          <span className="footer-addr">Plaza del Aceite 4<br />Málaga, Spain</span>
        </div>
      </div>
      <div className="footer-rule" />
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Oleum Trading S.L. · VAT ESB12345678</span>
        <span className="footer-meta">
          <Link href="#">Privacy</Link><span>·</span>
          <Link href="#">Terms</Link><span>·</span>
          <Link href="#">Modern slavery statement</Link>
        </span>
      </div>
    </footer>
  );
}
