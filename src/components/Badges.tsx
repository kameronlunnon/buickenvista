import { useState } from "react";
import type { Car, PriceSource } from "../types";
import { SOURCE_INFO, colorFamily, isInTransit, swatch } from "../lib/cars";

export function PriceBadge({ source, native = false }: { source: PriceSource; native?: boolean }) {
  const info = SOURCE_INFO[source];
  return (
    <span
      className={`badge badge-${source}`}
      tabIndex={0}
      {...(native ? { title: info.tip } : { "data-tip": info.tip })}
    >
      <span className="badge-dot" aria-hidden="true" />
      {info.label}
    </span>
  );
}

export function TransitBadge({ car }: { car: Car }) {
  if (!isInTransit(car)) return null;
  const eta = car.note?.match(/est\.\s*([\d/]+)/i)?.[1];
  return (
    <span className="pill pill-amber" title="This car hasn't reached the dealer lot yet. Ask when it arrives.">
      In transit{eta ? ` · arrives ~${eta}` : ""}
    </span>
  );
}

export function ColorDot({ color }: { color: string }) {
  return <span className="color-dot" style={{ background: swatch(color) }} data-family={colorFamily(color)} aria-hidden="true" />;
}

export function CopyButton({ label, value }: { label: string; value: string }) {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  };

  return (
    <button type="button" className={`copy ${done ? "copy-done" : ""}`} onClick={copy} aria-label={`Copy ${label} ${value}`}>
      <span className="copy-label">{label}</span>
      <span className="copy-value">{value}</span>
      <span className="copy-hint">{done ? "Copied!" : "Copy"}</span>
    </button>
  );
}

export function StarButton({ saved, onToggle, name }: { saved: boolean; onToggle: () => void; name: string }) {
  return (
    <button
      type="button"
      className={`star ${saved ? "star-on" : ""}`}
      onClick={onToggle}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved` : `Save ${name}`}
      title={saved ? "Saved. Click to remove" : "Save this car"}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z"
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
