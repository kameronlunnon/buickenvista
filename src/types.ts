export type PriceSource = "dealer" | "thirdparty" | "truecar";

export interface Car {
  model: "Envista" | "Seltos";
  year: number;
  trim: string;
  color: string;
  wheels: string;
  sunroof: boolean;
  msrp: number;
  price: number;
  dealer: string;
  city: string;
  miles: number;
  dealerUrl: string;
  dealerCarPage: boolean;
  vin: string;
  stock: string;
  priceSource: PriceSource;
  thirdPartyUrl: string | null;
  note: string | null;
}

export type SortKey = "otd" | "savings" | "distance";
export type ModelTab = "all" | "Envista" | "Seltos";
export type ViewMode = "cards" | "table";
export type ColorFamily = "White" | "Black" | "Gray" | "Green" | "Tan";

export interface CostSettings {
  taxPct: number;
  feesPct: number;
}
