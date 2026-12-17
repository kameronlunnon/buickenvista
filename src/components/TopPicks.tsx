import type { CostSettings } from "../types";
import { TOP_PICKS, carByVin, carName, estOtd, hasBlackWheels, money, savingsOffMsrp, wheelLabel } from "../lib/cars";
import { ColorDot, PriceBadge, StarButton, TransitBadge } from "./Badges";

interface Props {
  costs: CostSettings;
  saved: string[];
  onToggleSaved: (vin: string) => void;
}

export default function TopPicks({ costs, saved, onToggleSaved }: Props) {
  return (
    <section className="section" id="top-picks" aria-labelledby="top-picks-title">
      <div className="section-head">
        <p className="eyebrow">Start here</p>
        <h2 id="top-picks-title">Our 5 top picks</h2>
        <p className="section-sub">
          Ranked by what matters most: a sunroof, black wheels, then the lowest price. Swipe or scroll to see all five.
        </p>
      </div>

      <ol className="picks">
        {TOP_PICKS.map((pick, i) => {
          const car = carByVin(pick.vin);
          if (!car) return null;
          const diff = savingsOffMsrp(car);
          return (
            <li key={pick.vin} className="pick" data-vin={car.vin}>
              <div className="pick-top">
                <span className="rank">#{i + 1}</span>
                <StarButton
                  saved={saved.includes(car.vin)}
                  onToggle={() => onToggleSaved(car.vin)}
                  name={`${car.model} ${carName(car)}`}
                />
              </div>
              <h3 className="pick-title">
                {car.year} {car.model === "Envista" ? "Buick" : "Kia"} {car.model} {car.trim}
              </h3>
              <div className="pick-price">
                <span className="otd-label">Est. out-the-door</span>
                <span className="otd otd-lg">{money(estOtd(car.price, costs))}</span>
                <span className="pill pill-green">{money(diff)} below MSRP</span>
              </div>
              <p className="pick-why">{pick.why}</p>
              <ul className="pills">
                <li className="pill pill-color">
                  <ColorDot color={car.color} />
                  {car.color}
                </li>
                <li className={`pill ${hasBlackWheels(car) ? "pill-dark" : "pill-plain"}`}>{wheelLabel(car)}</li>
                {car.sunroof && <li className="pill pill-sun">Sunroof</li>}
                <li>
                  <TransitBadge car={car} />
                </li>
              </ul>
              <div className="pick-dealer">
                <strong>{car.dealer}</strong>
                <span className="muted">
                  {" "}
                  · {car.city} · {car.miles} mi from Frisco
                </span>
              </div>
              <div className="pick-foot">
                <PriceBadge source={car.priceSource} />
                <a className="btn btn-primary" href={car.dealerUrl} target="_blank" rel="noopener noreferrer">
                  View this car
                </a>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
