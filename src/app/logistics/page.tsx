import type { Metadata } from "next";
import { LogisticsPage } from "@/components/pages/logistics-page";

export const metadata: Metadata = {
  title: "Logistics & Shipping — Flexitank, ISO Tank, Bulk Vessel",
  description:
    "Five shipping modes from drums to 5,000 MT vessel parcels. Door-to-port and DDP terms for 60+ countries. 8 outbound hubs, 99.2% on-time arrival rate.",
  openGraph: {
    title: "Oleum Logistics — Five Ways Out, One Shipping Desk",
    description: "Flexitank, ISO tank, IBC, drum, and bulk vessel logistics with DDP terms to 60+ countries.",
  },
  alternates: { canonical: "https://oleum.co/logistics" },
};

export default function Page() {
  return <LogisticsPage />;
}
