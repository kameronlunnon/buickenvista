import { useCallback, useMemo, useState } from "react";
import type { ColorFamily, CostSettings, ModelTab, PriceSource, SortKey, ViewMode } from "./types";
import {
  CARS,
  COLOR_FAMILIES,
  DEFAULT_COSTS,
  colorFamily,
  estOtd,
  hasBlackWheels,
  isInTransit,
  money,
  savingsOffMsrp,
  swatch,
} from "./lib/cars";
import { useLocalStorage } from "./lib/useLocalStorage";
import CarCard from "./components/CarCard";
import CarTable from "./components/CarTable";
import TopPicks from "./components/TopPicks";
import Compare from "./components/Compare";
import { BeforeYouVisit, CostExplainer, PriceKey } from "./components/InfoPanel";

const BUDGETS = [28000, 30000, 32000, 34000, 36000, 38000, 40000];
const COLOR_REPRESENTATIVE: Record<ColorFamily, string> = {
  White: "Summit White",
  Black: "Ebony Twilight (black)",
  Gray: "Moonstone Gray (gray)",
  Green: "Iceberg Green (green)",
  Tan: "Ceramic (tan)",
};

export default function App() {
  const [tab, setTab] = useState<ModelTab>("all");
  const [sunroof, setSunroof] = useState(false);
  const [blackWheels, setBlackWheels] = useState(false);
  const [onLot, setOnLot] = useState(false);
  const [dealerOnly, setDealerOnly] = useState(false);
  const [color, setColor] = useState<ColorFamily | "">("");
  const [maxOtd, setMaxOtd] = useState(0);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("otd");
  const [view, setView] = useState<ViewMode>("cards");
  const [savedOnly, setSavedOnly] = useState(false);
  const [comparing, setComparing] = useState(false);

  const [saved, setSaved] = useLocalStorage<string[]>("seltos-envista:saved", []);
  const [compareIds, setCompareIds] = useLocalStorage<string[]>("seltos-envista:compare", []);
  const [costs, setCosts] = useLocalStorage<CostSettings>("seltos-envista:costs", DEFAULT_COSTS);

  const savedSet = useMemo(() => new Set(saved), [saved]);
  const compareSet = useMemo(() => new Set(compareIds.filter((v) => savedSet.has(v))), [compareIds, savedSet]);

  const toggleSaved = useCallback(
    (vin: string) => {
      if (savedSet.has(vin)) {
        setSaved((s) => s.filter((v) => v !== vin));
        setCompareIds((c) => c.filter((v) => v !== vin));
      } else {
        setSaved((s) => [...s, vin]);
        setCompareIds((c) => (c.length < 3 ? [...c, vin] : c));
      }
    },
    [savedSet, setSaved, setCompareIds],
  );

  const toggleCompare = useCallback(
    (vin: string) =>
      setCompareIds((c) => {
        const live = c.filter((v) => savedSet.has(v));
        if (live.includes(vin)) return live.filter((v) => v !== vin);
        return live.length < 3 ? [...live, vin] : live;
      }),
    [savedSet, setCompareIds],
  );

  const q = query.trim().toLowerCase();
  const filtersActive =
    tab !== "all" || sunroof || blackWheels || onLot || dealerOnly || color !== "" || maxOtd > 0 || q !== "" || savedOnly;

  const shown = useMemo(() => {
    const list = CARS.filter((c) => {
      if (tab !== "all" && c.model !== tab) return false;
      if (sunroof && !c.sunroof) return false;
      if (blackWheels && !hasBlackWheels(c)) return false;
      if (onLot && isInTransit(c)) return false;
      if (dealerOnly && c.priceSource !== "dealer") return false;
      if (color && colorFamily(c.color) !== color) return false;
      if (maxOtd > 0 && estOtd(c.price, costs) > maxOtd) return false;
      if (savedOnly && !savedSet.has(c.vin)) return false;
      if (q) {
        const hay = `${c.dealer} ${c.city} ${c.trim} ${c.color} ${c.model} ${c.year} ${c.vin} ${c.stock}`.toLowerCase();
        if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
      }
      return true;
    });
    return list.sort((a, b) => {
      if (sort === "savings") return savingsOffMsrp(b) - savingsOffMsrp(a) || a.price - b.price;
      if (sort === "distance") return a.miles - b.miles || a.price - b.price;
      return a.price - b.price || a.miles - b.miles;
    });
  }, [tab, sunroof, blackWheels, onLot, dealerOnly, color, maxOtd, q, sort, savedOnly, savedSet, costs]);

  const counts = useMemo(() => {
    const c: Record<PriceSource, number> = { dealer: 0, thirdparty: 0, truecar: 0 };
    CARS.forEach((car) => (c[car.priceSource] += 1));
    return c;
  }, []);
  const total = CARS.length;
  const envista = CARS.filter((c) => c.model === "Envista").length;
  const seltos = total - envista;
  const inTransit = CARS.filter(isInTransit).length;
  const dealerCount = new Set(CARS.map((c) => c.dealer)).size;
  const maxMiles = Math.max(...CARS.map((c) => c.miles));
  const lowestOtd = Math.min(...CARS.map((c) => estOtd(c.price, costs)));

  const compareCars = CARS.filter((c) => compareSet.has(c.vin));

  const clearAll = () => {
    setTab("all");
    setSunroof(false);
    setBlackWheels(false);
    setOnLot(false);
    setDealerOnly(false);
    setColor("");
    setMaxOtd(0);
    setQuery("");
    setSavedOnly(false);
  };

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <p className="eyebrow">New car deals near Frisco, TX 75033</p>
          <h1>
            Kia Seltos &amp; Buick Envista
            <span> deals, all in one place.</span>
          </h1>
          <p className="lede">
            {total} brand-new SUVs at {dealerCount} North Texas dealers, all within {maxMiles} miles of Frisco. Browse, save
            your favorites, and compare them side by side. Prices checked December 16, 2026.
          </p>
          <ul className="stats">
            <li>
              <strong>{total}</strong>
              <span>cars to browse</span>
            </li>
            <li>
              <strong>{money(lowestOtd)}</strong>
              <span>lowest est. out-the-door</span>
            </li>
            <li>
              <strong>{inTransit}</strong>
              <span>still in transit</span>
            </li>
          </ul>
        </div>
      </header>

      <main className="wrap">
        <BeforeYouVisit inTransit={inTransit} />
        <TopPicks costs={costs} saved={saved} onToggleSaved={toggleSaved} />

        <section className="section" id="browse" aria-labelledby="browse-title">
          <div className="section-head">
            <p className="eyebrow">Browse every car</p>
            <h2 id="browse-title">All {total} cars</h2>
          </div>

          <PriceKey counts={counts} />
          <CostExplainer costs={costs} onChange={setCosts} />

          <div className="tabs" role="tablist" aria-label="Choose a model">
            {(
              [
                ["all", "All", total],
                ["Envista", "Buick Envista", envista],
                ["Seltos", "Kia Seltos", seltos],
              ] as [ModelTab, string, number][]
            ).map(([key, label, n]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={`tab ${tab === key ? "tab-on" : ""}`}
                onClick={() => setTab(key)}
              >
                {label} <span className="tab-count">({n})</span>
              </button>
            ))}
          </div>

          <div className="filters">
            <div className="toggles" role="group" aria-label="Quick filters">
              <Toggle on={sunroof} onClick={() => setSunroof(!sunroof)}>
                Has Sunroof
              </Toggle>
              <Toggle on={blackWheels} onClick={() => setBlackWheels(!blackWheels)}>
                Black Wheels
              </Toggle>
              <Toggle on={onLot} onClick={() => setOnLot(!onLot)}>
                On the Lot (hide In Transit)
              </Toggle>
              <Toggle on={dealerOnly} onClick={() => setDealerOnly(!dealerOnly)}>
                Dealer-Verified Price Only
              </Toggle>
              <Toggle on={savedOnly} onClick={() => setSavedOnly(!savedOnly)} star>
                Saved ({saved.length})
              </Toggle>
            </div>

            <div className="controls">
              <label className="field field-search">
                <span>Search</span>
                <input
                  type="search"
                  placeholder="Dealer, city, trim, or color"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>

              <label className="field">
                <span>Max est. out-the-door</span>
                <select value={maxOtd} onChange={(e) => setMaxOtd(Number(e.target.value))}>
                  <option value={0}>Any budget</option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      Up to {money(b)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Sort by</span>
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                  <option value="otd">Lowest Out-the-Door Price</option>
                  <option value="savings">Biggest Savings Off MSRP</option>
                  <option value="distance">Closest to Frisco</option>
                </select>
              </label>
            </div>

            <div className="color-row" role="group" aria-label="Color">
              <span className="field-label">Color</span>
              <button type="button" className={`chip ${color === "" ? "chip-on" : ""}`} onClick={() => setColor("")}>
                Any
              </button>
              {COLOR_FAMILIES.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`chip ${color === f ? "chip-on" : ""}`}
                  aria-pressed={color === f}
                  onClick={() => setColor(color === f ? "" : f)}
                >
                  <span className="color-dot" style={{ background: swatch(COLOR_REPRESENTATIVE[f]) }} aria-hidden="true" />
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="result-bar">
            <p className="result-count" aria-live="polite">
              Showing <strong>{shown.length}</strong> of {total} cars
              {filtersActive && (
                <button type="button" className="link-btn" onClick={clearAll}>
                  Clear all filters
                </button>
              )}
            </p>
            <div className="view-toggle" role="group" aria-label="Layout">
              <button type="button" className={view === "cards" ? "on" : ""} aria-pressed={view === "cards"} onClick={() => setView("cards")}>
                Card View
              </button>
              <button type="button" className={view === "table" ? "on" : ""} aria-pressed={view === "table"} onClick={() => setView("table")}>
                Table View
              </button>
            </div>
          </div>

          {shown.length === 0 ? (
            <div className="empty">
              <h3>{savedOnly && saved.length === 0 ? "You haven't saved any cars yet" : "No cars match those filters"}</h3>
              <p>
                {savedOnly && saved.length === 0
                  ? "Tap the star on any car to save it here."
                  : "Try turning off a filter or raising your budget."}
              </p>
              {filtersActive && (
                <button type="button" className="btn btn-primary" onClick={clearAll}>
                  Clear all filters
                </button>
              )}
            </div>
          ) : view === "cards" ? (
            <div className="grid">
              {shown.map((c) => (
                <CarCard
                  key={c.vin}
                  car={c}
                  costs={costs}
                  saved={savedSet.has(c.vin)}
                  comparing={compareSet.has(c.vin)}
                  compareFull={compareSet.size >= 3}
                  onToggleSaved={() => toggleSaved(c.vin)}
                  onToggleCompare={() => toggleCompare(c.vin)}
                />
              ))}
            </div>
          ) : (
            <CarTable cars={shown} costs={costs} saved={saved} onToggleSaved={toggleSaved} />
          )}
        </section>

        <footer className="footer">
          <h2>Good to know</h2>
          <ul>
            <li>
              Every car here has leather-style seats, heated front seats, and wireless Apple CarPlay, in white, black, gray,
              silver, green, or tan.
            </li>
            <li>
              Dealers list a $225 doc fee, except cars marked with a $288 doc fee. Cars marked with a $299 window tint include
              that dealer add-on in the price; ask for it to come off.
            </li>
            <li>
              <strong>Envista or Seltos?</strong> Seltos is taller and boxier with more cargo room (about 64 cu ft with seats
              folded) and optional AWD. Envista is lower and sleeker (about 42 cu ft) and front-wheel drive only. Kia's
              powertrain warranty is 10 years/100,000 miles; Buick's is 5 years/60,000 miles.
            </li>
            <li>
              Prices and stock change daily. This is a full pass of TrueCar listings and dealer websites from December 16,
              2026. Cars listed after that, or listed by a dealer but not on TrueCar, aren't included.
            </li>
          </ul>
          <p className="muted">
            Prices last checked December 16, 2026. Est. out-the-door prices are estimates, not dealer quotes. Your saved cars
            are stored only in this browser.
          </p>
        </footer>
      </main>

      {saved.length > 0 && (
        <div className="savebar" role="region" aria-label="Your saved cars">
          <div className="savebar-inner">
            <span className="savebar-count">
              <strong>{saved.length}</strong> saved
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSavedOnly(true); document.getElementById("browse")?.scrollIntoView({ behavior: "smooth" }); }}>
              View saved
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={compareSet.size < 2}
              onClick={() => setComparing(true)}
              title={compareSet.size < 2 ? "Tick “Add to compare” on 2 or 3 saved cars" : undefined}
            >
              Compare {compareSet.size > 0 ? `(${compareSet.size})` : ""}
            </button>
            {compareSet.size < 2 && <span className="savebar-hint">Pick 2–3 saved cars to compare</span>}
          </div>
        </div>
      )}

      {comparing && compareCars.length >= 1 && (
        <Compare
          cars={compareCars}
          costs={costs}
          onClose={() => setComparing(false)}
          onRemove={(vin) => {
            toggleCompare(vin);
            if (compareCars.length <= 2) setComparing(false);
          }}
        />
      )}
    </>
  );
}

function Toggle({ on, onClick, children, star }: { on: boolean; onClick: () => void; children: React.ReactNode; star?: boolean }) {
  return (
    <button type="button" className={`toggle ${on ? "toggle-on" : ""}`} aria-pressed={on} onClick={onClick}>
      <span className="toggle-mark" aria-hidden="true">{on ? "✓" : star ? "★" : "+"}</span>
      {children}
    </button>
  );
}

