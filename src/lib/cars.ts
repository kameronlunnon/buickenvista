import raw from "../data/cars.json";
import type { Car, ColorFamily, CostSettings, PriceSource } from "../types";

export const CARS = raw as Car[];

export const DEFAULT_COSTS: CostSettings = { taxPct: 6.25, feesPct: 2 };

export const estOtd = (price: number, costs: CostSettings = DEFAULT_COSTS) =>
  Math.round((price * (100 + costs.taxPct + costs.feesPct)) / 100);

export const money = (n: number) => "$" + n.toLocaleString("en-US");

export const carName = (c: Car) => `${c.year} ${c.model} ${c.trim}`;

export const isInTransit = (c: Car) => /^in transit/i.test(c.note ?? "");

export const savingsOffMsrp = (c: Car) => c.msrp - c.price;

export const trueCarUrl = (c: Car) =>
  `https://www.truecar.com/used-cars-for-sale/listing/${c.vin}/${c.year}-${
    c.model === "Envista" ? "buick-envista" : "kia-seltos"
  }/`;

export const thirdPartyName = (url: string) =>
  url.includes("autostoday") ? "AutosToday" : url.includes("jdpower") ? "JD Power" : "Listing site";

const WHEEL_LABELS: Record<string, string> = {
  '18"B': '18" black wheels',
  '19"B': '19" black wheels',
  '18"M': '18" machined (silver-toned) wheels',
  '19"N': '19" pearl nickel wheels',
};
export const wheelLabel = (c: Car) => WHEEL_LABELS[c.wheels] ?? c.wheels;
export const hasBlackWheels = (c: Car) => c.wheels.endsWith("B");

export const colorFamily = (color: string): ColorFamily => {
  const s = color.toLowerCase();
  if (s.includes("tan")) return "Tan";
  if (s.includes("green")) return "Green";
  if (s.includes("black") || s.includes("ebony")) return "Black";
  if (s.includes("white")) return "White";
  return "Gray";
};

export const COLOR_FAMILIES: ColorFamily[] = ["White", "Black", "Gray", "Green", "Tan"];

const SWATCHES: Record<string, string> = {
  "Summit White": "#f6f5f1",
  "White Frost": "#f1eee6",
  "Snow White Pearl": "#f5f5f2",
  "Ebony Twilight (black)": "#1d1e22",
  "Aurora Black Pearl (black)": "#17181a",
  "Moonstone Gray (gray)": "#9a9fa5",
  "Interstellar Gray (gray)": "#6a6e75",
  "Pale Gray (gray)": "#b8bbbf",
  "Ivory Silver (gray)": "#cbcac4",
  "Iceberg Green (green)": "#8aa496",
  "Ceramic (tan)": "#d3b995",
};
export const swatch = (color: string) => SWATCHES[color] ?? "#cccccc";

export const SOURCE_INFO: Record<
  PriceSource,
  { label: string; short: string; tip: string }
> = {
  dealer: {
    label: "Dealer Verified Price",
    short: "Dealer Verified",
    tip: "We read this price on the dealer's own website for this exact car.",
  },
  thirdparty: {
    label: "3rd-Party Listing",
    short: "3rd-Party Listing",
    tip: "The dealer's own page for this car wouldn't open, so the price comes from a listing site that gets its data from the dealer. Double-check with the dealer.",
  },
  truecar: {
    label: "TrueCar Estimate Only",
    short: "TrueCar Estimate",
    tip: "This price comes from TrueCar only and hasn't been confirmed with the dealer. Treat it as a good guess and confirm before you visit.",
  },
};

export interface TopPick {
  vin: string;
  why: string;
}

export const TOP_PICKS: TopPick[] = [
  {
    vin: "KL47LBEP0TB346138",
    why: "Cheapest car on the page with a moonroof and black wheels: Summit White Sport Touring, black 18-inch wheels, leatherette seats, heated seats. Price is the Final Price on Ewing's own page.",
  },
  {
    vin: "KL47LBEP5TB346300",
    why: "Black (Ebony Twilight) Sport Touring with the moonroof and black 18-inch wheels. Ewing has six of these at the same price; this one lands first. Price is Ewing's own Final Price.",
  },
  {
    vin: "KL47LBEP9TB357364",
    why: "The same car in Moonstone Gray, now that gray is fine. Moonroof, black 18-inch wheels, leatherette and heated seats; price is Ewing's own Final Price.",
  },
  {
    vin: "KL47LBEP6TB359282",
    why: "Summit White Sport Touring with the moonroof and black wheels at Tom Clark in Denton. Price is Tom Clark's own price with the $1,250 bonus cash applied.",
  },
  {
    vin: "KL47LBEP3TB337627",
    why: "White Sport Touring with the moonroof and black wheels at McKinney Buick, the closest Envista dealer (4 miles). Price is from an AutosToday listing fed by the dealer; McKinney's own page for this VIN would not open, so confirm it by phone.",
  },
];

export const carByVin = (vin: string) => CARS.find((c) => c.vin === vin);
