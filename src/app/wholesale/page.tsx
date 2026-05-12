import type { Metadata } from "next";
import { WholesalePage } from "@/components/pages/wholesale-page";

export const metadata: Metadata = {
  title: "Wholesale Pricing & MOQ Tiers",
  description:
    "Four wholesale pricing tiers indexed against origin benchmarks. Volume discounts from 5,000 L trial orders to vessel-scale programmes. Transparent benchmark + premium pricing with hedging available.",
  openGraph: {
    title: "Oleum Wholesale Tiers — Index-Linked Pricing",
    description: "Transparent benchmark pricing, volume discounts at 20K L / 200K L / vessel scale, and hedging for programme buyers.",
  },
  alternates: { canonical: "https://oleum.co/wholesale" },
};

export default function Page() {
  return <WholesalePage />;
}
