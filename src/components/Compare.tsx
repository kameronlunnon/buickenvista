import { useEffect } from "react";
import type { Car, CostSettings } from "../types";
import {
  SOURCE_INFO,
  carName,
  estOtd,
  isInTransit,
  money,
  savingsOffMsrp,
  thirdPartyName,
  trueCarUrl,
  wheelLabel,
} from "../lib/cars";
import { ColorDot } from "./Badges";

interface Props {
  cars: Car[];
  costs: CostSettings;
  onClose: () => void;
  onRemove: (vin: string) => void;
}

export default function Compare({ cars, costs, onClose, onRemove }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const lowest = Math.min(...cars.map((c) => c.price));
  const bestSavings = Math.max(...cars.map((c) => savingsOffMsrp(c)));
  const closest = Math.min(...cars.map((c) => c.miles));

  const rows: { label: string; render: (c: Car) => React.ReactNode }[] = [
    {
      label: "Est. out-the-door",
      render: (c) => (
        <span className={`cmp-big ${c.price === lowest ? "cmp-best" : ""}`}>
          {money(estOtd(c.price, costs))}
          {c.price === lowest && cars.length > 1 && <em>Lowest</em>}
        </span>
      ),
    },
    { label: "Listed price", render: (c) => money(c.price) },
    { label: "MSRP", render: (c) => money(c.msrp) },
    {
      label: "Off MSRP",
      render: (c) => {
        const d = savingsOffMsrp(c);
        return (
          <span className={d === bestSavings && d > 0 ? "cmp-best" : ""}>
            {d > 0 ? `${money(d)} below` : d === 0 ? "At MSRP" : `${money(-d)} above`}
          </span>
        );
      },
    },
    { label: "Trim", render: (c) => `${c.year} ${c.trim}` },
    {
      label: "Color",
      render: (c) => (
        <span className="t-color">
          <ColorDot color={c.color} />
          {c.color}
        </span>
      ),
    },
    { label: "Wheels", render: (c) => wheelLabel(c) },
    { label: "Sunroof", render: (c) => (c.sunroof ? "Yes" : "No") },
    { label: "On the lot?", render: (c) => (isInTransit(c) ? c.note : "Yes, on the lot") },
    { label: "Dealer", render: (c) => c.dealer },
    {
      label: "Distance",
      render: (c) => (
        <span className={c.miles === closest && cars.length > 1 ? "cmp-best" : ""}>
          {c.city} · {c.miles} mi
        </span>
      ),
    },
    { label: "Price source", render: (c) => SOURCE_INFO[c.priceSource].label },
    { label: "Stock #", render: (c) => <span className="t-mono">{c.stock}</span> },
    { label: "VIN", render: (c) => <span className="t-mono t-small">{c.vin}</span> },
    {
      label: "Links",
      render: (c) => (
        <span className="cmp-links">
          <a className="btn btn-primary btn-sm" href={c.dealerUrl} target="_blank" rel="noopener noreferrer">
            View at Dealer
          </a>
          {c.thirdPartyUrl && (
            <a className="btn btn-secondary btn-sm" href={c.thirdPartyUrl} target="_blank" rel="noopener noreferrer">
              {thirdPartyName(c.thirdPartyUrl)}
            </a>
          )}
          <a className="btn btn-secondary btn-sm" href={trueCarUrl(c)} target="_blank" rel="noopener noreferrer">
            TrueCar
          </a>
        </span>
      ),
    },
  ];

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Compare saved cars" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="eyebrow">Side by side</p>
            <h2>Compare your saved cars</h2>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="modal-body">
          <table className="cmp">
            <thead>
              <tr>
                <th />
                {cars.map((c) => (
                  <th key={c.vin}>
                    <div className="brand-line">{c.model === "Envista" ? "Buick Envista" : "Kia Seltos"}</div>
                    <button type="button" className="link-btn" onClick={() => onRemove(c.vin)}>
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {cars.map((c) => (
                    <td key={c.vin}>{r.render(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted t-small">
            Cars: {cars.map(carName).join(" · ")}. Always ask the dealer for a written out-the-door quote.
          </p>
        </div>
      </div>
    </div>
  );
}
