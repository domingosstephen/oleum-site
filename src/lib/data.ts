export interface Product {
  id: string;
  name: string;
  family: string;
  grade: string;
  origin: string;
  acidity: string;
  smokePoint: string;
  pricePerL: number;
  moq: number;
  packaging: string[];
  color: string;
  swatch: string;
  tag?: string;
  blurb: string;
  specs: Record<string, string>;
  image: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "crude-sunflower", name: "Crude Sunflower Oil", family: "Sunflower",
    grade: "Crude · Degummed", origin: "Black Sea region", acidity: "≤ 3.0%",
    smokePoint: "107°C / 225°F", pricePerL: 1.15, moq: 25000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#E2B339", swatch: "linear-gradient(135deg,#F1CB55 0%,#8C6A14 100%)", tag: "Crude",
    blurb: "Crude degummed sunflower oil for refineries and food manufacturers. Sourced from Black Sea region crushers with full traceability and origin documentation.",
    specs: { "Free fatty acids": "≤ 3.0%", "Moisture": "≤ 0.2%", "Iodine value": "118-141", "Shelf life": "6 months sealed" },
    image: "/images/products/crude-sunflower-oil.jpg"
  },
  {
    id: "refined-sunflower", name: "Refined Sunflower Oil", family: "Sunflower",
    grade: "RBD · Standard", origin: "Ukraine / Argentina", acidity: "≤ 0.1%",
    smokePoint: "232°C / 450°F", pricePerL: 1.42, moq: 25000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#F0C75A", swatch: "linear-gradient(135deg,#F8D87C 0%,#A98225 100%)", tag: "High-volume",
    blurb: "Refined, bleached, deodorised sunflower oil for retail bottling, food manufacturing, and food service. Winterised on request.",
    specs: { "Iodine value": "118-141", "Saponification value": "188-194", "Moisture": "≤ 0.1%", "Shelf life": "12 months sealed" },
    image: "/images/products/refined-sunflower-oil.webp"
  },
  {
    id: "canola", name: "Canola Oil", family: "Canola",
    grade: "RBD · Non-GMO available", origin: "Canada / EU", acidity: "≤ 0.05%",
    smokePoint: "204°C / 400°F", pricePerL: 1.38, moq: 22000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#D9B940", swatch: "linear-gradient(135deg,#ECD071 0%,#8E7421 100%)",
    blurb: "Light flavour, balanced fatty acid profile, low saturated fat. Non-GMO and IP-segregated lots available on contract.",
    specs: { "Erucic acid": "< 2%", "Saturated fat": "≤ 7%", "Cold test": "≥ 8h at 0°C", "Shelf life": "12 months sealed" },
    image: "/images/products/canola-oil.jpg"
  },
  {
    id: "refined-soybean", name: "Refined Soybean Oil", family: "Soybean",
    grade: "RBD · Degummed", origin: "Brazil / USA", acidity: "≤ 0.05%",
    smokePoint: "232°C / 450°F", pricePerL: 1.18, moq: 25000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#C8B14B", swatch: "linear-gradient(135deg,#E0CC74 0%,#7E6A1F 100%)",
    blurb: "Refined, bleached, deodorised soybean oil. Workhorse feedstock for margarines, mayonnaise, and industrial frying.",
    specs: { "Phosphorus": "≤ 5 ppm", "Iodine value": "120-143", "Moisture": "≤ 0.1%", "Shelf life": "12 months sealed" },
    image: "/images/products/refined-soybean-oil.png"
  },
  {
    id: "crude-palm", name: "Crude Palm Oil", family: "Palm",
    grade: "CPO · RSPO available", origin: "Malaysia / Indonesia", acidity: "≤ 5.0%",
    smokePoint: "235°C / 455°F", pricePerL: 0.95, moq: 25000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#C45A1C", swatch: "linear-gradient(135deg,#D87A3A 0%,#7A3210 100%)", tag: "Crude",
    blurb: "Crude palm oil from RSPO-certified plantations. Deep red colour, high carotenoid content. Supplied for refining and fractionation.",
    specs: { "Free fatty acids": "≤ 5.0%", "Moisture": "≤ 0.2%", "Carotene": "500-700 ppm", "Shelf life": "6 months sealed" },
    image: "/images/products/crude-palm-oil.jpeg"
  },
  {
    id: "refined-palm", name: "Refined Palm Oil", family: "Palm",
    grade: "RBD · RSPO segregated", origin: "Malaysia / Indonesia", acidity: "≤ 0.1%",
    smokePoint: "232°C / 450°F", pricePerL: 1.05, moq: 25000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#E68A3A", swatch: "linear-gradient(135deg,#F0A862 0%,#9E541A 100%)", tag: "RSPO",
    blurb: "Refined, bleached, deodorised palm olein. RSPO segregated and mass-balance certified lots available. CP6, CP8, CP10 fractions.",
    specs: { "Iodine value": "≥ 56", "Cloud point": "≤ 10°C", "Free fatty acids": "≤ 0.1%", "Shelf life": "12 months sealed" },
    image: "/images/products/refined-palm-oil.jpg"
  },
  {
    id: "refined-rapeseed", name: "Refined Rapeseed Oil", family: "Rapeseed",
    grade: "RBD · Non-GMO", origin: "EU / Canada", acidity: "≤ 0.1%",
    smokePoint: "230°C / 446°F", pricePerL: 1.35, moq: 22000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#A8B830", swatch: "linear-gradient(135deg,#C8D850 0%,#6A7A18 100%)",
    blurb: "Neutral-flavour refined rapeseed oil with excellent frying stability. Widely used in food manufacturing, food service, and retail bottling across Europe.",
    specs: { "Erucic acid": "< 2%", "Linolenic acid": "5-13%", "Trans fats": "< 0.1%", "Shelf life": "12 months sealed" },
    image: "/images/products/refined-rapeseed-oil.webp"
  },
  {
    id: "refined-corn", name: "Refined Corn Oil", family: "Corn",
    grade: "RBD · Winterised", origin: "USA / Brazil", acidity: "≤ 0.05%",
    smokePoint: "232°C / 450°F", pricePerL: 1.28, moq: 22000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#D4A830", swatch: "linear-gradient(135deg,#E8C448 0%,#8A6A10 100%)",
    blurb: "Refined, bleached, deodorised and winterised corn oil. Light colour, mild flavour. Ideal for frying, salad dressings, and food manufacturing.",
    specs: { "Iodine value": "103-130", "Linoleic acid": "34-62%", "Moisture": "≤ 0.1%", "Shelf life": "12 months sealed" },
    image: "/images/products/refined-corn-oil.webp"
  },
  {
    id: "uco", name: "Used Cooking Oil (UCO)", family: "Recovery",
    grade: "Feedstock · ISCC EU", origin: "EU collection network", acidity: "≤ 15%",
    smokePoint: "—", pricePerL: 0.92, moq: 22000,
    packaging: ["1000L IBC", "Flexitank", "ISO tank", "Bulk tanker"],
    color: "#5E4A2E", swatch: "linear-gradient(135deg,#8B6F45 0%,#3A2D1A 100%)", tag: "ISCC EU",
    blurb: "Filtered, dewatered, and ISCC-certified used cooking oil for biodiesel and HVO production. Full chain-of-custody documentation.",
    specs: { "FFA": "≤ 15%", "Water & sediment": "≤ 2%", "MIU": "≤ 2%", "Certification": "ISCC EU, RED II" },
    image: "/images/products/uco.jpg"
  }
];

