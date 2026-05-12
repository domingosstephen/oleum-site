import type { Metadata } from "next";
import { Instrument_Serif, Geist, JetBrains_Mono } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CartDrawer } from "@/components/cart-drawer";
import { Toast } from "@/components/toast";
import { OrganizationJsonLd } from "@/components/json-ld";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Oleum — Wholesale Culinary Oils",
    template: "%s | Oleum",
  },
  description:
    "Oleum supplies food manufacturers and distributors with consistent, traceable cooking oils — sunflower, canola, soybean, palm, rapeseed, corn, and ISCC-certified UCO recovery. MOQ from 5,000 L.",
  keywords: [
    "wholesale cooking oil", "bulk sunflower oil", "sunflower oil supplier",
    "palm oil wholesale", "canola oil bulk", "used cooking oil UCO",
    "RSPO palm oil", "ISCC EU certified", "food manufacturer oil supply",
    "rapeseed oil wholesale", "corn oil bulk", "soybean oil supplier",
  ],
  openGraph: {
    title: "Oleum — Wholesale Culinary Oils, Supplied at Scale",
    description:
      "Nine grades of cooking oil, specified for industrial scale. FOB, CIF, and DDP terms to 60+ countries. MOQ from 5,000 L.",
    type: "website",
    locale: "en_US",
    siteName: "Oleum",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oleum — Wholesale Culinary Oils",
    description: "Bulk oils, sourced, refined, and shipped on schedule. 62 countries served.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://oleum.co" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="theme-color" content="#2F5D50" />
      </head>
      <body>
        <OrganizationJsonLd />
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <CartDrawer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
