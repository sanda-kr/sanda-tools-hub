"use client";
import { useState } from "react";
import { baking } from "@/lib/calc/baking";
import { Entries } from "./Entries";
import { Amount, Choice, Results, labels, type Props } from "./controls";
import { Field } from "../form";
export default function Baking({ locale }: Props) {
  const t = labels(locale);
  const [items, setItems] = useState([
    { name: t("Flour", "밀가루", "小麦粉"), g: 500 },
    { name: t("Water", "물", "水"), g: 350 },
    { name: t("Starter", "발효종", "発酵種"), g: 100 },
    { name: t("Salt", "소금", "塩"), g: 10 },
  ]);
  const [anchor, setAnchor] = useState("x"),
    [value, setValue] = useState(1.5),
    [hydration, setHydration] = useState(100);
  const r = baking(
    items.map((d) => d.g),
    hydration,
    value,
    anchor === "x" ? null : +anchor,
  );
  const names = items.map((d, i) => i + 1 + " · " + d.name);
  const fmt = (n: number) => Number(n.toFixed(2));
  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Scale by", "배율 기준", "倍率の基準")}
          value={anchor}
          change={(a) => {
            setAnchor(a);
            setValue(a === "x" ? 1 : items[+a].g);
          }}
          options={["x", ...items.map((_, i) => String(i))]}
          names={[t("Multiplier", "직접 배율", "倍率を指定"), ...names]}
        />
        <Amount
          label={
            anchor === "x"
              ? t("Multiplier", "배율", "倍率")
              : t("New mass (g)", "목표 무게 (g)", "目標重量 (g)")
          }
          value={value}
          change={setValue}
        />
        <Amount
          label={t("Starter hydration (%)", "발효종 수화율 (%)", "発酵種の加水率 (%)")}
          value={hydration}
          change={setHydration}
        />
      </div>
      <Entries
        locale={locale}
        title={t("Ingredient", "재료", "材料")}
        items={items}
        required={3}
        change={(next) => {
          if (next.length < items.length && anchor !== "x") {
            setAnchor("x");
            setValue(1);
          }
          setItems(next);
        }}
        create={() => ({ name: t("Extra", "추가 재료", "追加材料"), g: 10 })}
      >
        {(d, edit, i) => (
          <>
            {i >= 3 && (
              <Field label={t("Name", "이름", "名前")}>
                <input
                  className="input"
                  value={d.name}
                  maxLength={48}
                  onChange={(e) => edit({ name: e.target.value })}
                />
              </Field>
            )}
            <Amount label={d.name + " (g)"} value={d.g} change={(g) => edit({ g })} />
          </>
        )}
      </Entries>
      <Results
        locale={locale}
        rows={
          r && [
            [t("True hydration", "진수화율", "実質加水率"), fmt(r.hydration) + "%"],
            [t("Multiplier", "배율", "倍率"), Number(r.factor.toPrecision(6)) + "×"],
            [t("Dough (g)", "반죽 (g)", "生地 (g)"), r.dough],
            [t("Total flour (g)", "총 밀가루 (g)", "総粉量 (g)"), r.totalFlour],
            [t("Total water (g)", "총 물 (g)", "総水量 (g)"), r.totalWater],
            ...r.scaled.map((g, i): [string, string] => [
              names[i],
              fmt(g) + " g · " + fmt(r.percent[i]) + "%",
            ]),
          ]
        }
      />
    </div>
  );
}
