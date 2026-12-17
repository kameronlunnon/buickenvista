import type { Car, CostSettings } from "../types";
import {
  carName,
  estOtd,
  hasBlackWheels,
  money,
  savingsOffMsrp,
  thirdPartyName,
  trueCarUrl,
  wheelLabel,
} from "../lib/cars";
import { ColorDot, CopyButton, PriceBadge, StarButton, TransitBadge } from "./Badges";

export function SavingsPill({ car }: { car: Car }) {
  const diff = savingsOffMsrp(car);
  if (diff > 0) return <span className="pill pill-green">{money(diff)} below MSRP</span>;
  if (diff === 0) return <span className="pill pill-neutral">Right at MSRP</span>;
  return <span className="pill pill-neutral">{money(-diff)} above MSRP</span>;
}

export function Links({ car }: { car: Car }) {
  return (
    <div className="actions">
      <a className="btn btn-primary" href={car.dealerUrl} target="_blank" rel="noopener noreferrer">
        View at Dealer
      </a>
      {car.thirdPartyUrl && (
        <a className="btn btn-secondary" href={car.thirdPartyUrl} target="_blank" rel="noopener noreferrer">
          3rd-Party Listing
          <span className="btn-sub">{thirdPartyName(car.thirdPartyUrl)}</span>
        </a>
      )}
      <a className="btn btn-secondary" href={trueCarUrl(car)} target="_blank" rel="noopener noreferrer">
        View on TrueCar
      </a>
    </div>
  );
}

interface Props {
  car: Car;
  costs: CostSettings;
  saved: boolean;
  comparing: boolean;
  compareFull: boolean;
  onToggleSaved: () => void;
  onToggleCompare: () => void;
}

export default function CarCard({ car, costs, saved, comparing, compareFull, onToggleSaved, onToggleCompare }: Props) {
  const otherNotes = car.note?.split(";").map((n) => n.trim()).filter((n) => n && !/^in transit/i.test(n)) ?? [];
  const name = `${car.model} ${carName(car)}`;

  return (
    <article className={`card ${saved ? "card-saved" : ""}`} data-vin={car.vin}>
      <header className="card-head">
        <span className={`brand brand-${car.model.toLowerCase()}`}>
          {car.model === "Envista" ? "Buick Envista" : "Kia Seltos"}
        </span>
        <StarButton saved={saved} onToggle={onToggleSaved} name={name} />
      </header>

      <h3 className="card-title">
        {car.year} {car.trim}
      </h3>

      <div className="price-block">
        <div className="otd-label">Est. out-the-door price</div>
        <div className="otd">{money(estOtd(car.price, costs))}</div>
        <div className="price-sub">
          Listed price <strong>{money(car.price)}</strong> <span className="muted">· MSRP {money(car.msrp)}</span>
        </div>
        <div className="price-badges">
          <SavingsPill car={car} />
          <PriceBadge source={car.priceSource} />
        </div>
      </div>

      <ul className="pills" aria-label="Features">
        <li className="pill pill-color">
          <ColorDot color={car.color} />
          {car.color}
        </li>
        <li className={`pill ${hasBlackWheels(car) ? "pill-dark" : "pill-plain"}`}>{wheelLabel(car)}</li>
        {car.sunroof ? <li className="pill pill-sun">Sunroof</li> : <li className="pill pill-plain pill-faint">No sunroof</li>}
        <li>
          <TransitBadge car={car} />
        </li>
        {otherNotes.map((n) => (
          <li key={n} className="pill pill-plain">
            {n.charAt(0).toUpperCase() + n.slice(1)}
          </li>
        ))}
      </ul>

      <div className="dealer">
        <div className="dealer-name">{car.dealer}</div>
        <div className="muted">
          {car.city}, TX · {car.miles} mi from Frisco
        </div>
        {!car.dealerCarPage && (
          <div className="hint">This opens the dealer's inventory page. Search for the stock # or VIN below.</div>
        )}
      </div>

      <div className="copies">
        <CopyButton label="Stock #" value={car.stock} />
        <CopyButton label="VIN" value={car.vin} />
      </div>

      <Links car={car} />

      {saved && (
        <label className={`compare-check ${comparing ? "on" : ""}`}>
          <input
            type="checkbox"
            checked={comparing}
            disabled={!comparing && compareFull}
            onChange={onToggleCompare}
          />
          <span>{comparing ? "Included in compare" : compareFull ? "Compare is full (3 max)" : "Add to compare"}</span>
        </label>
      )}
    </article>
  );
}
