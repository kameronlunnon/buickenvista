import type { CostSettings } from "../types";
import { DEFAULT_COSTS, SOURCE_INFO } from "../lib/cars";
import { PriceBadge } from "./Badges";
import type { PriceSource } from "../types";

interface Props {
  costs: CostSettings;
  onChange: (c: CostSettings) => void;
}

export function BeforeYouVisit({ inTransit }: { inTransit: number }) {
  return (
    <aside className="callout" aria-label="Before you visit">
      <h2>Before you visit a dealer</h2>
      <ul>
        <li>
          <strong>{inTransit} of these cars are still in transit</strong> (on a truck, not yet on the lot). Each one shows an
          estimated arrival date when we have it. Call ahead and ask if the car is there before you drive over.
        </li>
        <li>
          <strong>Ask for a written out-the-door quote</strong> that lists the price, discount, doc fee, tax, title and
          registration, and any add-ons. You don't have to buy optional extras.
        </li>
        <li>
          <strong>Buick Envista bonus cash:</strong> Buick is offering $1,250 Customer Bonus Cash through 1/5/2027. TrueCar
          often leaves it out, so some TrueCar-only Buick prices (especially at McKinney Buick GMC) may be up to $1,250 too
          high. Ask each dealer to include it.
        </li>
        <li>
          <strong>Kia Seltos:</strong> there's no general cash rebate on the 2027 Seltos. Kia's special financing offer also
          ends 1/5/2027.
        </li>
      </ul>
    </aside>
  );
}

export function PriceKey({ counts }: { counts: Record<PriceSource, number> }) {
  return (
    <section className="key" aria-label="What the price badges mean">
      <h2 className="key-title">How sure are we about each price?</h2>
      <div className="key-grid">
        {(Object.keys(SOURCE_INFO) as PriceSource[]).map((s) => (
          <div key={s} className="key-item">
            <PriceBadge source={s} />
            <p>{SOURCE_INFO[s].tip}</p>
            <p className="muted">{counts[s]} cars</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CostExplainer({ costs, onChange }: Pick<Props, "costs" | "onChange">) {
  const total = costs.taxPct + costs.feesPct;
  const set = (key: keyof CostSettings, raw: string) => {
    const n = Number(raw);
    if (raw === "" || Number.isNaN(n)) return;
    onChange({ ...costs, [key]: Math.min(Math.max(n, 0), 25) });
  };
  const isDefault = costs.taxPct === DEFAULT_COSTS.taxPct && costs.feesPct === DEFAULT_COSTS.feesPct;

  return (
    <div className="cost-note">
      <p>
        <strong>Est. out-the-door price</strong> is the price you'd actually write a check for. We estimate it as the listed
        price plus <strong>6.25% Texas sales tax</strong> plus <strong>about 2% for title, registration, and fees</strong>.
        It's an estimate, not a dealer quote. Ask the dealer for a written out-the-door quote.
      </p>
      <details className="tune">
        <summary>Change the tax and fee percentages</summary>
        <div className="tune-body">
          <label>
            Sales tax %
            <input
              type="number"
              inputMode="decimal"
              min="0"
              max="25"
              step="0.05"
              value={costs.taxPct}
              onChange={(e) => set("taxPct", e.target.value)}
            />
          </label>
          <label>
            Title, registration &amp; fees %
            <input
              type="number"
              inputMode="decimal"
              min="0"
              max="25"
              step="0.05"
              value={costs.feesPct}
              onChange={(e) => set("feesPct", e.target.value)}
            />
          </label>
          <p className="muted">
            Total added to the price: <strong>{Number(total.toFixed(2))}%</strong>
          </p>
          {!isDefault && (
            <button type="button" className="link-btn" onClick={() => onChange(DEFAULT_COSTS)}>
              Reset to 6.25% + 2%
            </button>
          )}
        </div>
      </details>
    </div>
  );
}
