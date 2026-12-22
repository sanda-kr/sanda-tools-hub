"use client";
import { useState } from "react";
import { pack, grams, type Gear } from "@/lib/calc/pack";
import { Entries } from "./Entries";
import { Amount, Choice, Results, labels, type Props } from "./controls";
import { Field } from "../form";
export default function Pack({ locale }: Props) {
  const t = labels(locale);
  const [items, setItems] = useState<(Gear & { name: string })[]>([
    { name: t("Shelter", "텐트", "テント"), kind: "base", weight: 1100, unit: "g", qty: 1 },
    { name: t("Shoes", "신발", "靴"), kind: "worn", weight: 20, unit: "oz", qty: 1 },
    { name: t("Food", "식량", "食料"), kind: "consumable", weight: 1, unit: "lb", qty: 2 },
  ]);
  const kinds = [
    t("Base", "기본 장비", "基本装備"),
    t("Worn", "착용", "着用"),
    t("Consumable", "소모품", "消耗品"),
  ];
  const format = (g: number) =>
    Object.entries(grams)
      .map(([unit, f]) => Number((g / f).toFixed(3)) + " " + unit)
      .join(" · ");
  const r = pack(items);
  return (
    <div className="panel">
      <Entries<Gear & { name: string }>
        items={items}
        change={setItems}
        locale={locale}
        title={t("Item", "장비", "装備")}
        create={() => ({ name: "", kind: "base", unit: "g", weight: 100, qty: 1 })}
      >
        {(d, edit) => (
          <>
            <Field label={t("Name", "이름", "名前")}>
              <input className="input" value={d.name} onChange={(e) => edit({ name: e.target.value })} />
            </Field>
            <Choice
              label={t("Category", "분류", "分類")}
              options={["base", "worn", "consumable"] as const}
              names={kinds}
              value={d.kind}
              change={(kind) => edit({ kind })}
            />
            <Amount
              label={t("Weight each", "개별 무게", "単重")}
              value={d.weight}
              change={(weight) => edit({ weight })}
            />
            <Choice
              label={t("Unit", "단위", "単位")}
              options={["g", "oz", "lb"] as const}
              value={d.unit}
              change={(unit) => edit({ unit })}
            />
            <Amount
              label={t("Quantity", "수량", "数量")}
              value={d.qty}
              step={1}
              min={1}
              change={(qty) => edit({ qty })}
            />
          </>
        )}
      </Entries>
      <Results
        locale={locale}
        rows={
          r && [
            [
              kinds[0] +
                " · " +
                {
                  SUL: "SUL",
                  UL: "UL",
                  light: t("Lightweight", "경량", "軽量"),
                  standard: t("Traditional", "일반", "標準"),
                }[r.grade],
              format(r.base),
            ],
            [kinds[1], format(r.worn)],
            [kinds[2], format(r.consumable)],
            [t("In pack", "배낭 총중량", "ザック総重量"), format(r.pack)],
            [t("Including worn", "착용 포함", "着用分を含む"), format(r.all)],
          ]
        }
      />
    </div>
  );
}
