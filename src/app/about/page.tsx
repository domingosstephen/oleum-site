import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About Oleum — A Trading House, Not a Marketplace",
  description:
    "Founded in 1998 in Córdoba, Spain. Forward contracts in nine origin countries, BRCGS and ISCC EU certified. UCO collection across 4,200+ kitchens for biofuel feedstock.",
  openGraph: {
    title: "About Oleum — 28 Years of Forward Contracts",
    description: "One shipping desk, one QA team, and forward contracts in nine origin countries since 1998.",
  },
  alternates: { canonical: "https://oleum.co/about" },
};

export default function Page() {
  return <AboutPage />;
}
