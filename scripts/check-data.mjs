import fs from "node:fs";
const cars = JSON.parse(fs.readFileSync(new URL("../src/data/cars.json", import.meta.url), "utf8"));
const count = (f) => cars.reduce((m, c) => ((m[f(c)] = (m[f(c)] || 0) + 1), m), {});
const fail = (msg) => { console.error("FAIL:", msg); process.exit(1); };
if (cars.length !== 201) fail("expected 201 cars, got " + cars.length);
const models = count((c) => c.model);
if (models.Envista !== 84 || models.Seltos !== 117) fail("model split " + JSON.stringify(models));
if (new Set(cars.map((c) => c.vin)).size !== 201) fail("VINs not unique");
const src = count((c) => c.priceSource);
if (src.dealer !== 74 || src.thirdparty !== 44 || src.truecar !== 83) fail("price sources " + JSON.stringify(src));
const transit = cars.filter((c) => /^in transit/i.test(c.note || "")).length;
if (transit !== 39) fail("in transit " + transit);
for (const c of cars) {
  const legacy = Math.round(c.price * 1.0825);
  const mine = Math.round((c.price * (100 + 6.25 + 2)) / 100);
  if (legacy !== mine) fail("OTD mismatch for " + c.vin);
}
console.log("OK: 201 cars", models, src, "in transit:", transit);