export const CAPABILITIES = [
  { k: "01", t: "Sourcing", d: "Long-term forward contracts with mills and crushers across nine origin countries. Quarterly origin audits." },
  { k: "02", t: "Quality", d: "ISO 17025-accredited lab partners on every shipment. CoA, MSDS, and allergen statements delivered before vessel sailing." },
  { k: "03", t: "Logistics", d: "Flexitank, ISO tank, and bulk vessel logistics. Door-to-port and DDP terms for 60+ countries." },
  { k: "04", t: "Recovery", d: "UCO collection across 4,200+ kitchens. ISCC-certified chain of custody for biofuel feedstock buyers." }
];

export const STATS = [
  { v: "180k", l: "Metric tons shipped, 2025" },
  { v: "62", l: "Countries served" },
  { v: "9", l: "Origin partnerships" },
  { v: "4.2k", l: "UCO collection points" }
];

export const LOGISTICS = [
  { mode: "Flexitank", capacity: "22,000 L", lead: "10–14 days", min: "1 FCL", note: "Single-use polymer bladder in 20ft container. Ideal for liquid oils to landlocked destinations." },
  { mode: "ISO Tank", capacity: "24,000 L", lead: "14–21 days", min: "1 tank", note: "Reusable, IMO-rated stainless tank. Heated transit available for palm and high-stearin oils." },
  { mode: "IBC Pallets", capacity: "1,000 L × 20", lead: "7–10 days", min: "20 IBCs", note: "Standard for mid-volume manufacturers. UN-approved, food-grade HDPE." },
  { mode: "Bulk Vessel", capacity: "1,000–5,000 MT", lead: "21–35 days", min: "1,000 MT", note: "Parcel tanker share or dedicated charter. CIF, FOB, and DDP terms." },
  { mode: "Drums", capacity: "200 L × 80", lead: "7–10 days", min: "80 drums", note: "Steel or HDPE, food-grade. Best for premium oils and short shelf-life specialties." }
];

export const TIERS = [
  { name: "Tier I — Trial", vol: "5,000 – 20,000 L", terms: "Pro forma, advance payment", lead: "10–14 days", margin: "List", best: "First order, qualification" },
  { name: "Tier II — Standing", vol: "20,000 – 200,000 L", terms: "Net 30, LC at sight", lead: "14–21 days", margin: "−6%", best: "Quarterly contracts" },
  { name: "Tier III — Programme", vol: "200,000 L+ / year", terms: "Net 45, revolving LC", lead: "Scheduled", margin: "−11%", best: "Annual offtake" },
  { name: "Tier IV — Bespoke", vol: "Vessel parcels", terms: "FOB / CIF / DDP", lead: "By contract", margin: "Index-linked", best: "Reformulators, refiners" }
];

export const FAQ = [
  { q: "What is the smallest order you accept?", a: "5,000 litres for trial orders. Mixed-product containers are supported for first-time buyers — combine up to four SKUs in a single 20ft container." },
  { q: "Do you ship DDP?", a: "Yes — DDP terms are offered for 60+ destination countries. Documentation, customs, and last-mile are handled by our forwarder network." },
  { q: "Can you provide non-GMO or RSPO segregated lots?", a: "Non-GMO IP-segregated canola and rapeseed, and RSPO segregated palm, are available on contract. Certificates accompany every shipment." },
  { q: "How is UCO priced?", a: "Indexed against the ARA UCO benchmark with a fixed collection premium. Long-term offtake contracts available for biofuel and HVO producers." },
  { q: "What is your typical lead time?", a: "Containerised oils ship in 7–21 days from order confirmation. Vessel parcels follow a quarterly nomination calendar." }
];
