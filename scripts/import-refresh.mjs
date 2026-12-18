// Converts a daily refresh JSON (cars[] with the final.json field names) into src/data/cars.json.
// Usage: node scripts/import-refresh.mjs path/to/refresh_YYYY-MM-DD.json
import fs from "node:fs";

const refresh = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const SOURCE = ["dealer", "thirdparty", "truecar"];

const cars = refresh.cars.map((c) => ({
  model: c.m === "E" ? "Envista" : "Seltos",
  year: Number(c.yr),
  trim: c.trim,
  color: c.color,
  wheels: c.wheels,
  sunroof: c.roof === 1,
  msrp: c.msrp,
  price: c.price,
  dealer: c.dealer,
  city: c.city,
  miles: c.mi,
  dealerUrl: c.link,
  dealerCarPage: c.kind === 1,
  vin: c.vin,
  stock: c.stock,
  priceSource: SOURCE[c.src],
  thirdPartyUrl: c.aggUrl || null,
  note: c.note || null,
}));

fs.writeFileSync(new URL("../src/data/cars.json", import.meta.url), JSON.stringify(cars, null, 1) + "\n");
console.log("wrote", cars.length, "cars");
