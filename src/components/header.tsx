"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { OleumMark } from "./oleum-mark";
import { useStore } from "@/lib/store";
import { CURRENCIES, UNITS } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/logistics", label: "Logistics" },
  { href: "/about", label: "About" },
  { href: "/quote", label: "Request quote" },
];

export function Header() {
  const pathname = usePathname();
  const { currency, setCurrency, unit, setUnit, cart, setCartOpen } = useStore();

  return (
    <header className="site-header">
      <Link href="/" className="brand-btn" aria-label="Oleum home">
        <OleumMark />
      </Link>
      <nav className="primary-nav" aria-label="Main navigation">
        {NAV_ITEMS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`nav-item${pathname === href ? " is-active" : ""}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-end">
        <div className="switcher">
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} aria-label="Currency">
            {Object.keys(CURRENCIES).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <span className="switcher-sep" />
          <select value={unit} onChange={(e) => setUnit(e.target.value)} aria-label="Unit">
            {Object.keys(UNITS).map((u) => <option key={u} value={u}>{UNITS[u].label}</option>)}
          </select>
        </div>
        <button className="cart-btn" onClick={() => setCartOpen(true)} aria-label="Open quote cart">
          <span>Quote</span>
          <span className="cart-count">{cart.length}</span>
        </button>
      </div>
    </header>
  );
}
