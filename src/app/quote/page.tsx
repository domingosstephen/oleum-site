import type { Metadata } from "next";
import { QuotePage } from "@/components/pages/quote-page";

export const metadata: Metadata = {
  title: "Request a Quote — Get Pricing Within 1 Business Day",
  description:
    "Submit your specification, target landed-cost, and destination port. We reply with offer sheets and current vessel availability within one business day.",
  openGraph: {
    title: "Request a Quote — Oleum Wholesale Oils",
    description: "Tell us what you need. We respond with offer sheets and vessel availability within 1 business day.",
  },
  alternates: { canonical: "https://oleum.co/quote" },
};

export default function Page() {
  return <QuotePage />;
}
