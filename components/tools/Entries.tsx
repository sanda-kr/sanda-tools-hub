import type { ReactNode } from "react";
import { labels, type Props } from "./controls";

export function Entries<T>({
  locale,
  title,
  items,
  change,
  create,
  children,
  required = 1,
}: Props & {
  title: string;
  items: T[];
  change: (rows: T[]) => void;
  create: () => T;
  required?: number;
  children: (item: T, edit: (patch: Partial<T>) => void, index: number) => ReactNode;
}) {
  const t = labels(locale);
  return (
    <div className="entries">
      {items.map((item, i) => (
        <fieldset key={i}>
          <legend>
            {title} {i + 1}
          </legend>
          <div className="fields">
            {children(item, (patch) => change(items.map((v, j) => (j === i ? { ...v, ...patch } : v))), i)}
          </div>
          {items.length > required && (required === 1 || i >= required) && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => change(items.filter((_, j) => i !== j))}
            >
              {t("Remove", "삭제", "削除")} · {title} {i + 1}
            </button>
          )}
        </fieldset>
      ))}
      {items.length < 60 && (
        <button type="button" className="btn btn-ghost" onClick={() => change([...items, create()])}>
          + {title} {t("· Add", "추가", "を追加")}
        </button>
      )}
    </div>
  );
}
