// One-off: converts the CARS tuple array from the original canvas source into src/data/cars.json.
// Usage: node scripts/extract-cars.mjs path/to/canvas_src_v2.tsx
import fs from "node:fs";

const file = process.argv[2];
const lines = fs.readFileSync(file, "utf8").split("\n");
const start = lines.findIndex((l) => l.startsWith("const CARS"));
const end = lines.findIndex((l, i) => i > start && l.startsWith("];"));
const literal = lines.slice(start, end + 1).join("\n").replace(/^const CARS: Car\[\] = /, "").replace(/;\s*$/, "");
const tuples = (0, eval)(literal);

const SOURCE = ["dealer", "thirdparty", "truecar"];
const cars = tuples.map((c) => ({
  model: c[0] === "E" ? "Envista" : "Seltos",
  year: Number(c[1]),
  trim: c[2],
  color: c[3],
  wheels: c[4],
  sunroof: c[5] === 1,
  msrp: c[6],
  price: c[7],
  dealer: c[8],
  city: c[9],
  miles: c[10],
  dealerUrl: c[11],
  dealerCarPage: c[12] === 1,
  vin: c[13],
  stock: c[14],
  priceSource: SOURCE[c[15]],
  thirdPartyUrl: c[16] || null,
  note: c[17] || null,
}));

fs.writeFileSync(new URL("../src/data/cars.json", import.meta.url), JSON.stringify(cars, null, 1) + "\n");
console.log("wrote", cars.length, "cars");
