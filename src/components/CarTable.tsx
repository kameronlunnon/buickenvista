import type { Car, CostSettings } from "../types";
import { carName, estOtd, money, thirdPartyName, trueCarUrl, wheelLabel, savingsOffMsrp } from "../lib/cars";
import { ColorDot, PriceBadge, StarButton, TransitBadge } from "./Badges";

interface Props {
  cars: Car[];
  costs: CostSettings;
  saved: string[];
  onToggleSaved: (vin: string) => void;
}

export default function CarTable({ cars, costs, saved, onToggleSaved }: Props) {
  return (
    <div className="table-wrap">
      <table className="cars-table">
        <thead>
          <tr>
            <th aria-label="Save" />
            <th>Car</th>
            <th>Color</th>
            <th>Wheels</th>
            <th>Sunroof</th>
            <th className="num">Est. out-the-door</th>
            <th className="num">Listed price</th>
            <th>Vs. MSRP</th>
            <th>Dealer</th>
            <th>Stock # / VIN</th>
            <th>Links</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((c) => {
            const diff = savingsOffMsrp(c);
            return (
              <tr key={c.vin} data-vin={c.vin}>
                <td>
                  <StarButton
                    saved={saved.includes(c.vin)}
                    onToggle={() => onToggleSaved(c.vin)}
                    name={`${c.model} ${carName(c)}`}
                  />
                </td>
                <td>
                  <div className="t-strong">
                    {c.model === "Envista" ? "Buick Envista" : "Kia Seltos"}
                  </div>
                  <div className="muted">
                    {c.year} {c.trim}
                  </div>
                  <TransitBadge car={c} />
                </td>
                <td>
                  <span className="t-color">
                    <ColorDot color={c.color} />
                    {c.color}
                  </span>
                </td>
                <td>{wheelLabel(c)}</td>
                <td>{c.sunroof ? "Yes" : "No"}</td>
                <td className="num t-otd">{money(estOtd(c.price, costs))}</td>
                <td className="num">
                  {money(c.price)}
                  <div>
                    <PriceBadge source={c.priceSource} native />
                  </div>
                </td>
                <td className={diff > 0 ? "t-green" : "muted"}>
                  {diff > 0 ? `${money(diff)} below` : diff === 0 ? "At MSRP" : `${money(-diff)} above`}
                  <div className="muted">MSRP {money(c.msrp)}</div>
                </td>
                <td>
                  <div className="t-strong">{c.dealer}</div>
                  <div className="muted">
                    {c.city} · {c.miles} mi
                  </div>
                </td>
                <td className="t-mono">
                  {c.stock}
                  <div className="muted">{c.vin}</div>
                </td>
                <td className="t-links">
                  <a href={c.dealerUrl} target="_blank" rel="noopener noreferrer">
                    Dealer
                  </a>
                  {c.thirdPartyUrl && (
                    <a href={c.thirdPartyUrl} target="_blank" rel="noopener noreferrer">
                      {thirdPartyName(c.thirdPartyUrl)}
                    </a>
                  )}
                  <a href={trueCarUrl(c)} target="_blank" rel="noopener noreferrer">
                    TrueCar
                  </a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
