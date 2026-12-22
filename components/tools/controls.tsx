import type { Locale } from "@/lib/site";
import { Field, Note } from "../form";
import { fmtNum } from "@/lib/format";

export type Props = { locale: Locale };
export function labels(locale: Locale) {
  return (en: string, ko: string, ja: string) => ({ en, ko, ja })[locale];
}
export function Amount({
  label,
  value,
  change,
  min = 0,
  max,
  step = "any",
}: {
  label: string;
  value: number;
  change: (n: number) => void;
  min?: number;
  max?: number;
  step?: number | "any";
}) {
  return (
    <Field label={label}>
      <input
        type="number"
        className="input"
        step={step}
        min={min}
        max={max}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
    </Field>
  );
}

export function Choice<T extends string>({
  label,
  value,
  options,
  change,
  names,
}: {
  label: string;
  value: T;
  options: readonly T[];
  change: (s: T) => void;
  names?: string[];
}) {
  return (
    <Field label={label}>
      <select className="select" value={value} onChange={(e) => change(e.target.value as T)}>
        {options.map((o, i) => (
          <option key={o} value={o}>
            {names?.[i] ?? o}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function Check({
  label,
  checked,
  change,
}: {
  label: string;
  checked: boolean;
  change: (value: boolean) => void;
}) {
  return (
    <label className="tick">
      <input type="checkbox" checked={checked} onChange={(e) => change(e.target.checked)} />
      {label}
    </label>
  );
}

export function Results({
  locale,
  rows,
  error,
}: Props & {
  rows: [string, number | string][] | null;
  error?: string;
}) {
  const t = labels(locale);
  return (
    <div aria-live="polite">
      {!rows || rows.some(([, v]) => typeof v === "number" && !Number.isFinite(v)) ? (
        <Note>
          {error ??
            t(
              "Check the values and ranges above.",
              "위 입력값과 범위를 확인해 주세요.",
              "入力値と範囲を確認してください。",
            )}
        </Note>
      ) : (
        <dl className="answers">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{typeof value === "number" ? fmtNum(locale, value, 2) : value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
