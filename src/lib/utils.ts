export const CURRENCIES: Record<string, { sym: string; rate: number }> = {
  USD: { sym: "$", rate: 1 },
  EUR: { sym: "€", rate: 0.92 },
  GBP: { sym: "£", rate: 0.79 },
  AED: { sym: "د.إ", rate: 3.67 },
};

export const UNITS: Record<string, { label: string; factor: number }> = {
  L: { label: "L", factor: 1 },
  gal: { label: "gal", factor: 3.785 },
  kg: { label: "kg", factor: 1.09 },
};

export function formatPrice(usdPerL: number, currency: string, unit: string) {
  const c = CURRENCIES[currency];
  const u = UNITS[unit];
  const v = usdPerL * c.rate * u.factor;
  return `${c.sym}${v.toFixed(2)}`;
}

export function formatVolume(litres: number, unit: string) {
  const u = UNITS[unit];
  const v = litres / u.factor;
  return `${Math.round(v).toLocaleString("en-US")} ${u.label}`;
}
