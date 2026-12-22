"use client";
import { useState } from "react";
import { brew, recipes, type Method } from "@/lib/calc/brew";
import { Amount, Choice, Results, labels, type Props } from "./controls";
export default function Brew({ locale }: Props) {
  const t = labels(locale);
  const [method, setMethod] = useState<Method>("V60"),
    [by, setBy] = useState<"coffee" | "liquid">("coffee");
  const [amount, setAmount] = useState(18),
    [ratio, setRatio] = useState(16);
  const r = brew(method, by, amount, ratio);
  const coffee = t("Ground coffee (g)", "원두 (g)", "コーヒー粉 (g)"),
    liquid =
      method === "Espresso"
        ? t("Shot yield (g)", "추출량 (g)", "抽出量 (g)")
        : t("Water (g)", "물 (g)", "お湯 (g)");
  return (
    <div className="panel">
      <div className="fields">
        <Choice
          label={t("Method", "추출 방법", "抽出方法")}
          options={Object.keys(recipes) as Method[]}
          value={method}
          change={(m) => {
            setMethod(m);
            setRatio(recipes[m].ratio);
          }}
        />
        <Choice
          label={t("Known amount", "기준", "基準")}
          options={["coffee", "liquid"] as const}
          names={[coffee, liquid]}
          value={by}
          change={(b) => {
            setBy(b);
            if (r) setAmount(+r[b].toFixed(4));
          }}
        />
        <Amount label={by === "coffee" ? coffee : liquid} value={amount} change={setAmount} />
        <Amount
          label={t("Ratio (1 to X)", "비율 (1 대 X)", "比率 (1 対 X)")}
          min={1}
          max={30}
          value={ratio}
          change={setRatio}
        />
      </div>
      <Results
        locale={locale}
        rows={
          r && [
            [coffee, r.coffee],
            [liquid, r.liquid],
            ...r.pours.map((p, i): [string, string] => [
              method === "Espresso"
                ? t("Stop at", "추출 종료", "抽出終了")
                : t("Pour", "푸어", "注湯") + " " + (i + 1),
              "+" + Number(p.add.toFixed(2)) + " g → " + Number(p.total.toFixed(2)) + " g",
            ]),
          ]
        }
      />
    </div>
  );
}
