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
  if (s.includes("tan") || s.includes("ceramic")) return "Tan";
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
  "Ebony Twilight Metallic": "#1d1e22",
  "Aurora Black Pearl": "#17181a",
  "Moonstone Gray Metallic": "#9a9fa5",
  "Interstellar Gray": "#6a6e75",
  "Pale Gray": "#b8bbbf",
  "Ivory Silver": "#cbcac4",
  "Iceberg Green": "#8aa496",
  "Ceramic": "#d3b995",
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
    vin: "KL47LBEP2TB360218",
    why: "Cheapest car on the list with a moonroof and black wheels, tied with #4 and KL47LBEP0TB338122 (which just dropped $1,000 to $25,650): Summit White Sport Touring, black 18-inch wheels, leatherette and heated seats at $25,650 (Final Price on Ewing's own page). Estimated arrival is about 12/23, the earliest among the $25,650 Ewing cars.",
  },
  {
    vin: "KL47LBEP0TB346348",
    why: "Black (Ebony Twilight) Sport Touring with the moonroof and black 18-inch wheels at $26,145 (Final Price on Ewing's own page). Moves into #2 with an estimated arrival of 12/24 after KL47LBEP1TB346410's ETA slipped to 1/21.",
  },
  {
    vin: "KL47LBEP2TB343208",
    why: "The same car in Moonstone Gray: moonroof, black 18-inch wheels, leatherette and heated seats, $26,145 (Ewing's own Final Price). Moves into #3 with an estimated arrival of 12/31 after KL47LBEP9TB357364's ETA slipped to 1/21.",
  },
  {
    vin: "KL47LBEP0TB346138",
    why: "Tied with #1 at $25,650 for a Summit White moonroof Sport Touring with black 18-inch wheels (Ewing's own Final Price). Estimated arrival remains about 12/30.",
  },
  {
    vin: "KL47LBEP3TB337627",
    why: "White Sport Touring with the moonroof and black wheels at McKinney Buick, the closest Envista dealer (4 miles) and the cheapest on-lot Envista with a moonroof and black wheels. Price ($26,600) is from an AutosToday listing fed by the dealer; McKinney's own page for this VIN would not open, so confirm it by phone. (Ewing's Summit White moonroof ST KL47LBEP0TB337648 is also on lot at $26,650 dealer-confirmed Final Price — only $50 more.)",
  },
];

export const carByVin = (vin: string) => CARS.find((c) => c.vin === vin);
