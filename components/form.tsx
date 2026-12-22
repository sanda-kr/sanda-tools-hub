/** Small presentational form helpers shared by the tool widgets. No hooks, usable from client components. */
import { Info } from "lucide-react";

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

export function Segmented<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="field">
      <span className="field-label" id={`seg-${label}`}>{label}</span>
      <div className="seg" role="group" aria-labelledby={`seg-${label}`}>
        {options.map(o => (
          <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="note"><Info size={16} aria-hidden="true" />{children}</p>;
}

export function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return <div className="stat"><span className="result-label">{label}</span><b>{value}</b></div>;
}

/** Parses a numeric input, returning NaN for empty strings. */
export function num(value: string): number {
  return value.trim() === "" ? NaN : Number(value);
}
