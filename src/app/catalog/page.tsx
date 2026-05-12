import type { Metadata } from "next";
import { CatalogPage } from "@/components/pages/catalog-page";

export const metadata: Metadata = {
  title: "Product Catalog — Nine Wholesale Cooking Oils",
  description:
    "Browse our full catalog of wholesale cooking oils: Sunflower (crude & refined), Canola, Soybean, Palm (crude & refined), Rapeseed, Corn, and ISCC-certified Used Cooking Oil. Live pricing, full specifications, and MOQ from 5,000 L.",
  openGraph: {
    title: "Oleum Product Catalog — Wholesale Cooking Oils",
    description: "Nine grades of oil, specified for industrial scale. Click any product for full specification, packaging options, and indicative pricing.",
  },
  alternates: { canonical: "https://oleum.co/catalog" },
};

export default function Page() {
  return <CatalogPage />;
}
